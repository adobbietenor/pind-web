// A21 — Profile (self), at /me.
//
// Face, first name, neighbourhood, three tags, the counts, and the optional Instagram
// handle. **No followers, no grid, no bio** (spec A21) — the absence is the design,
// the same way A22's missing message button is.
//
// **Gender is on no profile, not even your own** (D1). There is nothing to render and
// nothing to hide: it is asked once at A2 and lives in `people_private`.
//
// **Preview what others see** is a real button, not a reassurance. It shows the two
// things people get wrong about this product: that the photo is visible only to
// someone who has pinned and opted in alongside you (unless it was rejected), and
// that the handle goes no further than crewmates and connections (V17).
import { Link, useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
import {
  ALL_TAGS,
  colors as palette,
  fonts,
  NEIGHBOURHOODS,
  PHOTO_REJECTED,
  PROFILE_GAP_ACTION,
  profileGapLine,
  profileGaps,
  photoShowsToOthers,
  radius,
  spacing,
  type ProfileGap,
} from "@pind/shared";
import { AppScreen } from "@/components/AppScreen";
import { Trouble } from "@/components/Trouble";
import { AlreadyOnPind } from "@/components/AlreadyOnPind";
import { ProfileOffer } from "@/components/ProfileOffer";
import { Body, Button, Field, Heading, Notice } from "@/components/ui";
import { oneLine, failed, type Described } from "@/lib/errors";
import { loadMe, photoUrl, saveInstagram, type Me } from "@/lib/profile";
import { Tap } from "@/components/Tap";

const tagName = (slug: string) => ALL_TAGS.find((t) => t.slug === slug)?.name ?? slug;
const hoodName = (slug: string | null) => NEIGHBOURHOODS.find((n) => n.slug === slug)?.name ?? null;

export default function Profile() {
  const router = useRouter();
  const [me, setMe] = useState<Me | null | undefined>(undefined);
  const [url, setUrl] = useState<string | null>(null);
  const [handle, setHandle] = useState("");
  const [editing, setEditing] = useState(false);
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState("");
  const [loadTrouble, setLoadTrouble] = useState<Described | null>(null);
  const [attempt, setAttempt] = useState(0);

  // Reloads on every visit rather than once: the photo's state changes underneath
  // this screen while a check runs, and a stale "checking…" would be the screen
  // lying about something the person is waiting on.
  //
  // **A load that could not arrive is not "nothing here"** (M3.1, airplane mode): it
  // used to fall through to "Set up your profile" for somebody who has one.
  const load = useCallback(async (live: () => boolean = () => true) => {
    try {
      const loaded = await loadMe();
      if (!live()) return;
      setLoadTrouble(null);
      setMe(loaded);
      setHandle(loaded?.instagram ?? "");
      setUrl(await photoUrl(loaded?.photoPath ?? null).catch(() => null));
    } catch (err) {
      if (live()) setLoadTrouble(failed("load your profile", err));
    }
  }, []);
  useFocusEffect(
    useCallback(() => {
      let live = true;
      void load(() => live);
      return () => {
        live = false;
      };
    }, [attempt, load]),
  );
  // F4: pull down to refresh.
  const pulled = () => load();

  if (loadTrouble) {
    return (
      <AppScreen edges={["top"]}>
        <Heading>Profile</Heading>
        <Trouble what={loadTrouble} onRetry={() => setAttempt((n) => n + 1)} />
      </AppScreen>
    );
  }

  if (me === undefined) {
    return (
      <AppScreen edges={["top"]} scroll={false}>
        <ActivityIndicator style={{ marginTop: spacing.xl }} color={palette.textMuted} />
      </AppScreen>
    );
  }

  if (me === null) {
    return (
      // Signed out (UI pass 1, 038): the short "Already on Pin'd?" at the top, the same
      // profile offer as A5 at the foot.
      <AppScreen edges={["top"]} contentStyle={{ flexGrow: 1 }} onRefresh={pulled}>
        <Heading>Profile</Heading>
        <View style={{ marginBottom: spacing.md }}>
          <Body muted>You&#39;re not signed in.</Body>
        </View>
        <AlreadyOnPind onSignIn={() => router.push("/sign-in")} />
        <ProfileOffer onSetUp={() => router.push("/sign-in")} />
      </AppScreen>
    );
  }

  const saveHandle = async () => {
    setError("");
    try {
      await saveInstagram(me.id, handle);
      setMe({ ...me, instagram: handle.trim().replace(/^@/, "") || null });
      setEditing(false);
    } catch (err) {
      // A bad handle is our own sentence (a `Said`) and shows as it is; anything else
      // is described, never printed raw.
      setError(oneLine(failed("save your handle", err)));
    }
  };

  // **What is still missing, and a way to each** (Alex, M3.2: "nudged later" was decided
  // and never built, so a link-path person never got a neighbourhood and was never sent
  // to tags). Said at the top of their own profile, with the button beside it.
  const gaps = profileGaps({ hasPhoto: !!me.photoPath, neighbourhood: me.neighbourhood, tagCount: me.tags.length });
  const gapRoute: Record<ProfileGap, "/photo" | "/neighbourhood" | "/tags"> = { photo: "/photo", neighbourhood: "/neighbourhood", tags: "/tags" };

  // Whether others get the photo — the database's rule, mirrored for the preview
  // (P88 keeps the two the same). Nothing waits on the check (Alex, M3.1).
  const shows = !!me.photoPath && photoShowsToOthers(me.photoStatus);

  return (
    <AppScreen edges={["top"]} onRefresh={pulled}>
        <Heading>Profile</Heading>

        {error ? <Notice tone="stop">{error}</Notice> : null}

        <View style={styles.head}>
          {url ? (
            <Image source={{ uri: url }} style={styles.face} />
          ) : (
            <View style={[styles.face, styles.faceEmpty]}>
              <Text style={styles.faceLetter}>{me.firstName.slice(0, 1).toUpperCase()}</Text>
            </View>
          )}
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>
              {me.firstName}
              {me.lastInitial ? ` ${me.lastInitial}.` : ""}
            </Text>
            {hoodName(me.neighbourhood) ? <Text style={styles.hood}>{hoodName(me.neighbourhood)}</Text> : null}
          </View>
        </View>

        {gaps.length ? (
          <View style={styles.card}>
            <Body>{profileGapLine(gaps, me.tags.length)}</Body>
            <View style={{ marginTop: spacing.sm, gap: spacing.xs }}>
              {gaps.map((g) => (
                <Button key={g} kind="quiet" label={PROFILE_GAP_ACTION[g]} onPress={() => router.push(gapRoute[g])} />
              ))}
            </View>
          </View>
        ) : null}

        {/* The owner hears about one state only: a rejection. Never "checking", and
            never a possible-minor flag — that is a note to Alex, not a verdict about
            them (Alex, M3.1). */}
        {me.photoPath && me.photoStatus === "rejected" ? <Notice tone="stop">{PHOTO_REJECTED}</Notice> : null}
        {!me.photoPath ? (
          <View style={{ marginBottom: spacing.sm }}>
            <Body muted>You will need a photo before you can meet up with anyone.</Body>
          </View>
        ) : null}
        {/* Change or remove the photo after A2 (Alex, M3.1 walk: it could not be
            changed once set, so a bad photo was stuck). The same picker and states. */}
        <View style={{ marginBottom: spacing.md }}>
          <Button
            kind="quiet"
            label={me.photoPath ? "Change photo" : "Add a photo"}
            onPress={() => router.push("/photo")}
          />
        </View>

        {me.tags.length ? (
          <View style={styles.chips}>
            {me.tags.map((t) => (
              <View key={t} style={styles.chip}>
                <Text style={styles.chipLabel}>{tagName(t)}</Text>
              </View>
            ))}
          </View>
        ) : (
          <View style={{ marginBottom: spacing.sm }}>
            <Body muted>No tags yet. A few of them give people something to start with.</Body>
          </View>
        )}
        <View style={{ marginBottom: spacing.lg, gap: spacing.xs }}>
          <Button kind="quiet" label={me.tags.length ? "Edit tags" : "Pick tags"} onPress={() => router.push("/tags")} />
          {/* Editable like tags (Alex, M3.2): a wrong pick is never stuck. */}
          <Button kind="quiet" label={me.neighbourhood ? "Change neighbourhood" : "Pick your neighbourhood"} onPress={() => router.push("/neighbourhood")} />
        </View>

        <View style={styles.counts}>
          {/* The gatherings behind the count are A19's list (#7: it looked tappable and
              was not). The crews count has no list of its own, so it stays a count. */}
          <Tap
            accessibilityRole="button"
            accessibilityLabel={`${me.gatherings} gatherings, open My Events`}
            onPress={() => router.push("/my-events")}
            style={({ pressed }) => [styles.count, pressed && styles.countPressed]}
          >
            <Text style={styles.countNumber}>{me.gatherings}</Text>
            <Text style={styles.countLabel}>gatherings ›</Text>
          </Tap>
          <View style={styles.count}>
            <Text style={styles.countNumber}>{me.crewsMet}</Text>
            <Text style={styles.countLabel}>squads</Text>
          </View>
          {/* The only badge in Pin'd, and it is earned by a mutual "we met" (A16,
              M3.3). Absent rather than greyed out: a badge nobody can have yet is
              an advert for a feature, not a profile. */}
          {me.showedUp ? (
            <View style={styles.count}>
              <Text style={styles.countNumber}>✓</Text>
              <Text style={styles.countLabel}>showed up</Text>
            </View>
          ) : null}
        </View>

        <Text style={styles.sectionName}>Instagram</Text>
        {editing ? (
          <>
            <Field
              label="Your handle"
              value={handle}
              onChangeText={setHandle}
              autoCapitalize="none"
              placeholder="yourname"
              hint="Optional, and never instead of the photo. Leave it empty to remove it."
            />
            <Button label="Save" onPress={saveHandle} />
            <View style={{ marginTop: spacing.sm }}>
              <Button kind="quiet" label="Cancel" onPress={() => { setHandle(me.instagram ?? ""); setEditing(false); }} />
            </View>
          </>
        ) : (
          <View style={styles.card}>
            <Body muted>
              {me.instagram ? `@${me.instagram}` : "Not added. It is optional, and never instead of the photo."}
            </Body>
            <View style={{ marginTop: spacing.sm }}>
              <Body muted>Only your crewmates, a 1-on-1 partner and your connections can see it. Never the open list.</Body>
            </View>
            <View style={{ marginTop: spacing.md }}>
              <Button kind="quiet" label={me.instagram ? "Edit or remove" : "Add a handle"} onPress={() => setEditing(true)} />
            </View>
          </View>
        )}

        <View style={{ marginTop: spacing.lg }}>
          <Button kind="quiet" label={preview ? "Hide the preview" : "Preview what others see"} onPress={() => setPreview(!preview)} />
        </View>

        {preview ? (
          <View style={styles.preview}>
            <Text style={styles.sectionName}>What someone on the list sees</Text>
            <View style={styles.head}>
              {shows && url ? (
                <Image source={{ uri: url }} style={styles.face} />
              ) : (
                <View style={[styles.face, styles.faceEmpty]}>
                  <Text style={styles.faceLetter}>{me.firstName.slice(0, 1).toUpperCase()}</Text>
                </View>
              )}
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{me.firstName}</Text>
                {hoodName(me.neighbourhood) ? <Text style={styles.hood}>{hoodName(me.neighbourhood)}</Text> : null}
              </View>
            </View>
            {me.tags.length ? (
              <View style={styles.chips}>
                {me.tags.map((t) => (
                  <View key={t} style={styles.chip}>
                    <Text style={styles.chipLabel}>{tagName(t)}</Text>
                  </View>
                ))}
              </View>
            ) : null}
            <Body muted>
              {shows
                ? "Your photo shows, and only to someone who has pinned in and said they would like to meet at the same gathering."
                : me.photoPath
                  ? "People see you without a photo until you add a different one."
                  : "People see you without a photo until you add one."}
            </Body>
            <View style={{ marginTop: spacing.sm }}>
              <Body muted>
                {me.instagram
                  ? "Your handle is not on this list. It appears once you share a squad or a 1-on-1 plan, or become connections."
                  : "No handle to show."}
              </Body>
            </View>
            <View style={{ marginTop: spacing.sm }}>
              <Body muted>Your gender, birth year and email are on nobody's screen, including yours.</Body>
            </View>
          </View>
        ) : null}

        <View style={{ marginTop: spacing.lg }}>
          <Link href="/settings" style={styles.link}>
            Safety &amp; settings
          </Link>
        </View>
      </AppScreen>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.background },
  body: { padding: spacing.lg, paddingBottom: spacing.xl },
  card: {
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  head: { flexDirection: "row", alignItems: "center", gap: spacing.md, marginBottom: spacing.md },
  face: { width: 76, height: 76, borderRadius: 38 },
  faceEmpty: { backgroundColor: palette.surface, borderWidth: 1, borderColor: palette.border, alignItems: "center", justifyContent: "center" },
  faceLetter: { fontFamily: fonts.headline, fontSize: 28, color: palette.textMuted },
  name: { fontFamily: fonts.headline, fontSize: 22, color: palette.text },
  hood: { fontSize: 15, color: palette.textMuted, marginTop: 2 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, marginBottom: spacing.md },
  chip: { borderWidth: 1, borderColor: palette.border, backgroundColor: palette.surface, borderRadius: 999, paddingVertical: 7, paddingHorizontal: 13 },
  chipLabel: { fontSize: 14, color: palette.text },
  counts: { flexDirection: "row", gap: spacing.md, marginBottom: spacing.lg },
  count: { flex: 1, backgroundColor: palette.surface, borderWidth: 1, borderColor: palette.border, borderRadius: radius.md, padding: spacing.md },
  countPressed: { borderColor: palette.accent },
  countNumber: { fontFamily: fonts.headline, fontSize: 22, color: palette.text },
  countLabel: { fontSize: 13, color: palette.textMuted, marginTop: 2 },
  sectionName: { fontFamily: fonts.headline, fontSize: 14, color: palette.textMuted, marginBottom: spacing.sm },
  preview: {
    marginTop: spacing.md,
    borderWidth: 1,
    borderColor: palette.border,
    borderStyle: "dashed",
    borderRadius: radius.md,
    padding: spacing.md,
  },
  link: { fontFamily: fonts.headline, fontSize: 16, color: palette.accentText },
});
