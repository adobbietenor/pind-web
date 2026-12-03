// A27 — Opt in (M3.2): what makes "I'd like to meet up" real, on the link path.
//
// **One set of profile steps, in this path's order** (Alex, M3.2 walk: A2 and A27 were
// two implementations of the same screen, and the women-only question had drifted).
// The steps are the shared components the store path draws too (components/profile);
// this screen only puts them in order and runs what is A27's alone:
//
//   1. "you" — date of birth first, so **under 19 stops before anything else is
//      collected** (H8) and removes them completely: the pin, the person, the 19+
//      record and the anonymous user (`remove_me_under_19`, P103); then gender and a
//      photo, required here (Q2, the gate);
//   2. "where" — neighbourhood and tags, **Skip kept** (Alex: "a thinner profile is
//      better than no profile"); what is skipped is named on Profile afterwards;
//   3. "identity" — Apple, Google or the email code on the SAME user, so the pin and
//      party survive (P84); an identity that already has an account is the merge;
//   4. the safety sheet, where the privacy policy and terms are accepted — and only
//      then is the pin opened. The database refuses it any earlier.
//
// **Every step is chosen from a fresh read** (CLAUDE.md: re-read who you are after
// anything that can change it): after each step, after a merge, after a return from
// Apple or Google. `nextOptInStep` (shared) decides, from the gate's own facts.
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Linking, Platform, StyleSheet, Text, View } from "react-native";
import {
  colors as palette,
  fonts,
  nextOptInStep,
  ONE_ON_ONE_COPY,
  OPTIN_COPY,
  optInMissing,
  POLICY_VERSION,
  radius,
  spacing,
  whereComplete,
  type OptInStep,
} from "@pind/shared";
import { AppScreen } from "@/components/AppScreen";
import { IdentityStep } from "@/components/profile/IdentityStep";
import { WhereStep, type WherePage } from "@/components/profile/WhereStep";
import { YouStep } from "@/components/profile/YouStep";
import type { Picked } from "@/components/TagPicker";
import { AlreadyOnPind } from "@/components/AlreadyOnPind";
import { OneOnOneSwitch } from "@/components/OneOnOneSwitch";
import { setOneOnOne } from "@/lib/solo";
import { SwitchRow } from "@/components/SwitchRow";
import { Trouble } from "@/components/Trouble";
import { Body, Button, Heading, Tick } from "@/components/ui";
import { failed, type Described } from "@/lib/errors";
import { finishWebReturn, RETURN_SAYS, type Provider } from "@/lib/merge";
import { readProfile } from "@/lib/profile";
import { report } from "@/lib/sentry";
import { supabase } from "@/lib/supabase";
import { loadTags } from "@/lib/tags";

const SITE = process.env.EXPO_PUBLIC_SITE_URL || "https://pind.social";

// "meet": after the safety sheet, the 073 choice (UI pass 1, Alex 30 Oct 2026) — the link
// path's person gets the 1-on-1 switch too, the same one Settings has. Nothing on it is
// required; Done goes on to A9.
type Step = "loading" | OptInStep | "removed" | "lost" | "meet";
// The steps a person moves through, which back walks (F5).
const SHOWN: Step[] = ["you", "where", "identity", "safety", "meet"];
const ORDER: Record<string, number> = { you: 0, where: 1, "where:tags": 2, identity: 3, safety: 4, meet: 5 };

// Why there is nothing here to fill in — never a blank page (M3.2 walk: after a merge
// into an account that is not a tester, the test crowd vanished and A27 showed only its
// heading, on every refresh). Each says what happened and offers the way on.
type Lost = "crowd" | "person" | "failed";
const LOST_SAYS: Record<Lost, string> = {
  crowd: "This crowd isn't open to the account you're signed in as.",
  person: "Pin in first. This page follows the pin.",
  failed: "We couldn't open this step. Check your connection and try again.",
};

