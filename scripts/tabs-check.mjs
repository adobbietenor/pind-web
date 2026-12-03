// F1 (tab bar, A19, A20, A21; #19): switch tabs fast for a minute, in real headless Chrome as
// an iPhone, signed in as a real person with an event, a 1-on-1 and a connection, and fail on a
// blank screen.
//
// **Blank is read from the pixels, not the page.** A scene left at opacity 0 still has all its
// words in the DOM, so innerText would call it fine; what Alex saw was black. After every switch
// the check waits for the switch to settle, takes a screenshot, and counts the pixels above the
// tab bar that are not the background. Every app screen draws the header (the mark and the
// wordmark) first, so a screen with anything on it is never all background.
//
// It also fails if any tab says it could not load (Connections did, right before the black
// screens): every tab shows its content, or a short retry message only when the network truly
// failed — and here it has not.
//
//   npm run check:tabs              (60 seconds of switching)
//   SECONDS=20 npm run check:tabs   (shorter, while working on it)
//
// Fixtures first (scripts/fixture.mjs). Both people are harness users, removed with their
// accounts at the end.
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { inflateSync } from "node:zlib";
import { needChrome, needEnv, testCrowd } from "./fixture.mjs";
needEnv("SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY", "SUPABASE_PUBLISHABLE_KEY");
const SITE = process.env.PIND_SITE || "https://pind.social";
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const SECONDS = Number(process.env.SECONDS || 60);
needChrome(CHROME);
const base = process.env.SUPABASE_URL.replace(/\/rest\/v1\/?$/, "").replace(/\/$/, "");
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
const pub = process.env.SUPABASE_PUBLISHABLE_KEY;
const S = { apikey: service, authorization: `Bearer ${service}` };
const ref = new URL(base).hostname.split(".")[0];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rest = (path, init = {}) => fetch(`${base}${path}`, { ...init, headers: { ...S, "content-type": "application/json", prefer: "return=representation", ...(init.headers ?? {}) } });
const must = async (res, what) => {
  if (!res.ok) throw new Error(`${what}: ${res.status} ${await res.text()}`);
  const t = await res.text();
  return t ? JSON.parse(t) : null;
};
const crowd = await testCrowd({ pinnable: false });
const people = {};
let gathering = null;
let chrome;
let ok = true;
const step = (name, pass) => { console.log(`${pass ? "ok  " : "FAIL"} ${name}`); if (!pass) { ok = false; throw new Error(`stopped at: ${name}`); } };

async function person(label) {
  const email = `pind-tabscheck-${label.toLowerCase()}-${Date.now()}@example.com`;
  const password = randomUUID();
  const u = await must(await rest("/auth/v1/admin/users", { method: "POST", body: JSON.stringify({ email, password, email_confirm: true, app_metadata: { pind_harness: true } }) }), `user ${label}`);
  const [p] = await must(await rest("/rest/v1/people", { method: "POST", body: JSON.stringify({ auth_user_id: u.id, first_name: label, photo_path: `${u.id}/face.png` }) }), `person ${label}`);
  await must(await rest("/rest/v1/people_private", { method: "POST", body: JSON.stringify({ person_id: p.id, gender: "woman", birth_year: 1994 }) }), "private");
  await must(await rest("/rest/v1/age_attestations?on_conflict=person_id", { method: "POST", headers: { prefer: "resolution=ignore-duplicates" }, body: JSON.stringify({ person_id: p.id, source: "a26" }) }), "19+");
  // A tester, as check:pair's people are: the test crowd's venue is a seed venue.
  await must(await rest("/rest/v1/rpc/admin_set_tester", { method: "POST", body: JSON.stringify({ p_auth_user: u.id, p_on: true, p_actor: "tabs-check", p_note: "tabs-check" }) }), "tester");
  const t = await must(await fetch(`${base}/auth/v1/token?grant_type=password`, { method: "POST", headers: { apikey: pub, "content-type": "application/json" }, body: JSON.stringify({ email, password }) }), "sign in");
  people[label] = { authId: u.id, personId: p.id, access: t.access_token, session: t };
}
const as = (label, fn, args) =>
  fetch(`${base}/rest/v1/rpc/${fn}`, { method: "POST", headers: { apikey: pub, authorization: `Bearer ${people[label].access}`, "content-type": "application/json" }, body: JSON.stringify(args) });

