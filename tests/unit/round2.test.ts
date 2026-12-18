// UI pass 1, round 2 (Alex, 30 Oct 2026): the rules that are shared so no screen can go its
// own way, each proved by a test that fails when one does. Each scanner first proves it can
// see the thing it looks for (CLAUDE.md, "A test that reads the source must prove its own
// pattern matches something real").
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { CROWD_COPY } from "../../packages/shared/src/crowd.ts";
import { HERE_COPY, ROOM_COPY } from "../../packages/shared/src/room.ts";
import { ONE_ON_ONE_COPY, oneOnOneLine, oneOnOneState, type OneOnOneState } from "../../packages/shared/src/solo.ts";
import { INBOX_COPY, readMyChats } from "../../packages/shared/src/myevents.ts";
import { iconSvg } from "../../packages/shared/src/icons.ts";

const APP = join("app", "src");
function files(dir: string, out: string[] = []): string[] {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) files(p, out);
    else if (/\.tsx?$/.test(f)) out.push(p);
  }
  return out;
}
const unix = (p: string) => p.split(String.fromCharCode(92)).join("/");
const ALL = files(APP).map((p) => ({ path: unix(p), src: readFileSync(p, "utf8") }));
const read = (rel: string) => ALL.find((f) => f.path.endsWith(rel))?.src ?? "";
const isRoute = (p: string) => p.includes("app/src/app/");