interface Mine {
  personId: string;
  firstName: string;
  gatheringId: string;
  gatheringName: string;
  permanent: boolean;
  hasPrivate: boolean;
  hasPhoto: boolean;
  neighbourhood: string | null;
  tags: Picked[];
}

// Where this person stands, read fresh as whoever is signed in NOW: the gathering, and
// their profile — or why there is nothing to follow.
async function readMine(slug: string): Promise<Mine | { lost: Lost }> {
  // Read through RLS, not the public door, so a tester reaches the seed gathering.
  const { data: g, error } = await supabase().from("gatherings").select("id, name").eq("slug", slug).maybeSingle();
  if (error) throw error;
  if (!g) return { lost: "crowd" };
  const p = await readProfile();
  if (!p.personId) return { lost: "person" };
  return {
    personId: p.personId,
    firstName: p.firstName,
    gatheringId: g.id,
    gatheringName: g.name,
    permanent: p.permanent,
    hasPrivate: p.hasPrivate,
    hasPhoto: p.hasPhoto,
    neighbourhood: p.neighbourhood,
    tags: await loadTags(p.personId),
  };
}

// "Where" was skipped on this visit. Kept for the tab, because Apple and Google leave
// the page and come back — a skip must not be asked again on the return.
const SKIPPED = (slug: string) => `pind.where.skipped.${slug}`;
function skippedWhere(slug: string): boolean {
  if (Platform.OS !== "web") return false;
  try {
    return sessionStorage.getItem(SKIPPED(slug)) === "1";
  } catch {
    return false;
  }
}
function rememberSkip(slug: string) {
  if (Platform.OS !== "web") return;
  try {
    sessionStorage.setItem(SKIPPED(slug), "1");
  } catch {
    // No storage: the skip holds for this page only.
  }
}

