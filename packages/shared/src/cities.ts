// The cities Pin'd shows, and which one is live (Alex, 6 Oct 2026 — the app's home, A5).
//
// **One list, here, and nowhere else.** The app's city picker, the list it opens, and the
// Worker's W1 all read it, so a city going live is one line changed — not a picker, a
// label and a filter scattered across screens. It is fixed text, NOT the `cities` table:
// staging holds a Vancouver row for the walk gathering's time zone (scripts/
// walk-gathering.mjs), and a picker reading the table would show Vancouver as live.
//
// `slug` is the `cities.slug` a live city's gatherings are filed under; the list asks
// the database for that city's gatherings only (public_gatherings' p_city).
//
// PROPOSED copy (Tatiana's to reword): the names are names, "Coming soon" is copy.

export interface CityChoice {
  slug: string;
  name: string;
  live: boolean;
  // The city's own clock: a list's "Today" is today in the city, not on the phone.
  timezone: string;
}

export const CITIES: readonly CityChoice[] = [
  { slug: "toronto", name: "Toronto", live: true, timezone: "America/Toronto" },
  { slug: "vancouver", name: "Vancouver", live: false, timezone: "America/Vancouver" },
  { slug: "calgary", name: "Calgary", live: false, timezone: "America/Edmonton" },
  { slug: "montreal", name: "Montreal", live: false, timezone: "America/Toronto" },
];

// The city W1 and the app's list show. Exactly one is live today; when a second goes live,
// W1 (one city per site) is the place that will need a decision, and this throws until it
// has one rather than quietly picking.
export function liveCity(): CityChoice {
  const live = CITIES.filter((c) => c.live);
  if (live.length !== 1) throw new Error(`exactly one live city expected, found ${live.length}: W1 needs a decision`);
  return live[0]!;
}

// Where the app's header goes: the live city's list, not the city picker (#1, Tatiana
// and Alex, 29 Oct 2026). The picker sent her back to tap Toronto again — the one live
// city beside three greyed out — every time. With a second live city this throws with
// `liveCity`, and the header needs the same decision W1 does (most likely: the city
// you were last in).
//
// F6 (Build 23 walk): the Crowds tab is now the live city's list, so home is that tab. liveCity()
// still throws with a second live city, which is what makes this a decision then.
export function homeList(): string {
  liveCity();
  return "/crowds";
}

// A city can be opened only if it is live. A slug that is not in the list is never live.
export function cityOpens(slug: string): boolean {
  return CITIES.some((c) => c.slug === slug && c.live);
}

// The offer at the foot of A5 and of A21 signed out (UI pass 1, 022/038; copy as drawn).
export const PROFILE_OFFER = {
  heading: "No profile needed to pin in.",
  lines: [
    { icon: "pin", lead: "Pin in", rest: "to any event. Free, no profile." },
    { icon: "person", lead: "Meet the crowd.", rest: "See who's going and join the room. Needs a quick profile, about 2 minutes." },
    { icon: "handshake", lead: "Meet one-on-one.", rest: "Opt in separately, only when you want to." },
  ],
  button: "Set Up Your Profile",
  alreadyOnPind: "Already on Pin'd?",
  signIn: "Sign in",
} as const;

export const HOME_COPY = {
  heading: "Find your crowd",
  comingSoon: "Coming soon",
  listEmpty: "Nothing listed in the next seven days yet.",
  // On a card the signed-in person has pinned (#3, Alex's words). The count stays.
  youreGoing: "You're going",
} as const;