// A PNG from Chrome: 8-bit RGB or RGBA, not interlaced. Returns a function (x, y) -> [r, g, b].
function decodePng(buf) {
  let pos = 8, width = 0, height = 0, type = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const kind = buf.toString("ascii", pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (kind === "IHDR") { width = data.readUInt32BE(0); height = data.readUInt32BE(4); type = data[9]; if (data[8] !== 8 || data[12] !== 0) throw new Error("unexpected PNG format"); }
    else if (kind === "IDAT") idat.push(data);
    pos += 12 + len;
  }
  const bpp = type === 6 ? 4 : type === 2 ? 3 : 0;
  if (!bpp) throw new Error(`unexpected PNG colour type ${type}`);
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * bpp;
  const out = Buffer.alloc(height * stride);
  for (let y = 0; y < height; y++) {
    const f = raw[y * (stride + 1)];
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? out[y * stride + x - bpp] : 0;
      const b = y > 0 ? out[(y - 1) * stride + x] : 0;
      const c = x >= bpp && y > 0 ? out[(y - 1) * stride + x - bpp] : 0;
      let v = line[x];
      if (f === 1) v += a;
      else if (f === 2) v += b;
      else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      out[y * stride + x] = v & 255;
    }
  }
  return { width, height, px: (x, y) => [out[y * stride + x * bpp], out[y * stride + x * bpp + 1], out[y * stride + x * bpp + 2]] };
}

const TABS = ["Crowds", "My Events", "Connections", "Profile"];
const PATHS = { Crowds: "/crowds", "My Events": "/my-events", Connections: "/connections", Profile: "/me" };

