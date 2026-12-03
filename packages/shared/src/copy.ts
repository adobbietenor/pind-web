// Copy that is fixed (spec §5). Final lines only; drafts stay in spec.md until
// Alex and Tatiana replace them.

export const TAGLINE = "Know where you're headed, find what you're looking for.";

export const ONE_LINER = "See who's going, meet them there.";

// One button on every crowd page, whatever it costs to get in (Alex, after the M2.2
// walk; supersedes the two-button rule from M1.2 and the "I've got a ticket" copy
// M2.1 shipped).
//
// **A pin is a statement about you — I am going to this.** It is not a claim about
// how you got in and should not change with how you paid. Varying it made the button
// harder to recognise down a list and put a transaction where a decision belongs.
// The price sits beneath it and the registration line above it: those are facts, and
// the button is the commitment.
export const PIN_IN = "Pin in · I'm going";

// The other half of the same button (Alex, M3.1, after "Open" appeared on every crowd
// page). **The button follows what you have done at THIS gathering, never what your
// browser knows about you:**
//
//   not pinned      PIN_IN
//   already pinned  SEE_WHO
//
// **"Open" never appears on the web.** It was there because a script relabelled the
// button whenever localStorage held a Supabase session, on the assumption that a
// signed-in person has the app. Signing in once on the web flipped every crowd page
// at once — a session says somebody exists, not that they are coming to this.
export const SEE_WHO = "See who’s going";

// What it costs to walk in, said in one line. The rule that matters: **never say free
// unless it is free**, and an unknown price is "pay at the door" rather than silence —
// unknown is a different state from no cost, and the failure to avoid is somebody
// arriving at a door with no cash (Alex, after M2.2).
export function entryLine(g: {
  entry: "free" | "door" | "ticketed";
  door_price_cents?: number | null;
  entry_note?: string | null;
}): string {
  const note = g.entry_note?.trim();
  // The note is about the cost whatever the cost is: Frontrunners is a free drop-in
  // with an optional $30/yr membership, and dropping that made the page say less than
  // the truth. Found entering the community list.
  if (g.entry === "free") return note ? `Free · ${note}` : "Free";
  // "Ticketed" rather than silence. Every other state says what it costs, and a blank
  // where "Free" sits on the next card reads as free to anyone scanning — the same
  // trap as an unknown door price saying nothing (Alex asked; this is the call).
  if (g.entry === "ticketed") return note ?? "Ticketed";
  if (g.door_price_cents === null || g.door_price_cents === undefined) {
    return note ? `Pay at the door · ${note}` : "Pay at the door";
  }
  const cents = g.door_price_cents % 100;
  const amount = `$${Math.floor(g.door_price_cents / 100)}${cents ? `.${String(cents).padStart(2, "0")}` : ""}`;
  return note ? `${amount} at the door · ${note}` : `${amount} at the door`;
}

// Still the fixed §5 sentence, and **no longer the headline anywhere** (Alex, closing
// M2.3): the threshold is our mechanic, not the reader's reason. It sits under W2's
// counts as a quiet fact; W2 is headed "Who else is going?" and the pinned page will
// lead with "Find your crew" (A9/A10). A card on W1 that is short of five says nothing
// about five at all.
// One word for the second number everywhere: "open to meeting" (Alex, M3.2 — it read
// "opt in" here and "opted in" on A26, two words for one idea). "Form", not "open", so
// the sentence does not say "open" twice.
// #14 (Alex, 29 Oct 2026: "draft all four lines yourself"): it said crews form at 5 — the
// design retired on 28 Sept — while the room opens at 2 and going together starts at 3.
// PROPOSED copy (Tatiana's to reword).
export const THRESHOLD_EXPLANATION = "When two people are open to meeting, a room opens for them to say hi. From three, they can go together.";

// Verbatim, on every crowd surface (spec W2). Rewritten by Alex after the M2.1
// on-device walk: the safety property each line describes is unchanged, only how it
// is said. The old set read as a safety notice on a product about making friends.
export const HOUSE_RULES = [
  "Make friends how you used to: in person.",
  "You see each other, or neither of you does.",
  "Come as you are. No pressure, no commitment.",
] as const;

// Sits under the rules on every crowd surface, styled as a fact rather than a rule.
// **Not decoration**: this is the line App Review is pointed at under Guideline 1.2,
// and it is what says meetings happen somewhere public, before the event, with staff
// and crowds around (H5, H10).
//
// **LOAD-BEARING: the App Review line** (#14, Alex, 29 Oct 2026: treat it as a claim, not
// copy). It must stay true of what the database enforces: H5 as amended (a group at a
// curated public spot or at the gathering itself; 1-on-1 always at a curated spot; never a
// private address). It used to add "before doors", which nothing enforces — a squad or a
// 1-on-1 may meet from 3 h before the start to 2 h after the end (`solo_time_ok`).
export const CREWS_MEET = "Squads and 1-on-1s meet at the event itself or at a public spot near it, chosen from a short list, never at a private address.";

