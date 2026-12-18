// Screenshots of app screens as an anonymous tester pinned at the test crowd, for UI pass
// 1's browser checks against its mockups (docs/design/ui-pass-1). Not a pass/fail check:
// it walks a real session, saves PNGs to the directory given, prints each page's text,
// and removes everything it made.
//
//   node --env-file=.dev.vars scripts/ui-shots.mjs <out-dir> [open|bare|now]
//
// Without an option the pin is not open to meeting (A9's 023); "open" opts in as far as
// an anonymous person can; "bare" pins nothing and shoots the empty tabs (049, 050).
//
// "now" (the design reset, Dec 2026) shoots every main screen as deployed, each as
// <screenID>-<what>.png (one 393 x 852 screen) and <screenID>-<what>-full.png (all of it):
// W2, A26 (web and app), A5, A8, A9 in each pin state, A15, the person sheet and A22, A19,
// A20, A21, A23, and A19 and A20 empty. Signed in as a stand-in at the test crowd, with three
// more stand-ins for the squads, the 1-on-1s, the chats and the connection, and a second
// testers-only event. Seed and harness people only: nobody is notified, and it is all removed
// at the end. The public pages are only opened, never submitted.
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { seal } from "../src/public/sealed.ts";
import { needChrome, needEnv, sessionSecretMatches, testCrowd } from "./fixture.mjs";

needEnv("SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY", "SUPABASE_PUBLISHABLE_KEY", "SESSION_SECRET");
const SITE = process.env.PIND_SITE || "https://pind.social";
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
needChrome(CHROME);
await sessionSecretMatches(SITE);
const out = process.argv[2];
if (!out) throw new Error("usage: ui-shots.mjs <out-dir>");
mkdirSync(out, { recursive: true });
const base = process.env.SUPABASE_URL.replace(/\/rest\/v1\/?$/, "").replace(/\/$/, "");
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
const pub = process.env.SUPABASE_PUBLISHABLE_KEY;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rest = (path, init = {}) => fetch(`${base}${path}`, { ...init, headers: { apikey: service, authorization: `Bearer ${service}`, "content-type": "application/json", ...(init.headers ?? {}) } });

const crowd = await testCrowd({ pinnable: true });
if (process.argv[3] === "now") {
  await shootNow();
  process.exit(process.exitCode ?? 0);
}
const signup = await (await fetch(`${base}/auth/v1/signup`, { method: "POST", headers: { apikey: pub, "content-type": "application/json" }, body: JSON.stringify({ data: {} }) })).json();
const userId = signup.user.id;
await rest(`/auth/v1/admin/users/${userId}`, { method: "PUT", body: JSON.stringify({ app_metadata: { pind_harness: true } }) });
await rest("/rest/v1/rpc/admin_add_anonymous_tester", { method: "POST", body: JSON.stringify({ p_user: userId, p_actor: "ui-shots" }) });
const cookie = await seal(process.env.SESSION_SECRET, { userId, refreshToken: signup.refresh_token, issuedAt: Date.now() });