try {
  // The world: an event three days out that both are pinned and open to meeting at, and a
  // 1-on-1 accepted between them — so My Events has chats and Connections has a person.
  [gathering] = await must(await rest("/rest/v1/gatherings", { method: "POST", body: JSON.stringify({ name: `Tabs check ${Date.now()}`, starts_at: new Date(Date.now() + 3 * 86_400_000).toISOString(), venue_id: crowd.venue_id, published_at: new Date().toISOString(), source: "manual" }) }), "gathering");
  await must(await rest("/rest/v1/rpc/admin_mint_slug", { method: "POST", body: JSON.stringify({ p_gathering: gathering.id }) }), "slug");
  await person("Tia");
  await person("Uma");
  for (const n of ["Tia", "Uma"]) {
    await must(await rest("/rest/v1/pins", { method: "POST", body: JSON.stringify({ gathering_id: gathering.id, person_id: people[n].personId, party_total: 1, open_to_meeting: true }) }), `pin ${n}`);
    await must(await as(n, "set_event_one_on_one", { p_gathering: gathering.id, p_on: true, p_audience: "everyone" }), `${n} 1-on-1 on`);
  }
  await must(await as("Uma", "propose_solo", { p_gathering: gathering.id, p_to: people.Tia.personId, p_spot: null, p_meet_at: null, p_line: null }), "Uma asks Tia");
  const [req] = await must(await rest(`/rest/v1/solo_proposals?gathering_id=eq.${gathering.id}&select=id`), "the request");
  await must(await as("Tia", "respond_to_solo", { p_proposal: req.id, p_accept: true }), "Tia says yes");
  const conns = await must(await as("Tia", "my_connections", {}), "Tia's connections");
  step("fixture: Tia has one connection, Uma", conns.length === 1 && conns[0].first_name === "Uma");

  const port = 9700 + Math.floor(Math.random() * 200);
  chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "pind-tabs-"))}`, "about:blank"], { stdio: "ignore" });
  let ws;
  for (let i = 0; i < 60 && !ws; i++) { await sleep(250); try { const p = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} }
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let n = 0; const wait = new Map();
  ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && wait.has(m.id)) (wait.get(m.id)(m), wait.delete(m.id)); });
  const send = (method, params = {}) => new Promise((r) => { const i = ++n; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const evaluate = async (expr) => (await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
  const path = () => evaluate("location.pathname").then(String);
  const W = 390, H = 844;
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: true });
  await send("Emulation.setUserAgentOverride", { userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1", platform: "iPhone" });
  await send("Page.navigate", { url: `${SITE}/privacy` });
  await sleep(1500);
  await evaluate(`(() => { localStorage.setItem(${JSON.stringify(`sb-${ref}-auth-token`)}, ${JSON.stringify(JSON.stringify(people.Tia.session))}); return true; })()`);
  await send("Page.navigate", { url: `${SITE}/my-events` });
  for (let t = 0; t < 40 && !String(await evaluate("document.body.innerText")).includes(gathering.name); t++) await sleep(500);
  step("signed in as Tia, My Events shows her event", String(await evaluate("document.body.innerText")).includes(gathering.name));

  // The tab bar's top edge: everything above it is the screen under test.
  const barTop = await evaluate(`(() => { const e=[...document.querySelectorAll('[role=tab],[role=button],a')].find(x=>x.innerText && x.innerText.trim()==="Connections" && x.getBoundingClientRect().height>0); return e ? Math.floor(e.getBoundingClientRect().top) : null; })()`);
  step("the tab bar is on screen", typeof barTop === "number" && barTop > H / 2);
  const tapTab = (label) => evaluate(`(() => { const e=[...document.querySelectorAll('[role=tab],[role=button],a')].filter(x=>x.innerText && x.innerText.trim()===${JSON.stringify(label)} && x.getBoundingClientRect().height>0).pop(); if(!e) return false; e.click(); return true; })()`);

  // The share of the screen above the bar that is not the background colour.
  const background = [0x0b, 0x0b, 0x0f];
  const inked = async () => {
    const shot = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: W, height: barTop - 2, scale: 1 } });
    const img = decodePng(Buffer.from(shot.result.data, "base64"));
    // The background is whatever the corner pixel is on the first frame; nothing is drawn there.
    let lit = 0, all = 0;
    for (let y = 0; y < img.height; y += 3) for (let x = 0; x < img.width; x += 3) {
      const [r, g, b] = img.px(x, y);
      all++;
      if (Math.abs(r - background[0]) + Math.abs(g - background[1]) + Math.abs(b - background[2]) > 24) lit++;
    }
    return lit / all;
  };
  const corner = decodePng(Buffer.from((await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: 4, height: 4, scale: 1 } })).result.data, "base64")).px(1, 1);
  background.splice(0, 3, ...corner);
  const firstInk = await inked();
  console.log(`     background rgb(${background.join(",")}), My Events inked ${(firstInk * 100).toFixed(1)}%`);
  step("the measure sees a drawn screen as drawn", firstInk > 0.01);

  // A minute of fast switching: a random tab every 60–400 ms, and after every eighth switch a
  // settle (the tap a person makes and then looks). Each settle must be drawn within 1.5 s, and
  // must not say it could not load.
  const blanks = [];
  const troubles = [];
  let switches = 0, settles = 0;
  const end = Date.now() + SECONDS * 1000;
  let last = "My Events";
  while (Date.now() < end) {
    const next = TABS.filter((t) => t !== last)[Math.floor(Math.random() * 3)];
    await tapTab(next);
    last = next;
    switches++;
    if (switches % 8 === 0) {
      settles++;
      let ink = 0;
      for (let t = 0; t < 6 && ink < 0.01; t++) { await sleep(250); ink = await inked(); }
      const where = await path();
      const words = String(await evaluate("document.body.innerText"));
      if (ink < 0.01) blanks.push(`${next} (${where}) inked ${(ink * 100).toFixed(2)}%`);
      if (/We could not|could not be reached/.test(words)) troubles.push(`${next} (${where}): ${words.match(/[^\n]*(We could not|could not be reached)[^\n]*/)?.[0]}`);
      if (where !== PATHS[next]) blanks.push(`${next}: the tap landed on ${where}`);
    } else {
      await sleep(60 + Math.random() * 340);
    }
  }
  console.log(`     ${switches} switches, ${settles} settles, ${blanks.length} blank, ${troubles.length} could-not-load`);
  for (const b of blanks.slice(0, 8)) console.log(`     blank: ${b}`);
  for (const t of troubles.slice(0, 8)) console.log(`     trouble: ${t}`);
  step(`no blank screen in ${SECONDS} s of fast switching`, blanks.length === 0);
  step("no tab said it could not load", troubles.length === 0);
  // And every tab, opened and left alone, shows its own content.
  for (const t of TABS) {
    await tapTab(t);
    await sleep(1500);
    step(`${t} settles drawn, on ${PATHS[t]}`, (await inked()) > 0.01 && (await path()) === PATHS[t]);
  }
  step("Connections lists Uma", (await tapTab("Connections")) && (await sleep(1500), String(await evaluate("document.body.innerText")).includes("Uma")));

  // F10: Uma writes in their chat while Tia is on another tab, and nothing reloads. The My Events
  // tab gets its dot from Realtime (postgres_changes), and her row says one unread.
  const tabLabel = () => evaluate(`[...document.querySelectorAll('[role=tab]')].map(e=>e.getAttribute('aria-label')||'').find(l=>l.startsWith('My Events'))||''`).then(String);
  step("F10: My Events has no dot before a message", !/unread/.test(await tabLabel()));
  const conn = await must(await as("Uma", "connection_with", { p_other: people.Tia.personId }), "the pair's chat");
  await must(await fetch(`${base}/rest/v1/connection_messages`, { method: "POST", headers: { apikey: pub, authorization: `Bearer ${people.Uma.access}`, "content-type": "application/json", prefer: "return=minimal" }, body: JSON.stringify({ connection_id: conn, author_id: people.Uma.personId, body: "see you at the gate" }) }), "Uma writes");
  let dot = "";
  for (let i = 0; i < 40 && !/unread/.test(dot); i++) { await sleep(500); dot = await tabLabel(); }
  // Under 20 s: the minute's poll alone could not explain it, so the live path did it.
  step(`F10: the My Events dot appears live ("${dot}")`, /1 unread message/.test(dot));
  await tapTab("My Events");
  await sleep(2000);
  const rows = String(await evaluate(`[...document.querySelectorAll('[aria-label]')].map(e=>e.getAttribute('aria-label')).filter(l=>l.startsWith('Uma, ')).join(' | ')`));
  if (!/1 unread message/.test(rows)) {
    console.log("     labels: " + String(await evaluate(`[...document.querySelectorAll("[aria-label]")].map(e=>e.getAttribute("aria-label")).join(" | ")`)).slice(0, 1500));
    console.log("     text: " + String(await evaluate("document.body.innerText")).slice(0, 800).split(String.fromCharCode(10)).join(" / "));
  }
  step(`F10: Uma's chat row counts one unread ("${rows}")`, /1 unread message/.test(rows));
  ws.close();
} catch (err) {
  console.log(String(err.message ?? err));
  ok = false;
} finally {
  chrome?.kill();
  if (gathering) {
    const crews = await (await rest(`/rest/v1/crews?gathering_id=eq.${gathering.id}&select=id`)).json().catch(() => []);
    for (const c of Array.isArray(crews) ? crews : []) await rest(`/rest/v1/notifications?crew_id=eq.${c.id}`, { method: "DELETE" });
    await rest(`/rest/v1/solo_proposals?gathering_id=eq.${gathering.id}`, { method: "DELETE" });
    await rest(`/rest/v1/crews?gathering_id=eq.${gathering.id}`, { method: "DELETE" });
    await rest(`/rest/v1/gatherings?id=eq.${gathering.id}`, { method: "DELETE" });
  }
  // A person with their account, never the account alone (CLAUDE.md, M3.3b).
  for (const p of Object.values(people)) {
    await rest(`/rest/v1/notifications?person_id=eq.${p.personId}`, { method: "DELETE" });
    await rest("/rest/v1/rpc/admin_set_tester", { method: "POST", body: JSON.stringify({ p_auth_user: p.authId, p_on: false, p_actor: "tabs-check" }) }).catch(() => undefined);
    await rest(`/rest/v1/people?auth_user_id=eq.${p.authId}`, { method: "DELETE" });
    await rest(`/auth/v1/admin/users/${p.authId}`, { method: "DELETE" });
  }
}
console.log(ok ? "PASS" : "FAIL");
process.exit(ok ? 0 : 1);
