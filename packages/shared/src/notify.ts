// The nine notifications (spec A18: six since the room, Alex 28 Sept 2026; the seventh,
// an invite from someone you've met, 29 Sept; the eighth, a 1-on-1 proposal, 14 Oct; the
// ninth, a keep-in-touch request, 30 Oct; the tenth, a new message, 16 Nov): their
// names, in one place. Settings shows them as switches; the Worker's emails name the one
// they are stopping. A switch is on unless the person switched it off.

export type NotificationKind = "digest" | "room_open" | "plan_status" | "day_of" | "next_morning" | "room_activity" | "invite" | "solo_proposal" | "keep_request" | "chat_message";

export const NOTIFICATIONS: { kind: NotificationKind; label: string; what: string }[] = [
  { kind: "room_open", label: "Someone else wants to meet", what: "The first time someone else at a gathering you pinned says they'd like to meet." },
  { kind: "chat_message", label: "Messages", what: "A new message in your 1-on-1 chat or a squad you're in, at most once every few minutes. Never the message itself." },
  { kind: "room_activity", label: "Room activity", what: "New messages in a room since you last looked, at most once an hour." },
  { kind: "solo_proposal", label: "1-on-1 requests", what: "Someone at a gathering you pinned asks to meet you 1-on-1." },
  { kind: "keep_request", label: "Keep in touch requests", what: "Someone you met at a gathering asks to keep in touch." },
  { kind: "plan_status", label: "Groups and plans", what: "An invite, a group's plan, a yes to your 1-on-1, or a group or 1-on-1 that's off." },
  { kind: "day_of", label: "On the day", what: "About three hours before, where and when your group meets." },
  { kind: "next_morning", label: "The morning after", what: "Did you meet up, or how the night went." },
  { kind: "invite", label: "Invites from people you've met", what: "Someone you kept in touch with is going to something and asks if you'd like to come." },
  { kind: "digest", label: "Monday's crowds", what: "This week's crowds, every Monday at 6 pm." },
];

// What nothing sends yet. The kind and its switch stay in the database; Settings does not
// offer a switch for something that never arrives (18 Dec 2026). **Whoever builds the
// Monday digest empties this list** — N10 fails while a sender exists and this hides it.
export const NOT_SENT_YET: readonly NotificationKind[] = ["digest"];
export const SETTINGS_NOTIFICATIONS = NOTIFICATIONS.filter((n) => !NOT_SENT_YET.includes(n.kind));

// How an email names the kind it is stopping ("Stop room activity emails").
export const NOTIFICATION_NAME: Record<NotificationKind, string> = Object.fromEntries(
  NOTIFICATIONS.map((n) => [n.kind, n.label.toLowerCase()]),
) as Record<NotificationKind, string>;

// The pre-prompt, shown before the phone's own permission request — never on launch,
// only once someone is in a room and push has something to say (Tatiana's to reword).
export const PUSH_ASK = {
  title: "Get told when someone says hi",
  line: "We'll let you know when someone else wants to meet, and when your room is talking, never more than once an hour.",
  yes: "Turn on",
  no: "Not now",
} as const;

// A phone's push registration moved to another account (L8; Alex, 6 Oct 2026). Allowed —
// re-registering is how a phone changes hands — but never silent: on the next start, a
// phone that registered itself for this account, and finds the server no longer has it
// for this account, says so instead of quietly taking it back. A phone that last
// registered for someone ELSE is a phone that changed hands: no line, just register.
export function pushWasTaken(o: {
  local: { token: string; userId: string } | null;
  token: string;
  userId: string;
  serverHasIt: boolean;
}): boolean {
  return !!o.local && o.local.token === o.token && o.local.userId === o.userId && !o.serverHasIt;
}

// A tapped notification opens the page it is about, once (A18; M3.3b). Two roads lead
// here: the tap that launched the app, read at start because it arrived before anything
// was listening (a cold start), and a tap while the app runs (the listener) — and the
// launching tap can come down both. Only a path on our own site is opened ("//host" is
// another site).
export function tapOpener(open: (path: string) => void): (tap: { id: string; data: unknown }) => void {
  const opened = new Set<string>();
  return ({ id, data }) => {
    const path = (data as { path?: unknown } | null | undefined)?.path;
    if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//")) return;
    if (opened.has(id)) return;
    opened.add(id);
    open(path);
  };
}

// PROPOSED copy (Tatiana's to reword).
export const PUSH_TAKEN = {
  title: "Notifications are off on this phone",
  line: "Another pin'd account turned them on for this phone, so they stopped coming to you.",
  yes: "Turn them back on",
  no: "Leave them off",
} as const;