// ---------------------------------------------------------------------------
// Onboarding, store path (A1–A2). Final lines are marked; the rest is in the new
// voice (an invitation, not a safety notice) and goes into the full pass with
// Tatiana before the first real crowds (spec §5, "The voice").
// ---------------------------------------------------------------------------

// **Final, and verbatim on A1 only** (spec §5): "not a dating app" appears in this
// one place in the whole product and nowhere else. Everywhere else uses crew
// language.
export const A1_POSITIONING = ["19+", "No location permission, ever", "Not a dating app"] as const;

// Why a photo, asked once, where it is asked for (spec A2).
//
// **Rewritten when the rubric was** (Alex, M3.1). "Your crew looks for a face at a
// patio table" was a promise the check no longer keeps: a photo needs no face at all
// now, and nothing verifies that it is you. Copy that says a photo proves who you are
// while the check approves cartoons is the product describing a different product.
//
// So it encourages a real photo without requiring one, and without claiming anything
// the system enforces.
export const PHOTO_WHY = "A photo of you makes it easier to find each other.";

// **Nothing waits on the check** (Alex, M3.1). A photo shows from the moment it is
// uploaded and the check can only remove, so there is no "checking…" state to tell
// anyone about. **The owner is told one thing only: a rejection.** A possible-minor
// flag is never mentioned to them — it is a note to Alex, not a verdict about them,
// and saying so would tell anyone gaming the check exactly what trips it (the same
// family as H9 keeping an auto-hide quiet from a reporter).
export const PHOTO_REJECTED =
  "That photo is not one we can use. You are still on the list without one. Add a different photo any time.";

// The owner's mirror of `private.can_see_photo` (V6): whether others who can see you
// get your photo. **The database decides**; this exists so A21's preview says the
// same thing, and P88 compares the two for every status so they cannot drift.
export function photoShowsToOthers(status: string): boolean {
  return status !== "rejected";
}

// Gender, asked once, shown to nobody — not even to you (D1, spec A2). The line
// exists because a protected attribute asked for without a reason reads as nosy.
export const GENDER_WHY = "Asked once, for women-only rooms. It never appears on your profile.";

// The 19+ stop is hard and has no soft fail (H8). The line is plain rather than
// apologetic: there is nothing to negotiate and nothing to try again.
export const UNDER_19 = "Pin'd is 19+. You will not be able to continue.";

// The photo, asked at A2 and **required only at A27**, when somebody opts in to
// meeting people at a gathering (Q2, revised). It is never required to pin, and never
// required to have a profile — so A2 asks and does not block, and these two lines are
// what make that legible instead of ambiguous.
//
// The label was "A photo of your face" (Alex, M3.1: "something warmer that still
// makes clear it needs to be them"). It is how a stranger knows who they are looking
// for, so it is not decoration — and it is not a security requirement either.
// It was "A photo, so people know it’s you", which overclaimed for the same reason
// PHOTO_WHY did: nothing checks that it is you.
export const PHOTO_LABEL = "A photo";

// When it is actually needed. Said plainly, because "optional" on its own invites
// somebody to skip it and then hit a wall nobody warned them about.
export const PHOTO_WHEN = "Add one now or later. You’ll need one before you can meet up with anyone.";

// A1's own header, on the screen where the first name is asked.
export const A2_HEADING = "A bit about you";

// The gender question's answers (D1; V3: "Prefer not to say" is always offered). One
// list for A2 and A27 (M3.2) — it lived inside A2's screen until A27 needed it too.
export const GENDER_CHOICES = [
  { value: "woman", name: "Woman" },
  { value: "man", name: "Man" },
  { value: "nonbinary", name: "Nonbinary" },
  { value: "undisclosed", name: "Prefer not to say" },
] as const;
export type GenderChoice = (typeof GENDER_CHOICES)[number]["value"];

// How a crowd's two numbers read — W2, A26's confirmation and A9 alike (Alex, M3.2).
// "Going" counts bodies (a +1 is a body); "open to meeting" counts people, never +1s
// (Q1, and a +1 is never counted as open — decisions). The next step is said only when
// it is one person away (#14, 29 Oct 2026): at 1 open, the room opens at 2; at 2, three
// can go together. It used to say "N more and crews form" at 3–4, counting to the 5 of
// the crew design retired on 28 Sept — while the room had in fact been open since 2.
// PROPOSED copy (Tatiana's to reword).
import { GO_TOGETHER_AT, ROOM_OPENS_AT } from "./constants.ts";

export const SEE_WHOS_GOING = "See who's going";