const port = 9500 + Math.floor(Math.random() * 90);
const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "pind-shots-"))}`, "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
let ws;
const BARE_DONE = Symbol("bare walk finished");
try {
  for (let i = 0; i < 60 && !ws; i++) { await sleep(250); try { const p = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} }
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let n = 0; const wait = new Map();
  ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && wait.has(m.id)) (wait.get(m.id)(m), wait.delete(m.id)); });
  const send = (method, params = {}) => new Promise((r) => { const i = ++n; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const evaluate = async (expr) => (await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
  const body = () => evaluate("document.body.innerText").then(String);
  const until = async (text, ms = 20000) => { for (let t = 0; t < ms; t += 500) { if ((await body()).includes(text)) return true; await sleep(500); } return false; };
  const click = (text) => evaluate(`(() => { const els=[...document.querySelectorAll('[role=checkbox],[role=button],[role=radio],button,div,a')].filter(e=>e.innerText&&e.innerText.trim()===${JSON.stringify(text)}); const e=els[els.length-1]; if(!e) return false; e.click(); return true; })()`);
  const snap = async (name) => {
    await sleep(1200);
    const h = await evaluate("document.documentElement.scrollHeight");
    await send("Emulation.setDeviceMetricsOverride", { width: 393, height: Math.min(Math.max(h, 852), 4000), deviceScaleFactor: 2, mobile: true });
    await sleep(500);
    writeFileSync(join(out, `${name}.png`), Buffer.from((await send("Page.captureScreenshot", { format: "png" })).result.data, "base64"));
    console.log(`== ${name}\n${(await body()).slice(0, 900)}\n`);
    await send("Emulation.setDeviceMetricsOverride", { width: 393, height: 852, deviceScaleFactor: 2, mobile: true });
  };
  await send("Page.enable");
  await send("Network.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 393, height: 852, deviceScaleFactor: 2, mobile: true });
  await send("Network.setCookie", { name: "pind_pin", value: cookie, domain: new URL(SITE).hostname, path: "/", secure: true, httpOnly: true, sameSite: "Lax" });

  if (process.argv[3] === "bare") {
    await send("Page.navigate", { url: `${SITE}/crowd/${crowd.slug}` });
    await until("Test crowd");
    for (const [name, path, text] of [["a19-empty", "/my-events", "My Events"], ["a20-empty", "/connections", "Connections"]]) {
      await send("Page.navigate", { url: `${SITE}${path}` });
      await until(text);
      await snap(name);
    }
    throw BARE_DONE;
  }
  // The app's own A26, as a stranger would fill it: a name, the 19+ tick, the button.
  await send("Page.navigate", { url: `${SITE}/pin/${crowd.slug}` });
  await until("I'm 19 or older");
  await evaluate(`(() => { const i=document.querySelector('input'); i.focus(); })()`);
  await send("Input.insertText", { text: "Shots" });
  if (process.argv[3] === "open") await click("I'd like to meet up with others going");
  await click("I'm 19 or older");
  await sleep(300);
  await evaluate(`(() => { const b=[...document.querySelectorAll('[role=button]')].filter(e=>/^Pin in/.test(e.innerText.trim())).pop(); b && b.click(); })()`);
  for (let t = 0; t < 40 && !String(await evaluate("location.pathname")).startsWith("/crowd/"); t++) {
    await sleep(500);
    // "You're in" and its next step, where A26 stops before the crowd page.
    const b = await body();
    if (b.includes("See who's going") || b.includes("See who’s going")) await click("See who’s going") || await click("See who's going");
  }
  if (!String(await evaluate("location.pathname")).startsWith("/crowd/")) await send("Page.navigate", { url: `${SITE}/crowd/${crowd.slug}` });
  await until("Test crowd");
  await snap("a9");
  await send("Page.navigate", { url: `${SITE}/crowds` });
  await until("Find your crowd");
  await snap("a5");
} catch (err) {
  if (err !== BARE_DONE) throw err;
} finally {
  ws?.close();
  chrome.kill();
  const [person] = await (await rest(`/rest/v1/people?auth_user_id=eq.${userId}&select=id`)).json();
  if (person?.id) await rest(`/rest/v1/pins?person_id=eq.${person.id}`, { method: "DELETE" });
  await rest("/rest/v1/rpc/admin_clear_anonymous_tester", { method: "POST", body: JSON.stringify({ p_user: userId }) });
  await rest(`/rest/v1/people?auth_user_id=eq.${userId}`, { method: "DELETE" });
  await rest(`/auth/v1/admin/users/${userId}`, { method: "DELETE" });
}
process.exit(0);

// ---------------------------------------------------------------------------
// "now": every main screen as deployed
// ---------------------------------------------------------------------------
async function shootNow() {
  const { Resvg } = await import("@cf-wasm/resvg/node");
  const { portraitSvg } = await import("../src/admin/testcrowd.ts");
  const { squadTimes } = await import("../packages/shared/src/squad.ts");
  const ref = new URL(base).hostname.split(".")[0];
  const started = new Date().toISOString();
  const must = async (res, what) => {
    if (!res.ok) throw new Error(`${what}: ${res.status} ${await res.text()}`);
    const t = await res.text();
    return t ? JSON.parse(t) : null;
  };
  const back = { prefer: "return=representation" };
  const add = async (table, row, what = table) => (await must(await rest(`/rest/v1/${table}`, { method: "POST", headers: back, body: JSON.stringify(row) }), what))?.[0];
  const people = {};
  const crews = [];
  const gatherings = [];
  let browser;
  let socket;

  // A signed-in stand-in with a whole profile and a drawn portrait (never a photograph).
  const person = async (name, gender, hood, tags, look) => {
    const email = `pind-shotsnow-${name.toLowerCase()}-${Date.now()}@example.com`;
    const password = randomUUID();
    const u = await must(await rest("/auth/v1/admin/users", { method: "POST", body: JSON.stringify({ email, password, email_confirm: true, app_metadata: { pind_harness: true } }) }), `user ${name}`);
    const photo = `${u.id}/portrait.png`;
    people[name] = { authId: u.id, photo };
    await must(await rest(`/storage/v1/object/photos/${photo}`, { method: "POST", headers: { "content-type": "image/png" }, body: Buffer.from(new Resvg(portraitSvg(look)).render().asPng()) }), `portrait ${name}`);
    const p = await add("people", { auth_user_id: u.id, first_name: name, photo_path: photo, photo_status: "approved", neighbourhood: hood }, `person ${name}`);
    people[name].personId = p.id;
    await add("people_private", { person_id: p.id, gender, birth_year: 1994 });
    await must(await rest("/rest/v1/age_attestations?on_conflict=person_id", { method: "POST", headers: { prefer: "resolution=ignore-duplicates" }, body: JSON.stringify({ person_id: p.id, source: "a26" }) }), "19+");
    await must(await rest("/rest/v1/person_tags", { method: "POST", body: JSON.stringify(tags.map((tag) => ({ person_id: p.id, tag }))) }), `tags ${name}`);
    await must(await rest("/rest/v1/rpc/admin_set_tester", { method: "POST", body: JSON.stringify({ p_auth_user: u.id, p_on: true, p_actor: "ui-shots", p_note: "ui-shots now" }) }), "tester");
    people[name].session = await must(await fetch(`${base}/auth/v1/token?grant_type=password`, { method: "POST", headers: { apikey: pub, "content-type": "application/json" }, body: JSON.stringify({ email, password }) }), "sign in");
  };
  // Everything a stand-in does goes through their own session, so every rule applies.
  const mine = (name) => ({ apikey: pub, authorization: `Bearer ${people[name].session.access_token}`, "content-type": "application/json" });
  const as = async (name, fn, args) => must(await fetch(`${base}/rest/v1/rpc/${fn}`, { method: "POST", headers: mine(name), body: JSON.stringify(args) }), `${name} ${fn}`);
  const says = async (name, table, row) => must(await fetch(`${base}/rest/v1/${table}`, { method: "POST", headers: { ...mine(name), prefer: "return=minimal" }, body: JSON.stringify({ ...row, author_id: people[name].personId }) }), `${name} writes`);
  const pin = (name, gathering, open) => add("pins", { gathering_id: gathering, person_id: people[name].personId, party_total: 1, open_to_meeting: open }, `pin ${name}`);
  const ask = async (from, to, gathering) => {
    await as(from, "propose_solo", { p_gathering: gathering, p_to: people[to].personId, p_spot: null, p_meet_at: null, p_line: null });
    const [row] = await must(await rest(`/rest/v1/solo_proposals?gathering_id=eq.${gathering}&from_person=eq.${people[from].personId}&select=id`), "the request");
    return row.id;
  };

  try {
    await Promise.all([
      person("Ari", "man", "leslieville", ["chatty", "live-music", "comedy"], { bg: "#2f6f8f", skin: "#c68a64", hair: "#1a1a1a", style: 1 }),
      person("Nina", "woman", "the-annex", ["live-music", "chatty"], { bg: "#b0503f", skin: "#9c6a48", hair: "#120c0a", style: 2 }),
      person("Omar", "man", "junction", ["comedy", "live-music"], { bg: "#3f7f55", skin: "#e0a98a", hair: "#2b1d16", style: 0 }),
      person("Kit", "nonbinary", "parkdale", ["chatty", "comedy"], { bg: "#8f6f2f", skin: "#f1c7a8", hair: "#c98a3b", style: 1 }),
    ]);

    const port = 9600 + Math.floor(Math.random() * 90);
    browser = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "pind-shots-"))}`, "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
    for (let i = 0; i < 60 && !socket; i++) { await sleep(250); try { const p = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); if (p) socket = new WebSocket(p.webSocketDebuggerUrl); } catch {} }
    await new Promise((r) => socket.addEventListener("open", r, { once: true }));
    let n = 0; const wait = new Map();
    socket.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && wait.has(m.id)) (wait.get(m.id)(m), wait.delete(m.id)); });
    const send = (method, params = {}) => new Promise((r) => { const i = ++n; wait.set(i, r); socket.send(JSON.stringify({ id: i, method, params })); });
    const evaluate = async (expr) => (await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
    // A wait that never comes is a failure here: a picture of the wrong screen is worse than none.
    const until = async (text, ms = 20000) => {
      for (let t = 0; t < ms; t += 250) { if (String(await evaluate("document.body.innerText")).includes(text)) return; await sleep(250); }
      throw new Error(`never saw "${text}" on ${await evaluate("location.pathname")}:\n${String(await evaluate("document.body.innerText")).slice(0, 600)}`);
    };
    const go = async (path, text) => { await send("Page.navigate", { url: `${SITE}${path}` }); await sleep(400); await until(text); };
    const press = async (starts) => {
      if (!(await evaluate(`(() => { const b=[...document.querySelectorAll('[role=button],button')].filter(e=>e.getBoundingClientRect().height>0).find(e=>(e.innerText||"").trim().startsWith(${JSON.stringify(starts)})); if(!b) return false; b.click(); return true; })()`))) throw new Error(`no button "${starts}"`);
    };
    const size = (height) => send("Emulation.setDeviceMetricsOverride", { width: 393, height, deviceScaleFactor: 2, mobile: true });
    const shoot = async (name) => writeFileSync(join(out, `${name}.png`), Buffer.from((await send("Page.captureScreenshot", { format: "png" })).result.data, "base64"));
    // The app scrolls inside its own frame, so "all of it" is the window grown by what the
    // frame hides (an open sheet's own frame, when there is one), until nothing is hidden.
    const hidden = () => evaluate(`(() => { const root=document.querySelector('[aria-modal=true]')||document; const els=[document.documentElement,...root.querySelectorAll('div')]; return Math.max(0,...els.filter(e=>e===document.documentElement||/auto|scroll/.test(getComputedStyle(e).overflowY)).filter(e=>e.clientHeight>0).map(e=>e.scrollHeight-e.clientHeight)); })()`);
    const MOST = 8000; // 16,000 pixels at 2x, the tallest picture Chrome draws
    const snap = async (name, full = true) => {
      await sleep(1500);
      await shoot(name);
      let height = 852;
      if (full) {
        for (let i = 0; i < 4; i++) {
          const more = Number(await hidden());
          if (more <= 1 || height >= MOST) break;
          height = Math.min(height + more, MOST);
          await size(height);
          await sleep(700);
        }
        await shoot(`${name}-full`);
        const left = Number(await hidden());
        await size(852);
        await sleep(300);
        console.log(`ok   ${name} (${height} px${left > 1 ? `, ${left} px more not shown` : ""})`);
      } else console.log(`ok   ${name}`);
    };
    // A lower part of the same page, its heading near the top of the window.
    const at = async (text) => {
      if (!(await evaluate(`(() => { const e=[...document.querySelectorAll("div,span")].find(x=>x.childElementCount===0&&x.innerText&&x.innerText.trim()===${JSON.stringify(text)}); if(!e) return false; e.scrollIntoView({block:"start"}); let p=e.parentElement; while(p&&!/auto|scroll/.test(getComputedStyle(p).overflowY)) p=p.parentElement; if(p) p.scrollTop-=24; return true; })()`))) throw new Error(`nothing says "${text}"`);
    };
    await send("Page.enable");
    await size(852);

    // 1. The public pages, as a stranger: opened, never submitted.
    const soon = await must(await rest(`/rest/v1/gatherings?select=slug&status=eq.published&is_seed=eq.false&withdrawn_at=is.null&slug=not.is.null&blurb=not.is.null&starts_at=gt.${new Date(Date.now() + 86_400_000).toISOString()}&order=starts_at&limit=1`), "a public event");
    if (!soon[0]) throw new Error("no public event to open");
    await go(`/g/${soon[0].slug}`, "Pin in");
    await snap("W2-event-not-pinned-web");
    await go(`/g/${soon[0].slug}/pin`, "Your first name");
    await snap("A26-pin-in-web");

    // 2. Ari, signed in, with nothing pinned.
    await evaluate(`localStorage.setItem(${JSON.stringify(`sb-${ref}-auth-token`)}, ${JSON.stringify(JSON.stringify(people.Ari.session))}); true`);
    await go("/crowds", "Community");
    await snap("A5-crowds-list");
    await go("/my-events", "You haven't pin'd in");
    await snap("A19-my-events-empty");
    await go("/connections", "No connections yet");
    await snap("A20-connections-empty");

    // 3. The others at the test crowd: two squads, and all three open to 1-on-1.
    const others = ["Nina", "Omar", "Kit"];
    for (const name of others) {
      await pin(name, crowd.id, true);
      await as(name, "set_event_one_on_one", { p_gathering: crowd.id, p_on: true, p_audience: "everyone" });
    }
    const [spot] = await must(await rest(`/rest/v1/meeting_spots?venue_id=eq.${crowd.venue_id}&active=eq.true&select=id&limit=1`), "a spot");
    const when = squadTimes(crowd.starts_at, crowd.ends_at ?? null);
    for (const [name, title, time] of [["Nina", "Front row early birds", when[4]], ["Kit", "First-timers, come say hi", when[8]]]) {
      const id = await as(name, "start_squad", { p_gathering: crowd.id, p_name: title, p_spot: spot?.id ?? null, p_meet_at: time, p_women_only: false });
      crews.push(id);
      // As the name check would pass it (the check skips harness people).
      await must(await rest(`/rest/v1/crews?id=eq.${id}`, { method: "PATCH", body: JSON.stringify({ name_status: "approved" }) }), "approve the name");
    }
    await as("Omar", "join_squad", { p_crew: crews[0] });

    await go(`/crowd/${crowd.slug}`, "Pin in");
    await snap("A8-event-not-pinned");
    await go(`/pin/${crowd.slug}`, "Who's coming?");
    await snap("A26-pin-in-app");

    // 4. Pinned, not open to meeting.
    const ari = await pin("Ari", crowd.id, false);
    await go(`/crowd/${crowd.slug}`, "Change or remove my pin");
    await snap("A9-event-pinned-not-open");

    // 5. Open to meeting, with 1-on-1 on and a conversation in the room.
    await must(await rest(`/rest/v1/pins?id=eq.${ari.id}`, { method: "PATCH", body: JSON.stringify({ open_to_meeting: true }) }), "open to meeting");
    await as("Ari", "set_event_one_on_one", { p_gathering: crowd.id, p_on: true, p_audience: "everyone" });
    const [member] = await must(await rest(`/rest/v1/room_members?person_id=eq.${people.Ari.personId}&gathering_id=eq.${crowd.id}&women_only=eq.false&select=room_id`), "Ari's room");
    await says("Nina", "room_messages", { room_id: member.room_id, body: "Anyone grabbing food before?" });
    await says("Omar", "room_messages", { room_id: member.room_id, body: "I'm in. Getting there around 5:30." });
    await go(`/crowd/${crowd.slug}`, "Open to 1-on-1 here");
    await snap("A9-event-open");
    await at("Squads");
    await snap("A15-squads-list");
    await at("Open to 1-on-1 here");
    await snap("A9-one-on-one-list", false);
    await press("Nina");
    await until("See their profile");
    await snap("A9-person-sheet");
    await go(`/person/${people.Nina.personId}`, "Nina");
    await snap("A22-person-page");
    await go(`/crowd/${crowd.slug}`, "+ Start a squad");
    await press("+ Start a squad");
    await until("Meeting point");
    await snap("A15-start-squad");

    // 6. Chats and connections: Ari in a squad, a 1-on-1 with Nina at a second event (so they
    // are connected), and Omar's request waiting.
    const second = await add("gatherings", { name: "Test crowd: the second night", starts_at: new Date(Date.parse(crowd.starts_at) + 4 * 86_400_000).toISOString(), venue_id: crowd.venue_id, published_at: new Date().toISOString(), source: "manual" }, "second event");
    gatherings.push(second.id);
    await must(await rest("/rest/v1/rpc/admin_mint_slug", { method: "POST", body: JSON.stringify({ p_gathering: second.id }) }), "slug");
    for (const name of ["Ari", "Nina"]) {
      await pin(name, second.id, true);
      await as(name, "set_event_one_on_one", { p_gathering: second.id, p_on: true, p_audience: "everyone" });
    }
    await as("Ari", "respond_to_solo", { p_proposal: await ask("Nina", "Ari", second.id), p_accept: true });
    const chat = await as("Ari", "connection_with", { p_other: people.Nina.personId });
    await says("Ari", "connection_messages", { connection_id: chat, body: "Hey Nina! First time at this one?" });
    await says("Nina", "connection_messages", { connection_id: chat, body: "Second! Happy to show you around." });
    await as("Ari", "join_squad", { p_crew: crews[0] });
    await says("Omar", "crew_messages", { crew_id: crews[0], kind: "user", body: "Saved us a spot by the steps." });
    await ask("Omar", "Ari", crowd.id);
    await go("/my-events", "Saved us a spot");
    await snap("A19-my-events");
    await go("/connections", "Omar wants to chat");
    await snap("A20-connections");
    await go(`/crowd/${crowd.slug}`, "Front row early birds");
    await at("Front row early birds");
    await snap("A15-my-squad", false);
    await go("/me", "Edit tags");
    await snap("A21-profile");
    await go("/settings", "Delete");
    await snap("A23-settings");
    console.log("PASS every screen shot");
  } catch (err) {
    console.log(`FAIL ${err.stack ?? err}`);
    process.exitCode = 1;
  } finally {
    socket?.close();
    browser?.kill();
    const gone = async (path, what) => { const r = await fetch(`${base}${path}`, { method: "DELETE", headers: { apikey: service, authorization: `Bearer ${service}` } }); if (!r.ok) { console.log(`FAIL cleaning up ${what}: ${r.status} ${await r.text()}`); process.exitCode = 1; } };
    // Only what this run made: its squads, its event, its people, and what they caused at the crowd.
    for (const id of gatherings) {
      await gone(`/rest/v1/solo_proposals?gathering_id=eq.${id}`, "requests");
      await gone(`/rest/v1/crews?gathering_id=eq.${id}`, "1-on-1s");
      await gone(`/rest/v1/gatherings?id=eq.${id}`, "the second event");
    }
    for (const id of crews) await gone(`/rest/v1/crews?id=eq.${id}`, "a squad");
    await gone(`/rest/v1/notifications?gathering_id=eq.${crowd.id}&created_at=gte.${started}`, "notifications at the crowd");
    // A person with their account, never the account alone (CLAUDE.md, M3.3b).
    for (const [name, p] of Object.entries(people)) {
      await rest("/rest/v1/rpc/admin_set_tester", { method: "POST", body: JSON.stringify({ p_auth_user: p.authId, p_on: false, p_actor: "ui-shots" }) });
      await gone(`/rest/v1/people?auth_user_id=eq.${p.authId}`, name);
      await gone(`/storage/v1/object/photos/${p.photo}`, `${name}'s portrait`);
      await gone(`/auth/v1/admin/users/${p.authId}`, `${name}'s account`);
    }
  }
}