describe("Every screen and every step opens at the top (item 3)", () => {
  // A route that changes step re-renders AppScreen in place, so the scroll it had stays.
  const STEP = /\bset(Step|Stage|Page|Sent)\(/;
  const stepping = ALL.filter((f) => STEP.test(f.src) && !f.path.endsWith("components/AppScreen.tsx"));

  it("S56 a route with steps passes each one to the frame, and a component inside it calls useStepTop", () => {
    assert.ok(stepping.length >= 4, `only ${stepping.length} files with steps found: the pattern cannot see them`);
    for (const name of ["app/opt-in/[slug].tsx", "app/pin/[slug].tsx", "profile/WhereStep.tsx", "profile/IdentityStep.tsx"]) {
      assert.ok(stepping.some((f) => f.path.endsWith(name)), `${name} changes step and the scan missed it`);
    }
    for (const f of stepping) {
      if (isRoute(f.path)) {
        const frames = f.src.match(/<AppScreen\b[^>]*>/g) ?? [];
        const scrolling = frames.filter((t) => !/scroll=\{false\}/.test(t));
        assert.ok(scrolling.length > 0, `${f.path} has steps and no frame`);
        for (const t of scrolling) assert.match(t, /\bstep=\{/, `${f.path}: ${t} keeps the last step's scroll`);
      } else {
        assert.match(f.src, /useStepTop\(/, `${f.path} changes step without useStepTop: the next step opens where the last was scrolled`);
      }
    }
  });

  it("S57 the frame scrolls to the top on every step, and nothing else in the app scrolls a page", () => {
    const frame = read("components/AppScreen.tsx");
    assert.match(frame, /useEffect\(toTop, \[step, toTop\]\)/, "the frame ignores a route's step");
    assert.match(frame, /export function useStepTop\(step: unknown\)[\s\S]{0,160}toTop\(\);[\s\S]{0,20}\}, \[step, toTop\]\)/, "useStepTop does not scroll to the top");
    assert.match(frame, /scrollTo\(\{ y: 0, animated: false \}\)/);
    const own = ALL.filter((f) => !/components\/(AppScreen|keyboard)\.tsx?$/.test(f.path) && /\.scrollTo(End)?\(|contentOffset=/.test(f.src)).map((f) => f.path);
    assert.deepEqual(own, [], "these scroll a page themselves");
  });
});

describe("Wherever you type, the screen makes room for the keyboard (item 4)", () => {
  const KEYBOARD = /KeyboardAvoidingView|automaticallyAdjustKeyboardInsets|Keyboard\.addListener|visualViewport/;

  it("S52 the keyboard is measured in one place: no screen or component measures it itself", () => {
    assert.match(read("components/keyboard.ts"), KEYBOARD, "the pattern cannot see the one place that measures it");
    const own = ALL.filter((f) => !f.path.endsWith("components/keyboard.ts") && KEYBOARD.test(f.src)).map((f) => f.path);
    assert.deepEqual(own, [], "these handle the keyboard on their own");
  });

  it("S53 every sheet is the shared frame: no component opens a Modal of its own", () => {
    assert.match(read("components/Sheet.tsx"), /<Modal\b/, "the pattern cannot see the sheet's own Modal");
    const own = ALL.filter((f) => !f.path.endsWith("components/Sheet.tsx") && /<Modal\b|from "react-native-modal"/.test(f.src)).map((f) => f.path);
    assert.deepEqual(own, [], "these open a sheet the keyboard can cover");
  });

  it("S54 the page, the conversation and the sheet each give up the keyboard's room, and keep the field typed in, with its button, in view", () => {
    const frame = read("components/AppScreen.tsx");
    const page = frame.slice(frame.indexOf("function Page"), frame.indexOf("function Conversation"));
    assert.match(page, /useKeyboardRoom\(edges\)/);
    assert.match(page, /paddingBottom: room/, "a page's scroll runs under the keyboard");
    assert.match(page, /useKeepInView\(ref, inset\)/, "a page does not bring the focused field into view");
    assert.match(page, /onScroll=\{onScroll\}/, "the page does not tell useKeepInView where it is");
    const sheet = read("components/Sheet.tsx");
    assert.match(sheet, /bottom: inset/, "a sheet sits behind the keyboard");
    assert.match(sheet, /maxHeight: tallest/, "a sheet can be taller than what the keyboard leaves");
    assert.match(sheet, /useKeepInView\(ref, inset\)/, "a sheet does not bring the focused field into view");
    const kb = read("components/keyboard.ts");
    assert.match(kb, /ROOM_BELOW/, "the field is kept in view but its button is not");
    assert.match(kb, /focusin/, "on the web, moving to the next field does not bring it into view");
    assert.match(kb, /"keyboardDidShow"/, "on iOS, moving to the next field does not bring it into view");
  });

  it("S55 every field is inside one of the two frames: every route with a field draws AppScreen, and every component with one is drawn by a route or a sheet", () => {
    const FIELD = /<TextInput\b|<Field\b/;
    const withFields = ALL.filter((f) => FIELD.test(f.src) && !f.path.endsWith("components/ui.tsx"));
    assert.ok(withFields.length >= 8, `only ${withFields.length} files with a field found`);
    for (const f of withFields.filter((x) => isRoute(x.path))) assert.match(f.src, /<AppScreen\b/, `${f.path} has a field outside the frame`);
    // A component's own vertical ScrollView would sit inside the frame's and keep its field
    // from it. A sideways row (the room's openers over the box) scrolls nothing vertical.
    const VERTICAL = /<ScrollView\b(?![^>]*\bhorizontal\b)/;
    assert.ok(VERTICAL.test("<ScrollView contentContainerStyle={x}>") && !VERTICAL.test("<ScrollView horizontal showsHorizontalScrollIndicator={false}>"), "the pattern cannot tell the two apart");
    for (const f of withFields.filter((x) => !isRoute(x.path))) {
      assert.ok(!VERTICAL.test(f.src), `${f.path} scrolls its field in a ScrollView of its own, out of the frame's reach`);
    }
  });
});

describe("In the room is not at the venue (item 5)", () => {
  it("S58 room copy never says 'here'; arriving says 'arrived', with its own count", () => {
    const words = (o: Record<string, unknown>) =>
      Object.values(o).flatMap((v) => (typeof v === "string" ? [v] : typeof v === "function" ? [String((v as (...a: unknown[]) => unknown)("Sam", "Sam"))] : []));
    const room = words(ROOM_COPY as unknown as Record<string, unknown>);
    assert.ok(room.length > 20, "the scan cannot see the room's copy");
    assert.ok(/\bhere\b/i.test("You're the first here"), "the pattern cannot see the word");
    assert.deepEqual(room.filter((w) => /\bhere\b/i.test(w)), [], "the room says 'here'");
    assert.equal(ROOM_COPY.firstHeading, "You're the first in the room");
    assert.equal(CROWD_COPY.roomCount(4), "4 in the room");
    assert.equal(HERE_COPY.label, "I've arrived");
    assert.equal(HERE_COPY.count(3), "3 have arrived");
    assert.equal(HERE_COPY.count(1), "1 has arrived");
  });

  it("S59 the crowd page: the Meeting Room under the counters, then squads, then 'I've arrived' with its count; the counters carry no arrivals", () => {
    const a9 = read("app/(tabs)/crowd/[slug].tsx");
    const counters = a9.indexOf("<Counters ");
    const room = a9.indexOf("styles.roomCard");
    const squads = a9.indexOf("<SquadSection ");
    const arrived = a9.indexOf("<ImHere ");
    assert.ok(counters > 0 && room > 0 && squads > 0 && arrived > 0, "the page's pieces cannot be found");
    assert.ok(counters < room && room < squads && squads < arrived, "out of order: counters, room, squads, I've arrived");
    assert.doesNotMatch(a9.slice(counters, a9.indexOf("/>", counters)), /extra=|HERE_COPY/, "the arrivals count is back with the top counters");
    assert.equal((a9.match(/<ImHere /g) ?? []).length, 1, "'I've arrived' is drawn twice on the crowd page");
    // Only on the night: the here read is null outside -3 h .. the end, and ImHere hangs on it.
    assert.match(a9, /t < Date\.parse\(g\.startsAt\) - 3 \* 3_600_000 \|\| t >= Date\.parse\(g\.effectiveEnd\)\) return setHereNow\(null\)/);
    assert.match(a9, /\{here \? \(\s*<View[^>]*>\s*<ImHere /, "'I've arrived' shows outside the night");
  });
});

describe("A missing 1-on-1 button always says why (item 8)", () => {
  // Requests run to the effective end since build 23 (16 Nov 2026): `ended`, not `started`.
  const base = { atGathering: true, available: true, asked: false, ended: false, inPlan: false, mineOn: true, open: true, connected: false };

  it("O01 the button shows exactly when everything allows it, and each fact on its own turns it into its reason", () => {
    assert.equal(oneOnOneState(base), "ask");
    const one: [Partial<typeof base>, OneOnOneState][] = [
      [{ atGathering: false }, "elsewhere"],
      [{ available: false }, "paused"],
      [{ asked: true }, "asked"],
      [{ ended: true }, "closed"],
      [{ connected: true }, "connected"],
      [{ inPlan: true }, "planned"],
      [{ mineOn: false }, "turnOn"],
      [{ open: false }, "theirs"],
    ];
    for (const [f, want] of one) assert.equal(oneOnOneState({ ...base, ...f }), want, JSON.stringify(f));
  });

  it("O02 a request already sent stays 'sent' even after the end; your own reason comes before theirs; a connection is always Message", () => {
    assert.equal(oneOnOneState({ ...base, asked: true, ended: true, open: false }), "asked");
    assert.equal(oneOnOneState({ ...base, mineOn: false, open: false }), "turnOn", "it blamed them for your own switch");
    assert.equal(oneOnOneState({ ...base, ended: true, open: false }), "closed");
    // Someone you are connected with: your chat, whatever else is true (here or elsewhere).
    assert.equal(oneOnOneState({ ...base, connected: true, atGathering: false, mineOn: false, ended: true }), "connected");
  });

  it("O03 every state but the button has a line, one line, with no em dash; theirs names them and nothing else", () => {
    const states: OneOnOneState[] = ["asked", "theirs", "turnOn", "closed", "paused", "planned", "elsewhere"];
    for (const s of states) {
      const line = oneOnOneLine(s, "Priya");
      assert.ok(line && line.length > 10 && !line.includes("\n") && !line.includes("—"), `${s}: ${line}`);
    }
    assert.equal(oneOnOneLine("ask", "Priya"), null);
    assert.equal(oneOnOneLine("connected", "Priya"), null, "Message is a button, not a line");
    assert.equal(oneOnOneLine("theirs", "Priya"), "Priya isn't taking 1-on-1 requests");
    assert.equal(oneOnOneLine("turnOn", "Priya"), "Turn on 1-on-1 at this event to send requests");
    assert.equal(oneOnOneLine("closed", "Priya"), "Requests closed when the event ended");
  });

  it("O04 the sheet cannot be drawn without its 1-on-1 part, every caller fills it from useOneOnOne, and 'turn on' comes with the switch", () => {
    const sheet = read("components/PersonSheet.tsx");
    assert.match(sheet, /oneOnOne: SheetOneOnOne \| null;/, "the 1-on-1 part is optional again: a screen can leave it out and show nothing");
    assert.match(sheet, /state === "turnOn" \? <OneOnOneSwitch /, "'Turn on 1-on-1 chats' without the switch");
    assert.match(sheet, /oneOnOneLine\(oneOnOne\.state, person\.firstName\)/);
    const callers = ALL.filter((f) => /<PersonSheet\b/.test(f.src) && !f.path.endsWith("PersonSheet.tsx"));
    assert.ok(callers.length >= 2, "the scan cannot see the sheet's callers");
    for (const f of callers) {
      assert.match(f.src, /oneOnOne=\{sheet \? oneOnOne\.forPerson\(sheet\.id\) : null\}/, `${f.path} draws the sheet without the shared 1-on-1 part`);
      assert.match(f.src, /useOneOnOne\(/, `${f.path} works out 1-on-1 on its own`);
    }
    assert.match(read("app/person/[id].tsx"), /oneOnOneLine\("elsewhere"/, "a full profile says nothing about 1-on-1");
  });
});

describe("The chat leads (item 9)", () => {
  const group = read("app/group/[id].tsx");
  const room = read("app/room/[id].tsx");
  const menuAt = group.indexOf("<Sheet visible={menu}");
  const infoAt = room.indexOf("<Sheet visible={info}");

  it("S60 the squad page: sharing, details, leaving and 'Get the app' are in the ••• sheet; 'I've arrived' is the slim row, with Later", () => {
    assert.ok(menuAt > 0, "the squad's ••• sheet is gone");
    for (const [what, pattern] of [
      ["share", /SHARE_COPY\.button/],
      ["get the app", /<GetTheApp \/>/],
      ["leave", /SQUAD_COPY\.leave/],
      ["call off", /SOLO_COPY\.callOff\b/],
    ] as const) {
      const at = group.search(pattern);
      assert.ok(at > 0, `cannot find ${what}`);
      assert.ok(at > menuAt, `${what} is on the page above the chat, not in the ••• sheet`);
    }
    assert.doesNotMatch(group, /<Field\b/, "the old 'I'm here' form is back on the page");
    assert.match(group, /<ImHere\s+slim\b/, "'I've arrived' is not the slim row");
    assert.match(group, /onLater=\{/, "'I've arrived' cannot be put away");
    assert.match(group, /putAway\(`arrived\.\$\{view\.id\}`\)/, "Later is not for this squad only");
  });

  it("S61 the room: the header, one optional line, then the conversation; the faces are in the info sheet", () => {
    assert.ok(infoAt > 0, "the room's info sheet is gone");
    const faces = room.indexOf("<SideScroll>");
    assert.ok(faces > infoAt, "the row of faces is on the page above the conversation");
    const goTogether = room.indexOf("ROOM_COPY.enoughToGo");
    assert.ok(goTogether > 0 && !room.slice(goTogether - 400, goTogether).includes("styles.go}"), "go-together is a card again, not a line");
  });
});

// UI pass 1, round 3, item 11: A19 says what kind of chat each row is, at a glance.
describe("My Events says what kind of chat each row is (round 3, item 11)", () => {
  const inbox = read("app/(tabs)/my-events.tsx");

  it("M30 my_chats' answer carries a squad's size and faces, and a 1-on-1's other person", () => {
    const [e] = readMyChats([{ gathering_id: "g", slug: "s", starts_at: "2026-10-31T00:00:00Z", crews: [
      { crew_id: "c", kind: "crew", name: "Section 314", members: 3, faces: [{ person_id: "p", first_name: "Ari", photo_path: "a/1.jpg" }] },
      { crew_id: "d", kind: "solo", partner: "Sam" },
    ] }]);
    assert.equal(e.crews[0].members, 3);
    assert.deepEqual(e.crews[0].faces, [{ id: "p", firstName: "Ari", photoPath: "a/1.jpg" }]);
    assert.deepEqual(e.crews[1].faces, [], "a missing list is empty, never a crash");
    assert.equal(INBOX_COPY.squadTag(3), "Squad · 3 of you");
    assert.equal(INBOX_COPY.meetingRoom, "pin'd Meeting Room");
  });

  it("S62 every chat row has its tag and picture; the Meeting Room is first under its event", () => {
    assert.ok(inbox.length > 0, "cannot read A19");
    for (const tag of ["INBOX_COPY.everyoneTag", "INBOX_COPY.squadTag(", "INBOX_COPY.oneOnOneTag", "INBOX_COPY.womenOnlyTag"]) {
      assert.ok(inbox.includes(tag), `a row lost its tag: ${tag}`);
    }
    const first = inbox.indexOf("const rows: Row[] = [");
    assert.ok(first > 0 && /kind: "room"/.test(inbox.slice(first, first + 200)), "the Meeting Room is not the first row under its event");
    assert.match(inbox, /function KindMark\b/, "rows are told apart by colour alone");
    assert.match(inbox, /<KindMark row=\{row\}/, "a row does not draw its kind");
  });
});

// Round 3, item 10: 1-on-1 is one switch per event, on the crowd page.
describe("1-on-1 is one switch per event (round 3, item 10)", () => {
  const uses = ALL.filter((f) => /<OneOnOneSwitch\b/.test(f.src));

  it("S63 every switch names its event; Settings has none; nothing asks the old account switch", () => {
    assert.ok(uses.length >= 3, `can see only ${uses.length} files drawing the switch`);
    for (const f of uses) {
      for (const tag of f.src.match(/<OneOnOneSwitch\b[^>]*>/g) ?? []) assert.match(tag, /gatheringId=\{/, `${f.path}: a switch with no event`);
    }
    assert.ok(read("app/settings.tsx").length > 0, "cannot read Settings");
    assert.doesNotMatch(read("app/settings.tsx"), /OneOnOneSwitch/, "the 1-on-1 switch is back in Settings");
    const lib = read("lib/solo.ts");
    assert.match(lib, /"set_event_one_on_one"/, "cannot see the per-event write");
    assert.doesNotMatch(lib, /"set_one_on_one"|"my_one_on_one"/, "the app asks the old account switch");
  });

  // Build 23 (Alex, 16 Nov 2026): the question is there as soon as you have pinned in, and once
  // it is on, "Open to 1-on-1 here" is its own section, before the people — reciprocal (H3).
  it("S64 the 1-on-1 question sits on the crowd page pinned or open, before the people; its list shows only with it on", () => {
    const crowd = read("app/(tabs)/crowd/[slug].tsx");
    const here = read("components/OneOnOneHere.tsx");
    const draws = [...crowd.matchAll(/<OneOnOneHere\b[\s\S]*?openToMeeting(=\{false\})?[\s}]/g)].map((m) => (m[1] ? "pinned" : "open"));
    assert.deepEqual(draws.sort(), ["open", "pinned"], "the question is missing from the pinned or the open state");
    const at = (x: string) => crowd.indexOf(x);
    const order = [crowd.search(/openToMeeting\s+facts=\{solo\}/), ...["CROWD_COPY.listHeading}", "ONE_ON_ONE_COPY.tapAnyone", "view.faces.length === 0"].map(at)];
    assert.ok(order.every((i) => i > 0), `cannot find a piece: ${order}`);
    assert.deepEqual([...order].sort((x, y) => x - y), order, "the 1-on-1 section moved below the people");
    // In the section: the switch first; the list only when it is on, the one line when it is off.
    assert.match(here, /\{!on \? \(\s*<Text style=\{styles\.off\}>\{ONE_ON_ONE_COPY\.offLine\}/, "with it off, something other than the one line shows");
    assert.ok(here.indexOf("<OneOnOneSwitch") < here.indexOf("ONE_ON_ONE_COPY.sectionHeading"), "the list comes before the question");
    assert.match(here, /const open = faces\.filter\(\(f\) => facts\?\.open\.includes\(f\.id\)\)/, "the list is not what solo_people answered");
    // Not open to meeting yet: the turn-on walks you there first, never a refusal.
    assert.match(here, /onChange=\{\(v\) => v && onTurnOnFirst\(\)\}/);
    assert.match(crowd, /router\.push\(`\/opt-in\/\$\{slug\}\?oneOnOne=1`\)/, "no profile yet: A27 is not where turning it on goes");
    assert.match(read("app/opt-in/[slug].tsx"), /if \(oneOnOne === "1"\) \{\s*await setOneOnOne\(fresh\.gatheringId, true, "everyone"\);\s*return router\.replace\(`\/crowd\/\$\{slug\}`\);/, "A27 does not land back with 1-on-1 on");
    assert.equal(ONE_ON_ONE_COPY.switchLabel, "Open to meeting people 1-on-1 at this event?");
    assert.equal(ONE_ON_ONE_COPY.offLine, "Turn this on to see who's open to 1-on-1");
    assert.equal(ONE_ON_ONE_COPY.sectionHeading, "Open to 1-on-1 here");
    assert.equal(ONE_ON_ONE_COPY.ask, "Request to chat");
    assert.equal(ONE_ON_ONE_COPY.sent("Priya"), "Request sent");
  });
});

// Round 3, item 13: the bottom tab bar, drawn once (components/TabBar.tsx), iOS and the web.
describe("The tab bar (round 3, item 13)", () => {
  const bar = read("components/TabBar.tsx");
  const layout = read("app/(tabs)/_layout.tsx");

  it("S65 the tabs draw components/TabBar: an icon each, a Tap each, 44 pt or more, the count and the dot from data the tabs hold", () => {
    assert.ok(bar.length > 0 && layout.length > 0, "cannot read the bar or the layout");
    assert.match(layout, /tabBar=\{\(props\) => <TabBar \{\.\.\.props\} tabs=\{tabs\} \/>\}/, "the tabs draw their own bar again");
    for (const [tab, icon] of [["crowds", "pin"], ['"my-events"', "chat"], ["connections", "handshake"], ["me", "person"]]) {
      assert.match(layout, new RegExp(`${tab}: \{ icon: "${icon}"`), `${tab} lost its ${icon}`);
    }
    assert.match(layout, /dot: unread > 0/, "My Events lost its unread dot (F10)");
    assert.match(layout, /dot: waiting > 0/, "Connections lost its dot");
    assert.match(bar, /<Tap\b[\s\S]*?accessibilityRole="tab"/, "a tab is not a Tap");
    assert.doesNotMatch(bar, /Pressable/, "a raw Pressable in the bar (S45)");
    const min = Number(/tab: \{[^}]*minHeight: (\d+)/.exec(bar)?.[1]);
    assert.ok(min >= 44, `a tab is ${min} pt tall`);
    assert.match(bar, /haptic=\{state\.index === index \? null : "action"\}/, "no light tap on switching, or one on the open tab");
  });

  it("S66 the pill moves inside 250 ms and is instant under Reduce Motion (S46)", () => {
    const ms = Number(/const PILL_MS = (\d+)/.exec(bar)?.[1]);
    assert.ok(ms > 0 && ms <= 250, `the pill takes ${ms} ms`);
    assert.match(bar, /if \(reduce\) return v\.setValue/, "the pill moves under Reduce Motion");
    assert.match(bar, /useNativeDriver: NATIVE_DRIVER/);
  });

  it("I20 the active icon is filled; the inactive one is lines; the handshake, with nothing to fill, is heavier", () => {
    const line = iconSvg("pin", 24, "#fff");
    const full = iconSvg("pin", 24, "#fff", { hole: "#000" });
    assert.doesNotMatch(line, /fill="#fff"/);
    assert.match(full, /fill="#fff"/, "the active pin is not filled");
    assert.match(full, /fill="#000"/, "the pin lost its dot");
    for (const n of ["chat", "person"] as const) assert.match(iconSvg(n, 24, "#fff", { hole: "#000" }), /fill="#fff"/, `${n} is not filled`);
    assert.match(iconSvg("handshake", 24, "#fff", { hole: "#000" }), /stroke-width="2.6"/);
  });
});

// Round 3, item 14: where the tab bar shows is one rule, the (tabs) group.
describe("The tab bar shows on the tabs and the crowd page, nowhere else (round 3, item 14)", () => {
  const inGroup = ALL.filter((f) => f.path.includes("app/src/app/(tabs)/") && !f.path.endsWith("_layout.tsx")).map((f) => f.path.split("app/src/app/(tabs)/")[1]).sort();

  it("S67 inside (tabs): the four tabs, a city's list and the crowd page; every chat, sign-in, A27 and Settings outside", () => {
    assert.deepEqual(inGroup, ["city/[slug].tsx", "connections.tsx", "crowd/[slug].tsx", "crowds.tsx", "me.tsx", "my-events.tsx"], "a route joined or left the tabs, so the bar shows where it shouldn't or vanishes where it should be");
    for (const outside of ["app/room/[id].tsx", "app/group/[id].tsx", "app/opt-in/[slug].tsx", "app/(onboarding)/sign-in.tsx", "app/settings.tsx", "app/pin/[slug].tsx"]) {
      assert.ok(ALL.some((f) => f.path.endsWith(`src/${outside}`)), `cannot find ${outside} outside the tabs`);
    }
    const layout = read("app/(tabs)/_layout.tsx");
    // #19 added animation: "none" beside href: null (S69); the route is still hidden.
    assert.match(layout, /<Tabs\.Screen name="crowd\/\[slug\]" options=\{\{ href: null(, animation: "none")? \}\} \/>/, "the crowd page grew a tab of its own");
    assert.match(layout, /<InTabs\.Provider value>/, "screens in the tabs don't know the bar holds the bottom edge");
    assert.doesNotMatch(ALL.filter((f) => isRoute(f.path)).map((f) => f.src).join("\n"), /tabBarStyle|tabBarVisible|display: "none"[^\n]*tab/i, "a screen hides or shows the bar itself");
  });
});

// Round 3, item 15: the launch intro.
describe("The launch intro (round 3, item 15)", () => {
  const intro = read("components/Intro.tsx");
  it("S68 the shared tagline, about two seconds, cold start only, iOS only, instant under Reduce Motion, Animated only", () => {
    assert.ok(intro.length > 0, "cannot read the intro");
    assert.match(intro, /\{ONE_LINER\}/, "the tagline is not packages/shared's");
    assert.doesNotMatch(intro, /See who's going/, "the tagline is retyped");
    const t = /taglineAt: (\d+), taglineMs: (\d+), leaveAt: (\d+), leaveMs: (\d+)/.exec(intro);
    assert.ok(t, "cannot read the timeline");
    const total = Number(t![3]) + Number(t![4]);
    assert.ok(total >= 1500 && total <= 2500, `the intro takes ${total} ms`);
    assert.match(intro, /^let played = false;$/m, "'only on a cold start' is not module state");
    assert.match(intro, /Platform\.OS === "ios" && !played/);
    assert.match(intro, /isReduceMotionEnabled\(\)[\s\S]*if \(reduce\) \{\s*tagline\.setValue\(1\)/, "it fades under Reduce Motion");
    assert.doesNotMatch(intro, /reanimated|Lottie/i);
    assert.match(read("app/_layout.tsx"), /<Intro \/>/, "the intro is not mounted");
  });
});

// #19 (black screen after back, iOS): a hidden tab route's fade starts it at opacity 0, and a
// re-commit on iOS can leave it there under a drawn tab bar. The hidden routes never fade.
describe("Hidden tab routes never fade (#19)", () => {
  it("S69 every href: null route in the tabs has animation 'none'", () => {
    const layout = read("app/(tabs)/_layout.tsx");
    const hidden = [...layout.matchAll(/<Tabs\.Screen name="([^"]+)" options=\{\{([^}]*href: null[^}]*)\}\}/g)];
    // The pattern must see the two real hidden routes, or "every one" passes by finding none.
    assert.deepEqual(hidden.map((m) => m[1]).sort(), ["city/[slug]", "crowd/[slug]"], "the scan cannot see the hidden routes");
    for (const [, name, options] of hidden) assert.match(options!, /animation: "none"/, `${name} fades`);
  });

  // F1 (#19 again, Build 23 walk): a black tab after fast switching on iOS. The navigator's fade
  // was native-driven over all four tabs at once and could be cut off mid-way; now the
  // navigator never animates and each tab fades itself in on the JavaScript driver, from more
  // than nothing, back at 1 whenever it stops. check:tabs switches for a minute in Chrome.
  it("S70 the navigator never animates a tab; TabScene fades on the JS driver, from above 0, and rests at 1", () => {
    const layout = read("app/(tabs)/_layout.tsx");
    assert.match(layout, /screenOptions=\{\{ headerShown: false, animation: "none" \}\}/, "the navigator animates the tabs again");
    assert.doesNotMatch(layout, /"fade"|"shift"|transitionSpec|sceneStyleInterpolator/, "a navigator transition came back");
    assert.match(layout, /screenLayout=\{\(\{ children \}\) => <TabScene>\{children\}<\/TabScene>\}/, "the tabs are not wrapped in TabScene");
    const motion = read("components/Motion.tsx");
    const scene = motion.slice(motion.indexOf("export function TabScene"));
    assert.ok(scene.length > 100 && scene.length < motion.length, "S70 cannot find TabScene");
    const body = scene.slice(0, scene.indexOf("\n}\n") + 3);
    assert.match(body, /useNativeDriver: false/, "the tab fade went back to the native driver");
    assert.doesNotMatch(body, /NATIVE_DRIVER|useNativeDriver: true/, "the tab fade went back to the native driver");
    assert.match(body, /return \(\) => \{\s*a\.stop\(\);\s*v\.setValue\(1\);/, "an interrupted tab fade is not put back to fully drawn");
    assert.match(body, /a\.start\(\(\) => v\.setValue\(1\)\)/, "a finished or stopped tab fade does not end at 1");
    const from = Number((read("lib/motion.ts").match(/export const TAB_FADE_FROM = ([\d.]+)/) ?? [])[1]);
    assert.ok(from > 0 && from < 1, "the tab fade starts from nothing (or does not fade)");
  });
});

// F4 (Build 23 walk): pull down to refresh on Crowds, the event page, My Events, Connections
// and Profile. One way: AppScreen's onRefresh, which draws the platform's own control.
describe("Pull down to refresh (F4)", () => {
  it("S71 the five screens pass onRefresh to their frame, and the frame draws RefreshControl from it", () => {
    const frame = read("components/AppScreen.tsx");
    assert.match(frame, /refreshControl=\{onRefresh \? <RefreshControl refreshing=\{refreshing\} onRefresh=\{pulled\}/, "AppScreen does not draw the pull from onRefresh");
    for (const f of ["app/(tabs)/city/[slug].tsx", "app/(tabs)/crowd/[slug].tsx", "app/(tabs)/my-events.tsx", "app/(tabs)/connections.tsx", "app/(tabs)/me.tsx"]) {
      assert.match(read(f), /<AppScreen[^>]*onRefresh=\{/, `${f} cannot be pulled to refresh`);
    }
    // Crowds is the city list (F6), so it is pulled through CityList.
    assert.match(read("app/(tabs)/crowds.tsx"), /<CityList /, "Crowds is not the list that refreshes");
  });
});

// F7 (Build 23 walk): no "No plan yet · add a place or time" and no place/time control in a
// squad or 1-on-1 chat. A squad's place and time, set when it was started, are one grey line,
// only when set. Nothing needs a place or a time to chat, join or carry on (the database's side
// is start_squad, join_squad, crew_messages_post_members and admin_groups_tick, none of which
// reads one; P-cases already hold the pair's lifecycle without a place).
describe("No place or time in a chat (F7)", () => {
  it("S72 the squad and 1-on-1 chats have no place control and no 'No plan yet'; the squad's line shows only when set", () => {
    for (const f of ["app/group/[id].tsx", "app/chat/[id].tsx"]) {
      const src = read(f);
      assert.ok(src.length > 1000, `S72 cannot read ${f}`);
      assert.doesNotMatch(src, /SoloPlace|addPlace|noPlan|setPlaceOpen/, `${f} offers a place or time again`);
    }
    assert.match(read("app/group/[id].tsx"), /\) : view\.squad && planText \? \(/, "the squad's place line shows when nothing is set");
    assert.doesNotMatch(readFileSync("packages/shared/src/squad.ts", "utf8") + readFileSync("packages/shared/src/solo.ts", "utf8"), /No plan yet|Add a place or time/, "'No plan yet' is back in the copy");
  });
});

// F10 (Build 23 walk): a dot on My Events when any chat has unread messages, the count on each
// row, both moved by Realtime through postgres_changes only (never broadcast, which ignores RLS).
describe("Unread, live (F10)", () => {
  it("S73 the tabs subscribe once, to postgres_changes on all three message tables, and read my_chats again", () => {
    const lib = read("lib/myevents.ts");
    assert.match(read("app/(tabs)/_layout.tsx"), /useChatsLive\(\);/, "the tabs do not listen for messages");
    assert.match(lib, /CHAT_TABLES = \["room_messages", "crew_messages", "connection_messages"\]/, "a chat's table is missing");
    assert.match(lib, /\.on\("postgres_changes", \{ event: "INSERT", schema: "public", table \}/, "not postgres_changes");
    assert.match(lib, /invalidateQueries\(\{ queryKey: MY_CHATS_KEY \}\)/, "a message does not refresh the counts");
    assert.doesNotMatch(lib, /\.on\("broadcast"/, "broadcast ignores RLS");
    assert.match(read("app/(tabs)/my-events.tsx"), /row\.unread > 99 \? "99\+" : String\(row\.unread\)/, "a chat row lost its count");
  });
});

// F11 (Build 23 walk): "pin'd" in lower case in all copy, except the legal operator line, and
// no em dashes. Read from the source, outside comments, across the shared copy, the app's
// screens and the Worker's public pages and emails. The AI prompts (instructions to a model)
// and the admin (Alex's own pages) are not copy. It first proves its pattern finds the one
// line that must keep "Pin'd", so an empty result means clean, not blind.
describe("pin'd, and no em dashes (F11)", () => {
  const strip = (src: string) =>
    src.replace(/\/\*[\s\S]*?\*\//g, "").split("\n").filter((l) => !/^\s*(\/\/|\*|\{\/\*)/.test(l)).map((l) => l.replace(/\s\/\/ .*$/, "")).join("\n");
  const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : /\.tsx?$/.test(f) ? [p] : []; });
  const copy = [...walk("packages/shared/src"), ...walk("app/src"), ...walk("src/public"), ...walk("src/notify")].filter((p) => !/database\.types/.test(p));
  const BRAND = /Pin(['’]|&#39;)d/;
  it("S74 no 'Pin'd' outside the operator line, and no em dash, in any copy", () => {
    assert.match(readFileSync("src/public/policy.ts", "utf8"), /const OPERATOR = "Tenor Investments \(dba Pin&#39;d\)"/, "S74 cannot see the operator line");
    assert.ok(copy.length > 100, `S74 reads only ${copy.length} files`);
    const bad: string[] = [];
    for (const p of copy) {
      strip(readFileSync(p, "utf8")).split("\n").forEach((l) => {
        if ((BRAND.test(l) && !/dba Pin/.test(l)) || /—|&mdash;/.test(l)) bad.push(`${p}: ${l.trim().slice(0, 100)}`);
      });
    }
    assert.deepEqual(bad, []);
  });
  it("S75 the F11 lines, word for word", () => {
    const shared = ["copy.ts", "after.ts", "optin.ts"].map((f) => readFileSync(`packages/shared/src/${f}`, "utf8")).join("\n");
    assert.match(shared, /"You either both see each other, or neither does\."/);
    assert.match(shared, /Say you'd like to meet up, and see who else does\./);
    assert.match(shared, /setting: "Women-only rooms",/);
    assert.match(shared, /"Once three people have joined, your room can get started\. Until then, you can join the general room for any event\."/);
    assert.match(shared, /finish: "I'm in, show me who's going",/);
    assert.match(read("app/(tabs)/me.tsx"), />Only your connections can see this\.</);
    // The preview said squadmates saw it until 18 Dec 2026, which M3.7 had ended.
    assert.match(read("app/(tabs)/me.tsx"), /Your handle is not on this list\. Only your connections can see it\./);
    const settings = read("app/settings.tsx");
    assert.ok(settings.length > 1000, "S75 cannot read Settings");
    assert.doesNotMatch(settings + read("app/(tabs)/me.tsx"), /Never the open list|no other way to be/);
  });
});

// F5 (Build 23 walk): back from an event to the list you came from, as you left it (an arrow,
// and on iOS the edge swipe), and a back arrow on every step of profile setup.
describe("The way back (F5)", () => {
  it("S76 A9 offers back on every shape of the page; every setup step has an arrow; the swipe keeps the motion rules", () => {
    const a9 = read("app/(tabs)/crowd/[slug].tsx");
    const shapes = a9.match(/<AppScreen\b[^>]*>/g) ?? [];
    assert.ok(shapes.length >= 3, `S76 sees ${shapes.length} AppScreens in A9`);
    for (const tag of shapes) assert.match(tag, /onBack=\{goBack\}/, `an A9 shape with no way back: ${tag}`);
    assert.match(a9, /if \(router\.canGoBack\(\)\) router\.back\(\);\s*else router\.navigate\(homeList\(\)/, "A9's back is not the tab history, with the list when opened cold");
    for (const f of ["app/(onboarding)/sign-in.tsx", "app/(onboarding)/you.tsx", "app/(onboarding)/where.tsx", "app/opt-in/[slug].tsx"]) {
      const tags = read(f).match(/<AppScreen\b[^>]*>/g) ?? [];
      assert.ok(tags.length > 0, `S76 cannot read ${f}`);
      for (const tag of tags) assert.match(tag, /onBack=/, `${f}: a step with no back arrow: ${tag}`);
    }
    assert.match(read("app/(onboarding)/you.tsx"), /router\.push\("\/where"\)/, "A2 replaces itself, so back from A3 cannot return to the filled form");
    const screen = read("components/AppScreen.tsx");
    assert.match(screen, /const swipe = onBack && inTabs && Platform\.OS === "ios";/, "the edge swipe is not limited to tab screens on iOS");
    assert.match(read("components/BackArrow.tsx"), /<Tap accessibilityRole="button" accessibilityLabel="Back"/, "the arrow is not a Tap named Back");
    const motion = read("components/Motion.tsx");
    const swipe = motion.slice(motion.indexOf("export function EdgeSwipeBack"));
    assert.ok(swipe.length > 200, "S76 cannot find EdgeSwipeBack");
    assert.match(swipe, /if \(!reduce\) x\.setValue/, "the page follows the finger under Reduce Motion");
    assert.match(swipe, /if \(reduce\) return done\(\);/, "under Reduce Motion the swipe animates");
    const ms = Number((read("lib/motion.ts").match(/export const SWIPE_BACK_MS = (\d+)/) ?? [])[1]);
    assert.ok(ms > 0 && ms <= 250, `the swipe takes ${ms} ms`);
  });
});