// The line under "Pin in · I'm going" on W2 and on the app's A8 alike (UI pass 1, 005): what
// it costs, then why to say you'd like to meet.
export function pinNote(cost: string | null | undefined): string {
  return `${cost ? `${cost}. ` : ""}Say you'd like to meet and you'll see everyone else who did.`;
}

// The question over the counters, W2 and A8/A9 alike.
export const WHO_ELSE = "Who else is going?";

// The two counters, stacked, each with its icon (UI pass 1, rule 5, Alex 30 Oct 2026):
// person "37 going", handshake "14 open to meeting" or "Nobody open to meeting yet", on
// every crowd page state, W2 and A9 alike. Nobody pinned at all is one invitation
// instead of two zeros. An ended gathering says how many pinned in, honestly (H6).
export const COUNTERS = {
  nobody: "Nobody’s pinned yet. Be the first.",
  going: (n: number) => `${n} going`,
  open: (n: number) => (n === 0 ? "Nobody open to meeting yet" : `${n} open to meeting`),
  pinnedIn: (n: number) => (n === 1 ? "1 person pinned in." : `${n} people pinned in.`),
} as const;

// **F3 (Build 23 walk): when you're going, the count includes you, clearly.** "3 going" read
// as three other people to someone who was one of them. So for the person who is going (and,
// on the second line, open to meeting) the number is said with them in it: "Just you so far",
// "You and 2 others are going". Someone not going still reads "3 going".
//
// **App only.** It depends on who is reading, and the Worker never renders anything that
// depends on who someone is (CLAUDE.md, the boundary rule): W2 draws COUNTERS, never these.
// C20 fails if anything under src/ uses them.
//
// The number is the database's (gathering_counts), the person's own pin says whether they are
// in it. Everyone else is the rest of it, a +1 of yours included: they are going too.
export const YOU_COUNTERS = {
  going: (n: number, youre: boolean): string => {
    if (!youre) return COUNTERS.going(n);
    const others = Math.max(0, n - 1);
    return others === 0 ? "Just you so far" : `You and ${others} ${others === 1 ? "other" : "others"} are going`;
  },
  open: (n: number, youre: boolean): string => {
    if (!youre) return COUNTERS.open(n);
    const others = Math.max(0, n - 1);
    return others === 0 ? "Just you open to meeting so far" : `You and ${others} ${others === 1 ? "other" : "others"} are open to meeting`;
  },
} as const;

// The next step under the counters, said only when it is one person away (#14).
export function countNext(open: number): string | null {
  return countLine(1, open).next;
}

export function countLine(going: number, open: number): { line: string; next: string | null } {
  // Nobody at all: a bare zero reads as dead rather than early (M2.3), so it invites
  // (Alex, M3.2).
  if (going === 0) return { line: "Nobody’s pinned yet. Be the first.", next: null };
  const line = open === 0 ? `${going} going · nobody open to meeting yet` : `${going} going · ${open} open to meeting`;
  const next =
    open > 0 && open === ROOM_OPENS_AT - 1
      ? "1 more and the room opens"
      : open === GO_TOGETHER_AT - 1
        ? "1 more and there’s enough to go together"
        : null;
  return { line, next };
}

// A gathering's effective end: `ends_at`, or `starts_at` + 180 minutes (decisions Part
// 3). **The database's `public.effective_end` is the rule**; this is its one copy on
// the client side, for screens that must know whether pinning has closed. P118
// compares the two on real rows, so they cannot drift (CLAUDE.md: where a rule has two
// copies across a boundary, compare them).
export const EFFECTIVE_END_MINUTES = 180;
export function effectiveEnd(startsAt: string, endsAt: string | null): string {
  return endsAt ?? new Date(Date.parse(startsAt) + EFFECTIVE_END_MINUTES * 60_000).toISOString();
}

// W2's layout words (UI pass 1, 005), drawn by W2 and by the app's A8/A9 alike.
export const CROWD_PAGE_COPY = {
  details: "Details",
  hideDetails: "Hide details",
  // F8 (Build 23 walk): "Spots nearby" is hidden while it is empty, which is always, until
  // there is something to list. Its words come back with its first list.
  openInMaps: "Open in Maps",
} as const;

// **F9 (Build 23 walk): "Open in Maps" is one pin on the venue, by name and coordinates.** On an
// iPhone it opened Apple Maps at `?ll=<the venue>&q=<its name>`, and Apple reads `q` as words
// typed into its search box: "Drake Hotel" near the Drake Hotel listed every Drake Hotel.
// Apple's place link takes the coordinate as the place and the name as its label, so there
// is nothing to search: one pin. The web pages' script and the app on iOS both use this one
// function. Off Apple, the Google link stays (venueDirections, src/public/map.ts).
export function appleMapsPlace(name: string, latitude: number, longitude: number): string {
  return `https://maps.apple.com/place?coordinate=${encodeURIComponent(`${latitude},${longitude}`)}&name=${encodeURIComponent(name)}`;
}