export default function OptIn() {
  // ?oneOnOne=1: you came from the crowd page's "Open to meeting people 1-on-1?" (build 23),
  // so the end turns 1-on-1 on and lands you back there, with no question left to answer.
  const { slug, oneOnOne } = useLocalSearchParams<{ slug: string; oneOnOne?: string }>();
  const back = oneOnOne === "1" ? `/opt-in/${slug}?oneOnOne=1` : `/opt-in/${slug}`;
  const router = useRouter();
  const [step, setStep] = useState<Step>("loading");
  const [mine, setMine] = useState<Mine | null>(null);
  const [lost, setLost] = useState<Lost | null>(null);
  const [whereDone, setWhereDone] = useState(() => skippedWhere(slug));
  // Why they are on this step when they did not choose it — the gate's refusal, or what
  // a merged account still needs — said at the top of the step that fixes it.
  const [why, setWhy] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [hasAccount, setHasAccount] = useState<Provider | null>(null);
  // "Already on Pin'd? Sign in": jump to the sign-in step before anything is asked.
  const [signInFirst, setSignInFirst] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [trouble, setTrouble] = useState<Described | null>(null);
  const [busy, setBusy] = useState(false);
  // F5 (Build 23 walk): a back arrow on every step, keeping the answers given. The steps shown
  // on this visit, in order ("where" and its tags page are two), and back walks them. Each step
  // opens from what is saved (the name, the photo, the neighbourhood, the tags; a date of birth
  // and gender once given are not asked again), so going back shows the answers, and the step's
  // own button carries on from there. The sign-in step is skipped once the account is
  // permanent: there is nothing left to do on it. Back from the first step, or from the last
  // ("How do you want to meet?", after the pin has opened), leaves to the crowd page.
  const [wherePage, setWherePage] = useState<WherePage>("where");
  const [trail, setTrail] = useState<string[]>([]);
  // The steps backed out of, nearest last: going forward again revisits them in order (each
  // opening from what is saved), unless the gate needs an earlier step first.
  const [ahead, setAhead] = useState<string[]>([]);
  const here = step === "where" && wherePage === "tags" ? "where:tags" : step;

  // Read, then choose the step. `skipDone` lets a step that just finished count before
  // its state update lands.
  const advance = useCallback(
    async (opts: { whereNow?: boolean } = {}) => {
      const next = await readMine(slug);
      if ("lost" in next) {
        setMine(null);
        setLost(next.lost);
        setStep("lost");
        return null;
      }
      setMine(next);
      setLost(null);
      setWherePage("where");
      const done = opts.whereNow || whereDone || whereComplete({ neighbourhood: next.neighbourhood, tagCount: next.tags.length });
      setStep(nextOptInStep({ ...next, whereDone: done }));
      return next;
    },
    [slug, whereDone],
  );

  const load = useCallback(async () => {
    // Before reading anything: finish a merge the page left to sign in for, or hear how
    // a link attempt with Apple or Google came back.
    const back = await finishWebReturn();
    if (back.kind === "has-account") setHasAccount(back.provider);
    if (back.kind === "merge-failed" || back.kind === "link-failed") setNotice(RETURN_SAYS[back.kind]);
    const now = await advance();
    // The account keeps its own profile; say plainly what it still needs.
    if (back.kind === "merged" && now) setWhy(optInMissing(now).says);
  }, [advance]);

  useEffect(() => {
    load().catch((err) => {
      report(err, "open A27");
      setMine(null);
      setLost("failed");
      setStep("lost");
    });
    // Once, on arrival: every later step calls advance() itself.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // F5: each step shown is added to the trail back walks.
  useEffect(() => {
    if (!SHOWN.includes(step)) return;
    setTrail((t) => (t[t.length - 1] === here ? t : [...t, here]));
    setAhead((a) => (a.includes(here) ? a.filter((x) => x !== here) : a));
  }, [here, step]);

  const afterStep = (opts: { whereNow?: boolean } = {}) => {
    setWhy(null);
    setTrouble(null);
    advance(opts)
      .then((now) => {
        const to = ahead[ahead.length - 1];
        if (!now || !to) return;
        const gate = nextOptInStep({ ...now, whereDone: true });
        if ((ORDER[gate] ?? 0) < (ORDER[to] ?? 0) || (to === "identity" && now.permanent)) return;
        setAhead(ahead.slice(0, -1));
        setWherePage(to === "where:tags" ? "tags" : "where");
        setStep(to === "where:tags" ? "where" : (to as Step));
      })
      .catch((err) => {
      report(err, "A27 next step");
      setLost("failed");
      setStep("lost");
    });
  };

  // Under 19 at A27 removes everything, and the screen says so (Alex, M3.2; P103).
  const removeUnder19 = async () => {
    const { error } = await supabase().rpc("remove_me_under_19");
    if (error) throw error;
    await supabase().auth.signOut({ scope: "local" });
    setStep("removed");
  };

  // Back to the step that fixes what the gate needs, saying what it is.
  const sendBack = (fresh: Mine) => {
    const need = optInMissing(fresh);
    setMine(fresh);
    setWhy(need.says);
    setWherePage("where");
    setStep(need.step);
  };

  // The safety sheet, then the pin opens — the gate allows it only now.
  const finish = async () => {
    if (!accepted) return;
    setTrouble(null);
    setBusy(true);
    try {
      // Fresh, as whoever is signed in now — never the ids this screen was holding.
      const fresh = await readMine(slug);
      if ("lost" in fresh) {
        setMine(null);
        setLost(fresh.lost);
        setStep("lost");
        return;
      }
      // The gate's three facts, asked before writing: a refusal becomes a sentence
      // that names what is missing, on the step that adds it.
      if (optInMissing(fresh).missing.length) return sendBack(fresh);
      // The version accepted, on record (M3.2, P110–P112): M4.1 asks again when it changes.
      const { error: acceptError } = await supabase()
        .from("policy_acceptances")
        .upsert({ person_id: fresh.personId, version: POLICY_VERSION }, { onConflict: "person_id,version", ignoreDuplicates: true });
      if (acceptError) throw acceptError;
      const { data: opened, error } = await supabase()
        .from("pins")
        .update({ open_to_meeting: true })
        .eq("person_id", fresh.personId)
        .eq("gathering_id", fresh.gatheringId)
        .select("id");
      if (error || !opened?.length) {
        // The gate said no after all (something changed between the read and the
        // write): read again and say what, rather than "not allowed".
        const again = await readMine(slug);
        if (!("lost" in again) && optInMissing(again).missing.length) return sendBack(again);
        throw error ?? new Error("the pin did not open");
      }
      if (oneOnOne === "1") {
        await setOneOnOne(fresh.gatheringId, true, "everyone");
        return router.replace(`/crowd/${slug}`);
      }
      // Open to meeting now: then "How do you want to meet?" (073), then A9.
      setStep("meet");
    } catch (err) {
      setTrouble(failed("open you to meeting", err));
    } finally {
      setBusy(false);
    }
  };

  const leave = () => {
    if (router.canGoBack()) router.back();
    else router.replace(`/crowd/${slug}`);
  };
  const goBack = () => {
    setWhy(null);
    setTrouble(null);
    if (signInFirst) return setSignInFirst(false);
    if (step === "meet") return leave();
    for (let i = trail.length - 2; i >= 0; i--) {
      const at = trail[i]!;
      if (at === here || (at === "identity" && mine?.permanent)) continue;
      setTrail(trail.slice(0, i + 1));
      setAhead([...ahead, ...trail.slice(i + 1).reverse().filter((x) => x !== "identity" || !mine?.permanent)]);
      setWherePage(at === "where:tags" ? "tags" : "where");
      setStep(at === "where:tags" ? "where" : (at as Step));
      return;
    }
    leave();
  };

  if (step === "loading") {
    return (
      <AppScreen scroll={false} onBack={leave}>
        <ActivityIndicator style={{ marginTop: spacing.xl }} color={palette.textMuted} />
      </AppScreen>
    );
  }

  if (step === "removed") {
    return (
      <AppScreen step={step} onBack={leave}>
        <Heading>{OPTIN_COPY.heading}</Heading>
        <Body>{OPTIN_COPY.under19Removed}</Body>
      </AppScreen>
    );
  }

  return (
    <AppScreen step={here + (signInFirst ? ":signin" : "")} onBack={goBack}>
      {step !== "where" && step !== "meet" ? <Heading>{step === "identity" ? OPTIN_COPY.contactHeading : step === "safety" ? OPTIN_COPY.safetyHeading : OPTIN_COPY.heading}</Heading> : null}
      {step !== "where" && step !== "meet" ? (
        <View style={{ marginBottom: spacing.lg }}>
          {step !== "you" ? <Body muted>{mine ? `${mine.firstName} · ${mine.gatheringName}` : ""}</Body> : null}
          {step === "you" ? <Body muted>{OPTIN_COPY.lede}</Body> : null}
          {step === "identity" ? <Body muted>{OPTIN_COPY.contactWhy}</Body> : null}
        </View>
      ) : null}

      {step === "lost" && lost ? (
        <View style={{ gap: spacing.md }}>
          <Body>{LOST_SAYS[lost]}</Body>
          {lost === "person" ? (
            <Button label="Pin in" onPress={() => router.replace(`/pin/${slug}`)} />
          ) : lost === "failed" ? (
            <Button
              label="Try again"
              onPress={() => {
                setStep("loading");
                load().catch(() => {
                  setLost("failed");
                  setStep("lost");
                });
              }}
            />
          ) : (
            <Button label="This week's crowds" onPress={() => void Linking.openURL(`${SITE}/`)} />
          )}
        </View>
      ) : null}

      {why && step !== "safety" && step !== "lost" && step !== "meet" ? (
        <View style={styles.why}>
          <Body>{why}</Body>
        </View>
      ) : null}

      {/* Before the first field, where it can't be missed (Alex): someone whose browser
          forgot them signs in first and is asked nothing they already gave. Step 1 only,
          in the short form: one bold line and Sign in (UI pass 1, 024). */}
      {step === "you" && mine && !mine.permanent && !signInFirst ? (
        <AlreadyOnPind onSignIn={() => setSignInFirst(true)} />
      ) : null}

      {signInFirst && step !== "identity" ? (
        <IdentityStep
          mode="link"
          via="already_on_pind"
          returnTo={back}
          hasAccount={hasAccount}
          notice={notice}
          onDone={() => {
            setSignInFirst(false);
            setHasAccount(null);
            setNotice(null);
            afterStep();
          }}
        />
      ) : null}

      {step === "you" && mine && !signInFirst ? (
        <YouStep
          firstName={mine.firstName}
          hasPrivate={mine.hasPrivate}
          hasPhoto={mine.hasPhoto}
          photoRequired
          onUnder19={removeUnder19}
          continueLabel="Next"
          onSaved={() => afterStep()}
        />
      ) : null}

      {step === "where" && mine && !signInFirst ? (
        <WhereStep
          personId={mine.personId}
          neighbourhood={mine.neighbourhood}
          tags={mine.tags}
          page={wherePage}
          onPage={setWherePage}
          onDone={(saved) => {
            if (!saved) rememberSkip(slug);
            setWhereDone(true);
            afterStep({ whereNow: true });
          }}
        />
      ) : null}

      {step === "identity" ? (
        <IdentityStep
          mode="link"
          returnTo={back}
          hasAccount={hasAccount}
          notice={notice}
          onDone={() => {
            setHasAccount(null);
            setNotice(null);
            afterStep({ whereNow: true });
          }}
        />
      ) : null}

      {step === "meet" ? (
        <>
          <Heading>{ONE_ON_ONE_COPY.sheetTitle}</Heading>
          <View style={{ gap: spacing.md, marginTop: spacing.sm }}>
            <SwitchRow icon="chat" label={ONE_ON_ONE_COPY.roomAndSquads} line={ONE_ON_ONE_COPY.roomAndSquadsLine} value disabled onChange={() => undefined} />
            {mine ? <OneOnOneSwitch gatheringId={mine.gatheringId} /> : null}
            <Body muted>{ONE_ON_ONE_COPY.sheetFoot}</Body>
            {/* Into the who's-going page (A9): the faces this opens up. */}
            <Button label={ONE_ON_ONE_COPY.done} onPress={() => router.replace(`/crowd/${slug}`)} />
          </View>
        </>
      ) : null}

      {step === "safety" ? (
        <>
          <View style={styles.sheet}>
            {OPTIN_COPY.safety.map((line) => (
              <Body key={line}>{`•  ${line}`}</Body>
            ))}
          </View>
          <Tick label={OPTIN_COPY.accept} value={accepted} onChange={setAccepted} />
          <View style={{ flexDirection: "row", gap: spacing.md, marginBottom: spacing.md }}>
            <Button kind="quiet" label="Privacy" onPress={() => void Linking.openURL(`${SITE}/privacy`)} />
            <Button kind="quiet" label="Terms" onPress={() => void Linking.openURL(`${SITE}/terms`)} />
          </View>
          {trouble ? <Trouble what={trouble} onRetry={finish} busy={busy} /> : null}
          <Button label={OPTIN_COPY.finish} busy={busy} disabled={!accepted} onPress={finish} />
        </>
      ) : null}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  why: {
    padding: spacing.md,
    borderWidth: 1,
    borderColor: palette.accent,
    borderRadius: radius.md,
    marginBottom: spacing.md,
  },
  sheet: {
    gap: spacing.sm,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: radius.md,
    backgroundColor: palette.surface,
    marginBottom: spacing.md,
  },
});
