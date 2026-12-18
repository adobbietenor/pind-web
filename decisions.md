# Pin'd — product decisions

These are binding product rules, not suggestions. They come from the design board
and the research assessment. If an implementation seems to require breaking one,
stop and ask — do not work around it.

Last updated: 18 September 2026 (the revised build plan, `docs/build-plan.md`, merged).

---

## Part 1 — Hard rules (never violated, in any surface)

| # | Rule | Why |
|---|------|-----|
| H1 | **Never a map of people.** A map appears only on a crowd page, showing the venue and its curated meeting spots. | The entire graveyard of "see who's around" products died on this. |
| H2 | **No swipes, likes, matches, hearts, follows, or cold DMs.** **Added (Alex, 28 Sept 2026):** a room is a group of people who all opted in at the same gathering and see each other reciprocally. It is not a DM: nobody chose who is in it, and everyone in it can already see everyone else. | Positioning: this is not a dating app. A swipe UI loses that argument in ten seconds. |
| H3 | **Reciprocal reveal only.** You see a person's name and photo only once you have pinned in AND opted in to meeting at the same gathering — or you share a crew or a connection with them. | Nobody can browse who will be where without committing to be there too. |
| H4 | **No location permission, ever.** The app never requests device location. The only coordinates in the system belong to venues and curated meeting spots. | Removes the stalking class of risk entirely; also removes a permission prompt that reframes the product. |
| H5 | **Crews are 3–8 people, meeting at a curated public spot.** No 1:1 meet-ups. No free-text addresses, ever. **Amended (Alex, 28 Sept 2026):** a group meet-up is **3 or more people**, at a curated public spot or at the gathering itself; a room holds up to 30; no private addresses, ever. Solo stays the one-on-one exception. | Safety with no host present. Every meeting happens somewhere public with staff and crowds. |
| H6 | **Honest counts, always — including zero.** Never inflate, never hide a small number, never fabricate a user or a pin. | IRL raised $200M on fake users and its founder was charged with fraud. |
| H7 | **Women-only crews available on every gathering.** Open to `gender = woman` plus nonbinary people who set `include_in_women_only`; invisible to everyone else. | The least-safe user is also the most likely customer. |
| H8 | **19+ only** (Ontario drinking age). Under-19 date of birth is a hard stop at sign-up, no soft fail. | Legal and safety. |
| H9 | **Block and report are two taps from any person, crew or message.** From a message, "report" means **report its author** (16 Oct 2026, "Reports are on people, not messages"): there are no message reports. Blocking is mutual invisibility and never notifies the other party. Report severity is derived from the reason, never asked: "uncomfortable" and "under 19" auto-hide the target immediately; "not who they said" and "spam" auto-hide at two reports. | Apple Guideline 1.2 and Google UGC policy require it; users look for it first. |
| H10 | **The company is never present at a gathering.** No hosting, no staffing, no attending as operators. | Team constraint. The product's job finishes before the event starts. |
| H11 | **Visibility is decided in the database, never by filtering in application code.** | One place to review, one place to get right. |

**Decided: one-on-one (Alex, after Phase 1 M1.3):** meeting one other person — "solo",
the "Solo crew" — is a decided, first-class path in the product, beside groups. It is
governed by the guardrails in Part 5, "Future and beta features", which is how H2 (no cold
DMs) and H5 (which names solo as its one-on-one case) hold for it. Every other rule stands.
*(Wording revised 10 Oct 2026, Alex: it read "a deliberate, narrow exception to H2 and
H5". One-on-one is not a deviation from the product; it is part of it.)*
Implemented (Alex, revised build plan) as `crews.kind = 'solo'` with exactly two seats;
H5's 3–8 governs `kind = 'crew'` (since 28 Sept: 3 or more, a group growing to 8 by invite); any report on a person hides them from solo
immediately (`people.hidden_from_solo`).

---

## Part 2 — The eleven UX calls

Each shows the call as designed and the alternative, if it is ever revisited.

### Q1 — How +1 friends exist
**Call:** A pin carries `party_total` (1–10; UI: alone / +1 / +2 / a group) and
everyone in it counts instantly toward "N pinned" (displayed as "Dev +1"). A +1 has
consented to nothing: they never count toward "open to meeting" or the threshold of
5, and never appear in the reciprocal list. **The +1 claim page is dropped** (Alex,
revised build plan): a +1 who wants to be visible pins in themselves through the share
link. `party_total` keeps counting bodies. Crews show "+1 friend" for a seat taken by
an unnamed +1, and a +1 occupies a seat: a member with a +1 takes 2 of the 8. **Seats retired 28 Sept** — a small group is sized by its invited members.
**Alternative:** force every attendee to pin individually. Cleaner data, but it taxes
the organiser and undercounts real groups.

### Q2 — Photo policy, web vs app
**Call, as it stands** (Alex, M3.1): a photo is **required to opt in to meeting** (A27
on the link path, A2 on the store path), **never to pin** — a pin buys a count, which
needs no photo; opting in buys visibility, which does. **The photo need not be a
face:** the check approves anything that is not nudity, hate imagery or gore, and sends
only a possible minor to a human (Part 5, "The photo check holds almost nothing now").
The screen encourages one — "A photo of you makes it easier to find each other" — and
does not demand it. There is no Instagram alternative: a handle is an optional profile
extra, never a substitute for the photo (Part 5, "Instagram handle"). The check is
automated (Part 5, "Automated photo moderation").

**Superseded wording** (Alex, revised build plan; replaced Test 0's "photo **or**
Instagram handle"), kept so the history is readable: *"the face photo is required to
opt in to meeting … opting in buys visibility, which does [need a face]. Crews look for
faces at a patio table."* **Superseded in M3.1** because it describes the old photo
rule: once a cartoon, a pet or a landscape is approved, "a face at a patio table" is a
promise the product does not keep, and a binding call that says otherwise is a stale
rule waiting to be walked against (as the M3.1 acceptance line nearly was). What
survives unchanged: required to opt in, never to pin, no Instagram substitute.
**Alternative:** require photos everywhere from day one. Safer-feeling list, worse funnel.

### Q3 — Gender mix at tiny counts
**Call:** pin and opt-in counts are always shown honestly; the **gender mix appears
only at 5+ opted in** (A6, A9). Below that it can identify the single woman who opted in.
The mix shows **Women** and **Men**, plus **Other** only when above zero. Other is every
answer that is not woman or man (nonbinary, prefer not to say). The three always add up
to the open-to-meeting count, so the mix never implies a hidden remainder. The small
inference risk that remains is accepted; the pinned list is never ordered by join time.
(Revised by Alex in Phase 1 M1.1; previously woman · man only.)
**Alternative:** always show the mix, rule-literal. Simpler to explain, small safety cost.

### Q4 — Who approves crew joins
**Call:** **any member can approve** (A12). Crews have no owner. Declines are silent —
the requester sees a "crew filled up" framing, never a rejection event. **Retired 28 Sept:** there are no join requests — a group is by invite, and a declined invite sends nothing.
**Alternative:** creator-only approval. More accountability, but creates a boss of what
should be a table of strangers.

### Q5 — The ninth person
**Call:** when a crew is 8/8, offer a **prefilled sibling crew** at the same spot, 15
minutes later (A15). Never a waitlist.
**Alternative:** waitlist with auto-promote. Handles dropouts, leaves the 9th person
planless until it is too late to matter.
**Retired 28 Sept:** no sibling crews — a group grows by invite to 8, and the room holds everyone else.

### Q6 — Keep-in-touch mechanics
**Call:** ticks are **invisible until mutual** (A16), gated behind a mutual "we met",
and **expire 72 hours after the event**. *(Superseded 29 Sept 2026: ticks stay open **7 days** after the effective end, and one can be taken back until it is matched — Part 5, "The night and after".)* No pending state, no rejection receipt.
**Superseded (Alex, 30 Oct 2026, UI pass 1):** keep in touch is a one-sided request and an accept, like 1-on-1; "Not now" is silent to the sender; the 7-day window stays. See "UI pass 1: the screen review and what it decided".
**Alternative:** show one-way interest. Higher connection rates, reinvents the like button.

### Q7 — "I'm here" without location
**Call:** manual tap plus a **required one-line description** ("green Matthews jersey") (A13).
Unlocks 3 hours before the gathering.
**Alternative:** geofenced check-in. **Rejected outright** — violates H4.

### Q8 — Threshold message channel
**Call** (Alex, revised build plan; replaces Test 0's "email or phone, either works"):
a **permanent identity** — email one-time code, Apple or Google — is required at opt-in
(A27 / A1). Push reaches people with the app; **email is the channel for people without
a device token**; **SMS is never used**. Nothing asks for a phone number.
**Alternative:** require phone. One channel to build, higher form abandonment.

### Q9 — WhatsApp group shape (Test 0 only) — **retired**
*Retired (Alex, revised build plan): the WhatsApp Test 0 is dropped and there are no
WhatsApp groups. Kept for history; do not build. Women-only crews (H7) replace the
women-only group; the "never a number" reasoning still applies to any women-only
signal.*
**Call:** **one group per gathering**, created at threshold, link visible only from the
pinned crowd page (T6). A separate **women-only group opens at 3+ eligible people
opted in** — `gender = woman` plus nonbinary people with `include_in_women_only`. The
same set decides the trigger and who can join (H7); otherwise the product either opens
a group three eligible people can't fill, or fails to open one for three who qualify.
The offer is shown to eligible people **without a number** — next to the public mix, a
total would reveal how many nonbinary people opted in (Phase 1 M1.1).
**Alternative:** a group per crew. Better dress rehearsal for the app, worse critical mass.

### Q10 — Ordering the crowds list
**Call:** **by date, always** (W1, A7). The calendar is the algorithm. Small counts are
shown with the threshold as explanation ("3 pinned · crews open at 5").
**Alternative:** sort by pin count. Better first impression, buries new gatherings at zero forever.

### Q11 — What happens to closed threads
**Call:** the crew thread closes 24h after the gathering, is **read-only for 30 days,
then deleted** (A17).
**Alternative:** hard delete at close. Stronger privacy story, punishes whoever did not
screenshot the plan.
**Amended (Alex, 16 Nov 2026, build 23):** Q11 governs event chats — rooms and squads. A
1-on-1's chat is the connected pair's one chat (`connection_messages`): it lasts as long as
the two are connected, and ends with the connection (either removes it, calls off the
1-on-1, blocks or reports the other). See Part 5, "Build 23: the 1-on-1 rebuild".

---

## Part 3 — Data retention

"After the gathering" always means after its **effective end**: `ends_at`, or
`starts_at + 180 minutes` when `ends_at` is null.

| Object | Retention |
|--------|-----------|
| Pins | Deleted 30 days after the gathering; aggregate counts kept |
| Crew threads | Read-only 24h after the gathering; deleted at +30 days (Q11) |
| Keep-in-touch requests | Open 7 days after the effective end, then they lapse unanswered (UI pass 1, replacing Q6's ticks: "Keep-in-touch ticks · expire 72h… superseded 29 Sept: 7 days"). Old ticks stay where they are, read only by the badge |
| Gender | Kept on the person; never shown per-person, only in the aggregate chip and women-only eligibility |
| Reports and moderation decisions | Kept 12 months |
| Reported message content | **None kept since 16 Oct 2026** — a report is on the person and records where and when, never the words. Snapshots taken before then stay with their reports, read-only, until a later migration drops the column |
| Profiles, connections, gatherings-attended counts | Persist |
| Date of birth | Year kept after the 19+ check; full date discarded |
| Device location | Never collected (H4) |
| Solo proposals | Expire at the gathering's effective end (since 16 Nov 2026; was `starts_at`); deleted with the pin (Alex, revised build plan) |
| Solo plans | The plan row follows crew retention; its chat is the pair's connection chat since 16 Nov 2026, not Q11's |
| Connection chats (`connection_messages`) | Kept while the two are connected; deleted with the connection — removed by either, a call-off, a block or a report — or with either account (16 Nov 2026) |
| Anonymous people (pinned, never opted in) | Deleted with their last pin, 30 days after the gathering |
| `gathering_stats` snapshots | Persist (aggregates only; what survives pin deletion for §7 of the spec) |
| Instagram handle | Kept on the profile until the person removes it or deletes their account |

## Part 4 — Data deliberately not collected

Device location, contacts, phone numbers (until OTP is ever needed), surnames beyond
an initial, ticket or seat data, message content for any purpose beyond delivery and
moderation, advertising identifiers, third-party ad or attribution SDKs, employer,
school, sexual orientation. Tags are optional on the link path and nudged later
(Alex, revised build plan); "exactly 3" defines a complete profile. *(Since M3.1: three to ten tags, three of them on the list — `tagsCanContinue` in packages/shared; spec A3.)*

Collected only if the person chooses to add it: an **Instagram handle** — optional,
never required, never a substitute for the photo, and visible only to crewmates,
a solo-plan partner and connections (Part 5, "Instagram handle").

Collected with a stated purpose: **self-declared gender** (woman / man / nonbinary /
undisclosed), a protected attribute. Its purpose — women-only crews, solo's "women
only" limiter, and the aggregate mix chip — is stated in the privacy policy. It is never exposed on a
profile.

## Part 5 — Implementation decisions

- **Identity** (was "Test 0 identity"; revised by Alex in the revised build plan).
  **Anonymous at pin, permanent at opt-in, same user id.** Quick pin (A26) creates a
  Supabase anonymous user, so every session has a real JWT and RLS applies identically
  on web and in the app (H11). Opting in (A27) links the same user to an email
  (one-time code), Apple or Google identity; the pin, party size and opt-in survive.
  No magic links, no session cookie. The **photo** is asked at opt-in, not at pin
  (Q2). The Worker uses `service_role` only for admin, cron, the imports, AI jobs and
  sending messages — never to read people on behalf of a visitor.
  `people.auth_user_id` stays nullable.
- **Admin** sits behind Cloudflare Access. There is no admin table.
- **"Suggest a gathering"** is a mailto link. Nothing is stored. **Superseded (Alex, M3.1)** by
  "Add an event — filed, not built", below, which is milestone **M4.6** (6 Oct 2026). The mailto
  stays as the interim — W1's footer still carries it — until M4.6 replaces it.
- **Crew state** is stored as a column; time-driven transitions (live, done,
  auto-dissolve) are applied by pg_cron. `dissolved` is a fifth, terminal state; the
  row is never deleted.
- **Crew seats:** a member occupies 1 or 2 seats (at most one +1). `pins.party_total`
  stays 1–10 and is independent. **Retired 28 Sept** (the room design).
- **Dissolve notification** is folded into A18 notification 3 ("Crew status — formed /
  spot set / dissolved"). Still five — **six since 28 Sept** (room activity). A18's rule is five moments, all about a plan — a
  ban on engagement bait, not a count to defend; a dissolve is a plan-state change. *(Superseded 6 Oct 2026: seven notifications, and the rule is the ban on bait, not the count — "A18: the rule is the ban, not the count".)*
- **Contact details** (email; phone is not collected — Q8, Part 4) live in their own
  table, never on the person row.
- **Product domain: pind.social** (Alex, Phase 1 M1.1). Crowd pages, share links and
  emails use it. PindScene.com redirects to it once it is live. The domain is bought
  but not yet set up in Cloudflare or the Worker. The switch happens in **M2.1**
  (Alex, revised build plan), with the admin moving to `pind.social/admin` and
  Resend's domain records added.
- **Gathering sourcing** (Alex, Phase 1 M1.2). Gatherings are not typed in by hand.
  They arrive as **drafts** from three sources: a nightly Ticketmaster Discovery API
  import (M1.3); a weekly AI discovery run — Claude with web search — for free and
  community events such as festivals, markets, run clubs and club nights (the
  Community & free run, **M4.4**); and manual entry, as a fallback only. AI vets and
  scores every draft with a one-line reason. The auto-publisher publishes them (M2.2,
  "Auto-publishing, adaptive" below); Alex can still publish by hand. **Publishing
  selectively is deliberate: pins must concentrate so crowds reach 5.** *(Reversed in M2.2: the target is 50 a week — build plan §8 M2.2 and the M2.2 entries below.)* A draft is
  published, dismissed or merged into a duplicate found by another source; an
  importer never changes a published gathering (it only flags it — M1.3, "Importer
  and status changes" below), and a dismissed or merged event is never re-created by
  a later import.
- **Ticketmaster import area** (Alex, Phase 1 M1.3). The nightly import searches
  **30 km** around the city centre (Toronto: Union Station), **8 weeks** ahead. The
  centre point, the search radius and a "core" radius are stored on the `cities` row,
  never in code, so another city is data, not a rebuild. Suburban events are kept but
  ranked a little lower: each venue's distance from the centre is **calculated** (not
  judged by AI), shown in the draft queue, and applied as a modest adjustment to the
  AI score — none inside the core radius, a gentle reduction beyond it — so a strong
  suburban crowd can still outrank a weak downtown one.
- **Ticketmaster data is kept only as long as it is needed** (Alex, Phase 1 M1.3;
  Ticketmaster's terms allow storing event content only "for reasonable periods").
  We keep event facts only — never Ticketmaster's images or descriptions. **30 days
  after a gathering's effective end**, everything that is Ticketmaster's (raw
  response, their IDs, their URLs) is deleted. Our own minimal gathering record
  (name, date, venue, counts) is kept for the beta's metrics.
- **Distance adjustment** (Alex, Phase 1 M1.3). Final score = AI score − adjustment.
  The adjustment is 0 inside the core radius (Toronto: **12 km**), then **1 point per
  km** beyond it, **capped at 15**. All three numbers live on the `cities` row. It is
  computed when the queue is shown, never stored, so changing a number re-ranks at once.
- **Ticketmaster import filter** (Alex, Phase 1 M1.3). Before any AI sees a listing,
  rules drop: Ticketmaster test listings; listings already cancelled that we have never
  imported; Ticketmaster "Upsell" and "Sightseeing/Facility" listings; film and cinema
  screenings; add-on names (parking, "does not include a ticket", VIP, upgrade, season
  pass, package, gift card, voucher); timed-slot series (same name, venue and date at
  3+ start times); multi-day passes; listings with no start time yet. Duplicate listings
  (same venue, start time and name) become one draft with every Ticketmaster ID attached.
  **Off-sale is not a problem** — it usually means sold out — and never raises a flag.
- **AI vetting** (Alex, Phase 1 M1.3). **Claude Sonnet 5** scores each new draft
  0–100 with a one-line reason. Rubric: crowd size (0–30), audience 19–35 (0–25),
  people going alone or in small groups (0–20), time and place to meet before (0–15),
  shared identity (0–10). Hard caps: kids' and family shows, and audiences mostly under
  19, at most 10 (H8); seated theatre and classical at most 35; not an event, 0. Drafts
  below **70** after the distance adjustment are collapsed in the queue *(the score floor is 60 since M2.2 — read from the cities row, 6 Oct 2026)* (Alex, M1.3,
  after the first real run: at 40, 79% of the next 14 days' drafts showed; raised from
  40 to 70). "Venues needing spots" still lists venues with a draft at 40+. Only new
  drafts are scored; a failed score leaves the draft unscored and it is retried next
  run. **Hard AI spend cap: $3 per Toronto calendar day.**
- **AI spot suggestions** (Alex, Phase 1 M1.3). Sonnet 5 with web search proposes 3
  public, staffed spots (bars, patios, landmarks) a short walk from the entrance, each
  with an address, a one-line reason and the page it checked. Only for venues with fewer
  than 3 active spots, no pending suggestions, and an upcoming draft scoring 40+; at most
  **10 venues per night**. Alex approves each one (the curated-spot rule above).
  **Moved to its own milestone, M1.3b** (Alex, M1.3; scheduled as **M5.2** in the
  revised build plan): built but switched off
  (`AI_SPOT_SUGGESTIONS`, off by default) after calls proved slow, sometimes empty and
  prone to stalling inside the Worker (spec §6). Spots are added by hand until then.
- **Importer and status changes** (Alex, Phase 1 M1.3). On a **draft**, the importer
  may update a changed date or time, and quietly dismiss it when Ticketmaster marks it
  cancelled or postponed, or when it is missing from Ticketmaster two nights running.
  A draft the importer dismissed is **restored automatically** if Ticketmaster lists it
  again as active with a valid date. **A draft Alex dismissed never comes back.** The
  difference is recorded by the `moderation_log` actor (`importer:ticketmaster` vs
  Alex's email). On a **published** gathering the importer changes nothing: a date
  change, cancellation, postponement, reschedule or disappearance raises a **flag** in
  the admin, and Alex decides (apply the new date, withdraw, or ignore).
- **Withdrawn** (Alex, Phase 1 M1.3). A published gathering can be **withdrawn** by
  Alex, **even when it has pins**, with a reason: cancelled / postponed / takedown
  request / other. The reason is kept off the public row. Pins are kept, and Alex can
  undo it. In the database: a withdrawn gathering is readable **only by people pinned
  to it** (so their page shows a short neutral notice instead of a dead page) and drops
  out of every public list; it takes no new pins, spot votes or survey responses; its
  people list and WhatsApp links close. Flags for cancelled and postponed events lead
  here, but the importer never withdraws anything itself.
- **Nightly import runs on the Worker** (Alex, Phase 1 M1.3): a cron trigger at 08:00
  UTC (4am EDT / 3am EST), on Workers Paid, plus a "Run import now" admin button.
- **No revenue from Ticketmaster data** (Alex, Phase 1 M1.3). Ticketmaster's API
  terms forbid deriving revenue, directly or indirectly, from their data. Pin'd is
  free during the beta. **Any paid feature, ad or sponsorship later needs a review of
  these terms first.**
- **A privacy policy exists before public pages go live** (Alex, Phase 1 M1.3). It
  covers Ticketmaster data, the automated photo checks and gender. Ticketmaster's
  terms also require the policy (or a footer on every page) to say how we collect,
  use, store and disclose data.
- **Community gatherings are first-class** (Alex, after Phase 1 M1.3). Small community
  gatherings are a core part of Pin'd, not an afterthought: wellness and social events
  such as run clubs are growing (research assessment). A later sourcing milestone adds
  a separate **"Community & free"** tab in the admin, fed by Claude searching the web
  for publicly listed free and community gatherings — run clubs, markets, street
  festivals, socials, wellness events. It has **its own rubric**, which rewards events
  built around meeting people — social by design, solo-friendly, free or low-cost,
  recurring — rather than crowd size, and it is **ranked separately** from
  Ticketmaster. Manual add stays for word-of-mouth finds. **The first real crowds
  include at least one small community gathering.** Built in **M4.4** (Alex, revised
  build plan), with one auto-publishing slot a week reserved for it.
- **Meeting spots: needed when crews open, not to publish** (Alex, Phase 1 M1.3;
  replaces the M1.2 rule "a gathering cannot be published until its venue has 3
  approved spots"). A gathering can be published with **no** meeting spots; it still
  needs a venue. A venue can have **any number** of approved spots; each spot poll
  shows **up to 3** — the venue's first approved spots in order, each defaulting to
  start minus 60 minutes, editable — fewer if the venue has fewer. A spot approved
  later fills the polls of upcoming published gatherings at that venue, up to 3. If a
  published gathering's crews open (5 opted in) and its venue has **no** approved
  spots, the admin shows it as a flag. Spots are still curated (H5): Alex approves or
  edits each one before it exists, until the automated check below is built.
  Enforced in the database (`20260918214318_m1_3_spots_optional`).
- **Scale** (Alex, after Phase 1 M1.3). **No manual work per event, ever**: no WhatsApp
  groups, no hand-built pages, no per-event setup. The goal is buzz across the whole
  city, not one event at a time. To avoid spreading early users too thin, the number
  of events auto-published each week **adapts to demand**: it starts with a handful,
  and more are published automatically as pins per event rise. The mechanism is
  "Auto-publishing, adaptive" below (spec §8).
- **Automate by default** (Alex, after Phase 1 M1.3). Wherever possible, AI does the
  work and Alex removes what is wrong, rather than approving everything by hand.
- **Auto-publishing** (Alex, after Phase 1 M1.3). The system publishes the **top 5
  drafts per week by final score** (the number is a setting); *(50 a week since M2.2.)* Alex withdraws or
  unpublishes anything unwanted. Manual publish stays. Built as a fixed target in
  **M2.2** and made adaptive in **M4.5** — see "Auto-publishing, adaptive" below.
- **Spots, automated** (Alex, after Phase 1 M1.3; M1.3b and later).
  - AI-suggested spots are **auto-approved when they pass an automated check**: real,
    currently open, public and staffed, within about 5 minutes' walk, with an
    evidence page attached. Only uncertain ones come to Alex.
  - **Users can suggest spots**, through the same check — never a private address (H5).
  - Each venue keeps a **pool of spots of any size**. The ranking belongs to the
    **venue over time**, not to one gathering: every gathering and crew that picks a
    spot, meets there or reports it counts toward that venue's ranking.
  - Only **anonymous per-spot tallies** are kept (times picked, times a crew met
    there, times reported), never who voted, so the history survives pin deletion.
  - Each poll shows the **top 2 proven spots plus 1 newer or rising spot**, with "see
    all spots", so new suggestions can earn their way up.
  - At scale, crews spread across the pool's spots and staggered times.
- **Maps generated automatically** (Alex, after Phase 1 M1.3) — **SUPERSEDED in Phase 2
  M2.1, see "A real map, not a schematic"**. The venue map on public pages is drawn from
  the venue's and its spots' coordinates — venue and spots only, never people (H1), and
  never device location (H4). No manual upload needed; upload stays only as an optional
  override. *Kept here rather than deleted: the reasoning held, and what replaced it
  keeps the same two hard rules. What it got wrong was the picture.*
- **Look** (Alex, after Phase 1 M1.3). Public pages use the dark, on-brand look:
  near-black background, purple `#582883`, white text, the logo — matching the app and
  pindscene.com. Mobile-first, and still loading in under a second inside a Reddit tab.
  Replaces "white pages" (spec §2).
- **Future and beta features** (Alex, after Phase 1 M1.3). *(Open, Alex's — 6 Oct 2026: the room design (28 Sept) makes solo "the same move with one person"; the solo design below, build plan M3.4 and spec A28/A29 still describe the crew era and are reconciled before M3.4 starts.)* *(Reconciled 14 Oct 2026 (Alex): solo stays a separate 1-on-1 list, not gated on the room — "M3.4: who can see whom in 1-on-1".)*
  - **"Put me in a crew"**: an optional button that places a person in an open crew
    with room, for people who don't want to choose. **Decided yes** (Alex, revised
    build plan): built in M3.3 — it places the person in the open crew with the most
    room, respecting women-only. **Retired 28 Sept:** the room places everyone at the gathering; a group is by invite.
  - **"Solo crew"** (working name): an opt-in mode for people pinned to an event who
    want to meet individually as well as in crews. Crews stay the main product and
    story; this is an opt-in extra, not marketed, and not framed as romantic (open,
    not dating, for now). **A decided, first-class path, governed by every one of
    these guardrails** *(wording revised 10 Oct 2026, Alex: it read "a deliberate,
    narrow exception to H2 and H5")*:
    - opt-in and off by default, separate from the crew opt-in, with a clear prompt
      explaining groups vs 1-on-1; visible only to others who also opted in at the
      same gathering (reciprocal, like H3);
    - contact only by mutual accept; before that, one preset message from a short
      list, no free-text chat (no cold DMs);
    - meet only at the venue's public spots, never a private address;
    - people can limit who sees them (for example, women only);
    - block and report two taps away; a report hides the person from solo mode
      immediately.

    Implemented as a new branch of the database "can see" rule (`private.can_see_at`),
    with its own harness cases. In scope for the first beta, measured separately from
    crews (crew meetups vs solo meetups).
- **Build direction** (Alex, after Phase 1 M1.3 — decided). The product is built
  **once in Expo for iOS and web**: accounts, required face photo with the AI check, *(the photo is asked at opt-in, not required to pin — Q2; and nothing waits on the check — "Nothing waits on the photo check", M3.1)*
  profile, pinning in, crews, solo crew, chat and notifications. The **Worker** keeps
  the admin, the nightly import and AI jobs, and the fast public crowd pages (W1, W2,
  W3 `/spot`, share links) that lead into the app or the web product. **The
  WhatsApp-and-email Test 0 is dropped**; the first real crowds run on this beta
  (TestFlight and web), with crews and solo crew measured separately. **The revised
  build plan (`docs/build-plan.md`, rev 2) is merged** into spec.md (Alex, 18 Sept
  2026): Test 0 screens T3–T8 and T10 are **deleted**, not superseded; T2 and T9
  became the Worker pages W2 and W1; Q2 and Q8 are rewritten, Q9 is retired, and T5
  new-device sign-in is replaced by "Identity" above. The milestones are spec §6.
- **Unpublishing** (Alex, Phase 1 M1.2) is allowed only while a gathering has zero
  pins. Enforced in the database.
- **Pin-in button for free events** (Alex, Phase 1 M1.2). Ticketed gatherings keep
  "Pin in — I've got a ticket". Gatherings with `is_free = true` use **"Pin in — I'm
  going"**. The crowd-page milestone (M2.1, W2; A8 in M3.2) implements it. *(Superseded after the M2.2 walk: every crowd page reads "Pin in — I'm going", whatever it costs — "One button on every crowd page"; one constant, `PIN_IN`.)*
- **Admin CSV export** (Alex, Phase 1 M1.2) has one row per pin and never includes
  contact details or gender.
- **Venue map images are public** (Alex, Phase 1 M1.2), in their own public bucket
  `venue-maps`, uploaded by admin only (now an optional override: maps are generated
  automatically — "Maps generated automatically" above). They show a public building and its public
  spots, never a person (H1). Pin photos stay private (V6).
- **Automated photo moderation** (Alex, Phase 1 M1.2; built in **M3.1**, the identity
  and profile milestone). On upload, an AI check (Claude vision, via the Anthropic API key,
  server-side only) sorts every photo into one of three outcomes:
  - **clear real-person photo** → auto-approved;
  - **clearly inappropriate** → auto-rejected; the person stays visible without a
    photo (V6);
  - **uncertain** — possible minor, not a real person, or possibly someone else's
    photo → the admin photo queue, for a human decision.
  *(Superseded in M3.1 — "The photo check holds almost nothing now" and "Nothing waits on the photo check": a photo is visible from upload unless rejected, and the uncertain state is `needs_review`, a note for Alex rather than a verdict.)*

  The AI **never decides "under 19" alone**: it can only flag a photo for review;
  the 19+ rule (H8) stays with the person's attestation, reports and admin review.
  Reports and auto-hide (H9) remain the backstop. **The privacy policy must say that
  photos are checked automatically.**
- **Review of the visibility rules** (Alex, after Phase 1 M1.2). Max's team is not
  reviewing Pin'd. Before the first real crowd, two things replace a developer
  review: (1) an **independent adversarial review** by a fresh Claude Code session
  with no prior context, tasked only with finding leaks, using
  `docs/m1.1-review-brief.md` as its input; and (2) **Alex's own read** of
  `docs/visibility.md`. Leaks it finds are fixed as new migrations, each with a
  harness case. **Scope added by the revised build plan** (Alex; the review is M4.2):
  the brief gains an M3 section covering the solo branch of `private.can_see_at`,
  review-only gatherings, anonymous people, the photo pending state, message snapshots
  on reports, and the Instagram-handle rule (V17); `docs/visibility.md` gains V14
  (solo), V15 (review-only), V16 (anonymous people) and V17 (Instagram handles).

### Decided in the revised build plan

All of the entries below are Alex's decisions, made on 18 September 2026 by accepting
every recommendation in `docs/build-plan.md` §10 (plus the Instagram rule, Alex's own
change). Where the plan has more detail, the plan is the reference.

- **Production project** (Alex, revised build plan). A new Supabase project
  **`pind-prod` on Pro** (daily backups, no pausing), same region, created before any
  real person signs up (M4.3). Migrations applied by the CLI only; **no seed data,
  ever**. pind-staging stays free and keeps its seed data.
- **First crowds on the web, plus email** (Alex, revised build plan). The first real
  crowds run on the web build with email; TestFlight is for volunteers who want push.
  No install is needed for a Reddit visitor.
- **Email delivery** (Alex, revised build plan). **Resend on pind.social**,
  transactional only. The five notifications (spec A18) are mirrored by email for
  people without a device token; the Monday digest email carries an unsubscribe link.
  **SMS is never used**; Twilio is out of the stack. *(The five are seven since 29 Sept 2026 — spec A18.)*
- **Notification delivery** (Alex, revised build plan). The database decides *what*:
  triggers and pg_cron enqueue rows in `notification_queue`. The Worker decides *how*:
  a cron every **5 minutes** delivers by Expo Push or Resend, with **one retry**, and
  its failures are visible in the admin. Monday 6:00 PM Toronto is handled across DST. *(As built in M3.3: every **minute**, up to **three** attempts, from the table `notifications` — `NOTIFY_CRON` in src/cron.ts and `admin_pending_notifications`. The Monday digest is not built — M3.5.)*
- **Date changes message pinned people** (Alex, revised build plan; closes the open
  item from M1.3). A date change applied from a flag, or a withdrawal, reaches pinned
  people through notification 3, renamed **"plan status"** (formed / spot set /
  dissolved / gathering date changed or withdrawn). Still five notifications — **six since 28 Sept**. *(Seven since 29 Sept 2026. A withdrawal reaches a group since 6 Oct; the date-change half is not built — M3.5.)*
- **Photo check on the Worker via a database webhook** (Alex, revised build plan). The
  app uploads the photo and inserts the row; a database webhook calls a Worker endpoint,
  which runs the Claude vision check and writes approve / reject / queue to
  `moderation_log` as `ai:photo-check`. Fallback if the webhook is flaky: the app calls
  the Worker directly after upload with its JWT.
- **Generated maps are schematic SVGs from coordinates** (Alex, revised build plan).
  The Worker draws the venue, each spot with its name and walking minutes, a north
  arrow and a scale bar, cached at the edge. No tiles, no API key, nothing but the
  building and its spots (H1). Upload stays an optional override. *(Superseded in M2.1: a real map image, fetched server-side — "A real map, not a schematic".)*
- **OG images carry no counts** (Alex, revised build plan). A link preview is cached at
  post time, so a number in it would go stale and be dishonest (H6). Counts live in
  the post title and on the page.
- **Review-only gatherings** (Alex, revised build plan). For App Review (M5.1): a
  `review_only` flag on gatherings and review-only members, visible only to review-only
  people and admin, never in lists, counts or the digest, with policies and a harness
  case proving real users cannot see them. **H6 is preserved**: nothing fabricated is
  ever visible to a real person. Review-only rows are the only non-real data allowed
  anywhere, and only on production for App Review.
- **Repo layout** (Alex, revised build plan). **One repo**: the Expo app in `app/` as
  an npm workspace, shared types and fixed copy in `packages/shared/`, the Worker in
  `src/`. The separate `pind-app` repo is not created. The repository may be renamed
  `pind` later.
- **Web build hosting** (Alex, revised build plan). The Expo web export is served as
  the Worker's static assets on the **same host**; the Worker's own routes are rendered
  first and everything else falls through to the app with SPA fallback (spec §4).
- **Realtime via `postgres_changes` only** (Alex, revised build plan). The crew thread
  uses Supabase Realtime `postgres_changes`, which respects RLS; never broadcast.
  Fallback: poll every 10 seconds while the thread is open.
- **Auto-publishing, adaptive** (Alex, revised build plan). Settings on the `cities`
  row (target 5, floor 3, ceiling 20, lead window 4–21 days, 2 per venue per week, 1
  community slot, score floor 70). *(The cities row as read on 6 Oct 2026: target 50, floor 3, ceiling 75, lead 0–21 days, 6 per venue, 1 community slot, score floor 60, at most 40% of one category.)* A nightly fill publishes the highest-scoring eligible
  drafts up to the target; Alex's "publish" and "never" marks override the score. A
  weekly adjust on Mondays grows the target by 2 when `reach_rate ≥ 0.60` and median
  pins ≥ 8, shrinks it by 1 when `reach_rate < 0.30`, otherwise holds; it holds when
  fewer than 3 gatherings qualify. Every choice and decision is logged. Fixed target in
  M2.2, adaptive switched on in M4.5; Alex can freeze it. Detail: spec §8.
- **Solo's user-facing name and visibility** (Alex, revised build plan). Users see
  **"Meet 1-on-1"** ("solo crew" is the internal name). The opt-in sheet makes a
  **forced choice** between "everyone who opted in" and "women only" — no default.
  Proposals carry one of five preset lines (Tatiana writes the final five), limited to
  3 open per person per gathering and 1 per pair, expiring at the start. A server flag
  per platform can switch solo off (for example if App Review rejects it) while the web
  keeps it.
- **Neighbourhood and tags on the link path** (Alex, revised build plan). Optional,
  nudged later; "exactly 3 tags" defines a complete profile, never a gate before a pin. *(Since M3.1: three to ten tags, three of them on the list — `tagsCanContinue` in packages/shared; spec A3.)*
- **Instagram handle** (Alex, revised build plan — Alex's own change to the plan, which
  had dropped it). A person may add an Instagram handle to their profile. It is
  **always optional**, never required, and **never a substitute for the photo**.
  **Who can see it:** only that person's **crewmates**, their **solo-plan partner** and
  their **connections**. Never on the open "going & open to meeting" list, never on any
  public page, never in link previews — this protects H2 (no cold DMs) and solo's
  mutual-accept rule. Enforced in the database like every other visibility rule, with
  harness cases proving both who can and who cannot see it, when the profile is built
  (**M3.1**; `docs/visibility.md` V17, pending).
- **Sign in with Apple on the web** (Alex, revised build plan: "later"; **reversed in
  M3.1** — see "Apple was built for the web and never rendered there"). Apple, Google
  and the email code are offered on the web and in the app alike. In the app Apple
  is required alongside Google (Apple's rule).
- **Android after iOS, from the same code** (Alex, revised build plan). The web build
  serves Android users until then. Register the Play account under the corporation.
- **Analytics and crashes** (Alex, revised build plan). **PostHog** for in-app funnel
  events, **SQL views** in Postgres for outcomes (spec §7), **Sentry** on the app and
  the Worker. Free tiers. They are added in M2.0 as part of that milestone's scope.
- **Incorporation and account ownership** (Alex, revised build plan). Start now; done
  before store submission at the latest. Apple, Play, Supabase, Cloudflare and Resend
  accounts move to the entity.
- **Moderation rota** (Alex, revised build plan) — **proposed, pending confirmation
  from Tatiana and Jayme.** Tatiana's daytime in Spain covers Toronto's night (about
  2 a.m. to 8 a.m.); Alex and Jayme cover the day; nobody wakes up for the queue. Every
  report posts to a private team channel; "by 10 a.m. someone has looked" is the
  standard, 24 hours the promise. Written up in M4.1.
- **Seeding** (Alex, revised build plan) — **proposed, pending confirmation from
  Tatiana and Jayme.** For the first real crowds, **Tatiana and Jayme** write 2–3
  fan-channel posts a week for seeded gatherings (about 1–1.5 hours each). It is
  marketing, not operations, and the adaptive loop measures when the city populates
  itself and the labour can stop. Team members may pin in to gatherings they were going
  to anyway as ordinary members — never as operators (H10).

### Decided in Phase 2 M2.0

- **Apple developer team** (Alex, M2.0). Pin'd publishes under Apple team
  **93M6B4W5PR, Tenor Investments Inc.**, which is the developer. Pin'd is a DBA of
  Tenor Investments. There is no separate Apple account: it would need a DUNS number
  Pin'd does not have. The listing's seller line is made to read "Pin'd" through an
  App Store Connect "Doing Business As" name, requested well before submission
  (M5.1).
- **Apple credentials: create, never revoke** (Alex, M2.0). No prompt that offers to
  revoke an existing certificate or key to make room is ever answered yes. The Tenor
  team has other people's certificates and a Firebase APNs key. Pin'd has **one APNs
  key**, made in M2.0, which the production bundle ID reuses (M4.3); the team is at
  Apple's limit of two.
- **Bundle identifiers** (Alex, M2.0): `social.pind.app` (production) and
  `social.pind.app.staging` (staging, dev builds and internal TestFlight). The EAS
  project is `@alexdobbie/pind`.
- **Analytics, as built** (Alex, M2.0). PostHog runs with autocapture off, session
  replay off, "Discard client IP data" on, `$geoip_disable` sent on every event and
  each event sent immediately. The stored events carry no `$geoip_*` properties and no
  `$ip` (checked 2026-09-19).
- **Dark only** (Alex, M2.0). The app is **black always**, on iOS and on the web,
  whatever the phone or browser is set to. There is **no light mode for now**. This
  **overrides the board's "dark default, light follows the system"**; A25 was the
  light-mode example and is not built. Built as `userInterfaceStyle: "dark"`, a single
  dark palette in `packages/shared` and a dark-only web page. It returns only by a new
  decision.
- **pind.social before production** (Alex, M2.0, for M2.1). Until `pind-prod`
  exists (M4.3), pind.social serves **pind-staging**. **Seed rows never appear on a
  public page.** The `[TEST]` / `pindseed` gatherings and anything attached to them
  are excluded from every public read. This is permanent, not an M2.1 workaround
  (H6). Like every visibility rule it is decided in the database (H11): M2.1 explains
  the rule in plain English, gets Alex's OK, and adds a harness case.
- **Routes: pind.social only** (Alex, M2.0). This repo may add routes and custom
  domains for **pind.social** (M2.1). **PindScene.com stays off-limits** to this
  repo: Alex sets its redirect in the Cloudflare dashboard.
- **Public pages before the privacy policy** (Alex, M2.0). The privacy policy stays
  in M4.1. Until it exists, M2.1's public pages ship **unlinked and noindex**:
  `noindex` on every page and a `robots.txt` that disallows everything, and nothing
  links or posts them publicly.

### Decided in Phase 2 M2.1

- **The seed rule hides seed rows from everyone, signed in included** (Alex, M2.1).
  `is_seed` on `venues`, `gatherings` and `people`; a seed row is invisible to `anon`
  and to `authenticated` alike, and only the service key sees it. Anonymous sign-in is
  one tap at A26, so "signed in" was never a gate. The consequence is accepted: the
  M3.6 dogfood runs on real imported gatherings Alex has published, with real accounts.
  The full rule, and what it does to counts, is `docs/visibility.md` V18 (§12f);
  harness cases P55–P58.
- **The public web reads through one door** (Alex, M2.1). W1, W2, W3, the OG image and
  the `.ics` read `public.public_gatherings` and `public.public_gathering` and nothing
  else, so "on the public web" — published, not withdrawn, not seeded, and carrying a
  slug — is one definition in the database rather than a filter repeated in Worker code
  (H11).
- **Slugs, and a 301 that never dies** (Alex, M2.1). `/g/<slug>` is minted when Alex
  publishes and nothing ever recomputes it; the importer renames nothing on a published
  gathering, it raises a flag. Alex can change a slug by hand in the admin, and the old
  one answers a **301 forever**, so a Reddit post from six weeks ago still lands. A slug
  is spent the moment it is used and is never handed to another gathering; a published
  slug can never be removed. A rename does not send notification 3 — the page shows the
  new name either way and the link still works.
- **The policy harness stays on pind-staging, with a named exception** (Alex, M2.1).
  Flagging harness rows as seed would have the harness testing a world its own rule had
  emptied, and every way of keeping the coverage needs a harness-only session marker,
  which is a backdoor in the visibility layer. The slug gate removes the harness from
  every public page; what is left — two or three slugged rows and direct REST reads
  with the publishable key, for the minute a run lasts, on a domain nothing points at —
  is written up as a deliberate exception in `docs/visibility.md` §12f, expiring at
  M4.3 when pind.social serves pind-prod and the overlap stops existing. Closing it
  sooner means a second Supabase project for the harness; not taken.
- **A seeded venue's uploaded map image stays fetchable** (Alex, M2.1). `venue-maps` is
  a public bucket by decision, and RLS hides rows, not objects. The URL needs a UUID
  nobody can obtain and nothing links to it. Accepted rather than moving every venue map
  behind a signed URL.
- **Meeting spots carry coordinates, and walking minutes are calculated** (Alex, M2.1).
  `meeting_spots.latitude`/`longitude` are optional: a spot with them is plotted on the
  generated map, a spot without is still listed by name. Walking minutes come from the
  distance, with a detour allowance, and `walk_minutes` overrides the calculation where
  it is wrong. Both are entered in the admin. These and venue coordinates are the only
  coordinates the product holds (H4).
- **System fonts on the public pages** (Claude, M2.1; spec §2 allows one web font "only
  if it doesn't hurt load time"). A web font costs a round trip before the first paint
  on a page that has one second inside a Reddit tab, so W1–W4 use the system stack.
  Poppins stays in the app.
- **The lockup is composed, not exported** (Alex, 19 Sept 2026, carried out in M2.1).
  `scripts/build-brand.ts` strips the C2PA metadata, swaps the hard-coded fill for
  `currentColor` and lays the mark beside the wordmark at a fraction of its height,
  writing `src/public/brand.ts`. Two numbers — cap height and gap — are the whole
  layout. It is provisional and Tatiana's to change. `brand/` is untouched.
- **Map view — considered, deferred** (Alex, Phase 2 M2.1). The original PindScene build
  had a map/list toggle: purple pins across Toronto, tap a pin to expand a venue card,
  sign-up wall to see who's going. It did not survive the pivot to attaching to existing
  gatherings, and A5–A7's "No map, no feed, no algorithm" was written for the new product
  rather than as a decision against it. Recording it properly now.

  The list stays the only discovery surface for the beta, for three reasons:
  1. It would look empty. Five to twenty published gatherings a week across a city reads
     as a dead app on a map, where "3 pinned · crews open at 5" reads as progress in a
     list (Q10).
  2. It invites location. A map leads to "near me", which leads to a location permission
     — the one thing the product promises never to ask for (H4). The promise is easier to
     keep when the surface doesn't exist.
  3. It changes nothing at the destination. Tapping a pin to see who's going and what
     crews are forming is A8–A10 exactly. A map changes how people arrive, and people
     arrive from shared links.

  The one map in the product stays the venue schematic on a crowd page: that building and
  its meeting spots, never people (H1).

  When to revisit: the geodata exists from M2.1, so this is a UI decision, not a schema
  one. Revisit when the adaptive publisher's weekly target is high enough that a city map
  looks alive rather than empty — roughly the `publish_max` end of spec §8 — and only if
  the list is demonstrably failing as a discovery surface. Any map view must still work
  with no location permission: the city is the frame, and the user's position is never on
  it.

  **When it comes, half the decision is already made** (Alex, M2.1). The shape is: pan
  around Toronto, one pin per published gathering, tap a pin to open that crowd page. It
  belongs **in the app**, with the Explore tab idea, not on a Worker page. It is built on
  **Protomaps on R2** — a vector extract of the city in our own bucket, read by MapLibre
  over HTTP range requests — for the reason M2.1's measurements gave: R2 has no egress
  fee and there is **no per-load billing**, so a good Reddit day costs nothing, where
  Mapbox GL bills $5 per 1,000 map loads past the free 50,000. It also ships no API key,
  because there is no key. The pins are gatherings, never people (H1), and the map still
  never asks where the viewer is (H4).

  **The three surfaces, and which is the default** (Alex, M2.2 — filed, not built).
  When the landing page eventually has both views, they sit like this:
  1. **List is the default, and it is date-first.** Q10 stands. This is not a layout
     preference: a popularity sort as the *default* is a rich-get-richer loop, and it is
     backwards in a product where everything needs to reach 5. The gatherings that most
     need eyes are the ones a popularity sort buries.
  2. **Map is a toggle**, the deferred city map described above — Protomaps on R2, a pin
     per published gathering, tap to open its crowd page, no per-load billing, no
     geolocation.
  3. **"Popular events" is an option the user chooses**, from either view. Never a
     default, never an automatic re-ordering, never a "for you". The difference that
     matters is who asked for it: a reader who chooses to sort by popularity has decided
     what they want, and nothing has decided it for them.
  5. **Filter by venue, and by neighbourhood** (Alex, M2.2 — filed, not built). Every
     gathering already has a venue and every venue has coordinates, so venue filtering
     needs no new data at all; neighbourhoods exist in `packages/shared` and can be
     derived from those coordinates. **"What is on in the west end" is a more common
     question than "what is on at The Mod Club"**, so neighbourhood is likely the more
     used of the two — but venue is nearly free and matters to someone who goes to one
     place regularly or lives beside it.

     **The connection to the caps, which is the point** (Alex): a venue cap is a crude
     way of stopping one place dominating the list, applied to everybody because nobody
     can choose. Once a reader can filter, they can make one venue dominate their own
     list *deliberately*, which is the better version of the same thing. **So as
     filtering lands, the caps should get looser rather than tighter** — the per-venue
     cap going from 2 to 6 in M2.2 is the first step of that, and the category share
     should be re-examined the same way once the chips exist.
  4. **A category filter across the top of the list** (Alex, M2.2 — filed, not built):
     sports, concerts, bars, clubs, community. A filter, not a sort: it narrows what is
     shown without reordering what is left, so it cannot become a ranking by the back
     door. Unfiltered stays the default. Two things to settle when it is picked up —
     where the categories come from, since Ticketmaster's own classifications are close
     but not these five and the Community & free run (M4.4) has its own shape; and what
     an empty category looks like, because "Clubs (0)" on a Tuesday is worse than no
     chip at all when a handful of gatherings a week are published.
- **A spot is a card, not a maps link** (Alex, M2.2 — filed, not built). Tapping a
  meeting spot opens Google Maps today, and that is the whole interaction. It should
  open a **card**: what the place is like, food and drink, rough capacity, how loud it
  is, whether six people can get a table without booking — with the maps link *inside*
  the card rather than being the card.

  **Why it is not decoration.** A crew choosing between three spots has a name and a
  walking time, which is nothing to choose on; someone new to the city has less than
  that. The card is what turns the spot poll from a coin toss into a decision, and the
  spot poll is the last step before a crew actually meets.

  **The open question is sourcing**, and it is open on purpose:
  - **Google Places** gives photos and hours, and adds a per-request cost plus a third
    party to a page we keep fast. It would have to be fetched server-side and served
    from our own origin like the venue maps (CLAUDE.md), never called from the page.
  - **AI descriptions** are cheap and scale, and **a wrong vibe is worse than none** —
    "quiet enough to talk" about a room nobody can hear in costs more trust than a
    blank field.
  - **Hand-written** is honest and does not scale.

  M1.3b's automated approval check already fetches an evidence page per spot, so the
  richer data may come from **that same run** rather than a second one — worth checking
  before any new job is designed. Picked up with M5.2 (M1.3b) or M3.3, whichever
  reaches the spot poll first.
- **The map is unreadable where spots cluster** (Alex, walking the community pages —
  filed, not built). Three spots within 200 m overlap at the current zoom on a phone,
  labels on labels, which breaks the picture at exactly the venues where spots cluster:
  the downtown ones. Three ways out — collision handling that pushes labels apart,
  numbered pins with a key under the figure, or **a zoom that adapts to how spread the
  spots actually are**. The third treats the cause rather than the symptom and is the
  one to cost first.
- **Spot content starts as a manual pass, deliberately** (Alex, M2.2 — filed, not
  built). Before any automation: gather candidate spots, filter to what actually
  belongs in the app, write the details by hand into a spreadsheet, import once.
  Quality and accuracy first.

  **The point is to learn what "a good spot" means**, in specifics, from real places —
  and that definition becomes the rubric M1.3b automates against later. Automating
  first would encode a guess at the standard instead of a standard. Poetry Jazz Cafe is
  the argument: it was approved, sits in a live spot poll, and is a thirty-minute walk
  (spec §6, "the M5.2 distance ceiling"). A rule that would have caught it is easy to
  write *after* looking at spots and hard to guess at beforehand.

  **Design the card's fields before gathering anything**, so the spreadsheet is an
  import and not notes that need reshaping afterwards. The field list is the first
  deliverable of the pass, not a by-product of it.
- **crowds@ and safety@ are real, monitored inboxes** (Alex, M2.1). The public pages
  carry `crowds@pind.social` (suggest a gathering) and `safety@pind.social` (report).
  **Resend sends mail, it does not receive it**, so both would bounce silently as they
  stand. Alex sets up Cloudflare Email Routing (free) to forward them to his inbox
  before those addresses go on a page anyone is pointed at. `safety@` on a public page
  is an App Review 1.2 requirement and a promise to users, so it has to work — the M4.1
  acceptance list carries "the support address is a real, monitored inbox".
- **The OG image is rasterised in the Worker, by resvg alone** (Alex asked, verified
  and built M2.1). The card is drawn as an SVG (`src/public/og.ts`, unit-tested) and
  turned into a PNG before it is served, because SVG is not a link preview — iMessage,
  Discord and Slack all want a bitmap.
  - **Cloudflare Images cannot do it.** Its own docs: "Cloudflare does not resize SVG
    files and will ignore any optimization parameters", and Images "does not have plans
    to convert svg to raster" — it sanitises SVGs with `svg-hush` and serves them as
    they are. Checked 2026-09-19. Not a pricing question; it does not exist.
  - **One dependency, `@cf-wasm/resvg`, pinned.** Not satori: satori would mean
    rebuilding the card in its flexbox layout, a second wasm module (yoga), and a font
    fetched from Google's CDN at runtime. resvg takes the SVG we already have.
  - **Measured on this Worker, deployed**, which was Alex's condition: Worker Startup
    Time **8 ms → 10 ms**; bundle 288 KB gzipped → 1.37 MB; `/og/<slug>.png` about
    410 ms of CPU, cached 24 h at the edge; W2 unchanged at 80–270 ms. The satori route
    was measured too and cost 33 ms of startup, so it was dropped. Workers **block
    dynamic WebAssembly compilation**, so a wasm module is always a static import and
    always on every route's cold start — which is why the number mattered and why it
    was measured rather than assumed.
  - **Fonts are embedded, not fetched.** The two Poppins faces the app already bundles
    live in `src/public/fonts/` and are imported as bytes (a wrangler `Data` rule). A
    link preview must not depend on somebody else's CDN being up.
  - **Rendering at publish and storing the PNG was considered and not taken.** It would
    not have removed the wasm from the bundle — only a second Worker would — so it
    bought roughly 400 ms on a route only crawlers hit, in exchange for stored objects,
    a failure path at publish and a backfill. Revisit only if the OG route ever gets
    hot, which it should not: previews are cached by whoever posts the link.
- **A real map, not a schematic** (Alex, Phase 2 M2.1). **Supersedes "Maps generated
  automatically"** above. M2.1 built the schematic that decision asked for — venue, spots,
  walking minutes, north arrow, scale bar, drawn from coordinates with no tiles and no
  key. On the page it **reads as a placeholder**, and it is the weakest thing on W2, which
  is one of the three screens that carry the first impression. So the crowd page gets
  real geography: streets, buildings, the actual shape of the block.

  **Shape A, chosen after all three were measured** (Alex, M2.1): a **static** real map
  image on W2, and an **interactive** map in the app at A8, where the load budget is a
  one-time app download rather than a page in a Reddit tab. What the measurements said:
  W2 is 6.7 KB over the wire today; one map view is 92 KB as a single WebP against 285 KB
  of MapLibre before a single tile, or 46 KB of Leaflet plus ~198 KB of raster tiles
  across eight round trips. A static image also bills **per image**, not per map load, so
  a good Reddit day costs nothing.

  **Provider: Mapbox** (Alex, M2.1) — Static Images API, 50,000 requests a month free and
  the only free tier that permits commercial use at our volume. MapTiler's free tier is
  non-commercial and brands the map; commercial starts at $30/month.

  **Attribution: "© OpenStreetMap contributors" is visible on or under the map.** Required
  by the ODbL, so not ours to decline (Alex, M2.1).

  Four conditions, all of them binding, not implementation detail:
  1. **The image is served from our own origin, never Supabase storage.** The same 157 KB
     image measured 911 ms from Supabase and 133 ms from pind.social; the difference is
     one extra connection. This is now a general rule in CLAUDE.md, "Keep the Worker
     lean". **It also applies to the existing uploaded-map override**, which currently
     points a visitor's browser straight at the storage bucket and must move behind our
     origin in the same change.
  2. **One image per venue, generated once and stored.** Not per gathering and not per
     view, so the number of Mapbox requests tracks the number of venues — tens, ever —
     and never the traffic.
  3. **The markers, the spot names and the walking minutes are ours**, drawn in HTML and
     CSS over the image, never baked into the picture. Crisp at any width, correct on a
     retina screen, readable by a screen reader, and changeable without re-rendering
     anything. The north arrow goes with them.
  4. **Every spot marker is tappable, and opens that spot in the phone's own maps app**
     (Alex, M2.1) — Apple Maps on iOS, Google Maps on Android, a sensible desktop
     fallback — with **walking directions to the spot**, not a dropped pin. Nobody plans a
     walk inside a 768-pixel page; they open their own maps app. It is a first-class part
     of the marker, not a small link underneath. **This does not touch H4**: the location
     permission is asked for by the maps app, by the person, after they leave our page,
     and we never see the answer.

  What does not change, and is not negotiable:
  - the map shows the venue and its meeting spots and **nothing else** — no user pins,
    no crowd density, nothing about who is where (H1);
  - **no geolocation on our surface**: no locate control, no permission prompt, no
    IP-based centring. The venue is always the centre (H4). A library that ships a locate
    control by default has it **removed, not hidden**.

  **Caching: immutable, and nothing ever needs invalidating** (Alex asked, M2.1). Both
  map URLs are **content-addressed**, so they are served `max-age=31536000, immutable`:
  - `/map/<venue>-<key>.webp`, where the key is `md5(latitude, longitude)` plus a
    renderer version. **Correcting a venue's coordinates in the admin produces a
    different key, so the page starts asking for a different URL and the old one is
    simply never requested again.** There is no purge to run, no cache API to call, and
    no window in which a stale picture is served. The Worker also refuses a key that is
    not the one the venue's current coordinates produce, so an old URL 404s rather than
    serving an out-of-date map to whoever still has it.
  - `/venue-map/<venue>-<hash>`, the uploaded override, versioned by a hash of its
    storage path for the same reason.
  - Bumping the renderer version (zoom, size, style) changes every key at once.

  **Failures are visible and retries are capped** (Alex, M2.1). Every attempt is
  recorded in `venue_map_renders` with its error; the admin's venue list carries a
  count and names the venues, and each venue page shows the reason. After three
  failures the Worker stops asking — a venue that can never render must not loop
  against a paid API with nobody watching — and a "Fetch the map again" button in the
  admin is the deliberate retry that clears the record. A missing `MAPBOX_TOKEN` is
  reported once, as the configuration problem it is, not as 74 venue failures.

  **A spot outside the frame says so** (Alex, M2.1). It keeps its place in the list,
  its walking minutes and its directions link, and the page reads "not shown on the map
  — it is further away". Someone comparing the list to the picture never has to wonder
  whether the marker is missing or the spot is. The admin flags it on the venue page as
  the M5.2 distance signal. The frame stays at a fixed zoom centred on the venue:
  zooming out to fit a bad spot would shrink the venue to nothing and hide the thing
  the map is for.

  The schematic generator (`src/public/map.ts`) stays in the repo until the replacement
  is proven on Alex's phone — and it has earned a permanent job as the middle step of
  the fallback: real map, then schematic, then the spot list alone.
- **The house rules, rewritten** (Alex, after the M2.1 on-device walk). The old three
  read as a safety notice on a product whose whole pitch is making friends. The new
  three, verbatim on every crowd surface:
  1. Make friends how you used to — in person.
  2. You see each other, or neither of you does.
  3. Come as you are. No pressure, no commitment.

  Underneath, styled as a fact rather than a fourth rule:
  **"Crews meet at a spot near the venue before doors."**

  **The safety property is unchanged — only how it is said.** Line 1 still says this
  happens face to face, not in a chat. Line 2 is H3, reciprocal reveal, stated as
  fairness rather than as a lock. Line 3 is the leave-any-time promise, stated as
  welcome rather than as an exit. The line underneath is H5 and H10: somewhere public,
  before the event, with the company not present.

  **That line is not decoration.** It is what App Review is pointed at under Guideline
  1.2, so it stays on **every** crowd surface, not only the crowd page.

  **Block and report leave the front-page rules and stay two taps away everywhere in
  the product** (H9). Nothing about the mechanism changes; it stops being the third
  thing a stranger reads about a night out. M3.5's acceptance already requires the two
  taps, and that requirement now carries this reason with it.

  Alex's decision, made after walking it on a phone — not a placeholder, and not
  Tatiana's to revisit. The **register** of everything that is not a house rule is
  still hers, in the copy pass spec §5 says is owed.

### Decided in Phase 2 M2.2

- **Once public, only Alex brings it back** (Alex, M2.2). A gathering that has ever
  been published is never picked up by an auto-publishing run again. The condition is
  `slug is null`: a slug is minted at publish and the schema refuses to remove one, so
  "has been public before" is already a fact in the database — no new column, one
  condition covering both withdrawing and unpublishing, and one less thing for the
  M4.2 reviewer to reason about.
  **Why, in Alex's words:** "My unpublish click means 'not this one', and a rule that
  can silently undo it isn't a control. Silent is the problem more than the reversal —
  I'd click, it'd come back, and I'd doubt whether I'd clicked at all. One manual click
  on the rare occasion I change my mind is the cheaper side of that trade."
  The cost is accepted: after an unpublish, only Alex's own Publish button republishes.
- **A refusal has to be as visible as a choice** (Alex, M2.2). The Publishing panel
  lists every draft inside the lead window, published or not, each with its reason in
  one line — "skipped, previously published", "the week was already full at 5",
  "Scotiabank Arena already has 2 that week", "below the floor of 70". A draft that was
  passed over must say so rather than merely be absent. **Why:** "I want to be able to
  see why something didn't publish, not only why something did." Routine refusals
  (below the floor, unscored, no venue) fold into a collapsed row so the four lines
  that say something are not buried under three hundred that do not. This applies to
  every admin surface over an automated run, not only this one.
- **Seeded means somebody recorded posting it** (Alex, M2.2). A new
  `gathering_promotions` table: one row per post, naming the channel as whoever posted
  it would say it (`r/leafs`, Instagram, a Discord), who posted it and when. It is
  ticked next to the share link in the admin, in the same motion as copying the link —
  by whoever posts it, in that minute.
  - **Not inferred from `publish_mark`.** That stays what it is: Alex's instruction to
    the publisher, nothing to do with promotion. The two coincide only until the
    auto-publisher picks a good Leafs game and someone posts it anyway, "which is the
    common case, not an edge", and seeded-vs-organic is the number that decides when
    the seeding labour stops and what the publisher's floor rests on.
  - **Not a weekly reconciliation either.** "A manual tick per gathering, every week,
    on the number I'd most easily forget, is a metric that quietly lies."
  - **The bias is stated and runs against us.** A gathering with no promotion row
    counts as organic, so a forgotten tick makes organic reach look *better* than it
    is, never worse. The unseeded number is therefore a floor, not a measurement, and
    nobody should read it as exact. Both splits are shown; neither decides anything —
    the whole population does.
- **The weekly adjust reads live pins until M4.5, and says so in code** (Alex, M2.2).
  `gathering_stats` (spec §7) is M4.5 work, so the adjust computes `reach_rate` and
  `median_pins` from live pins. That is exact today: the trailing window is 14 days and
  pins live 30 days past the effective end (Part 3), so nothing in range has been
  deleted. Two things keep it from rotting quietly, at Alex's instruction:
  - **The dependency is asserted, not noted.** If the trailing window ever reaches pin
    retention the adjust throws rather than computing something wrong — it would
    otherwise find few pins and return a confident shrink that looks like evidence.
    A check constraint caps `adjust_window_days` at 29 and `src/publish/plan.ts` throws
    at the same line; the unit tests cover both sides of the boundary.
  - **The weekly log keeps its raw inputs** — the gatherings counted, their pins,
    open-to-meeting counts and whether each reached 5 — so when `gathering_stats`
    lands, M4.5 can point the same arithmetic at it and confirm on the same weeks that
    the repoint did not change the answer.
- **Publishing is still one door** (Claude, M2.2, following M2.1). The nightly fill has
  no privilege Alex's button does not: it calls `public.admin_publish_gathering` for
  every pick, which mints the slug, tops up the spot poll and writes the moderation log.
  The selection rules live in `src/publish/plan.ts` as pure arithmetic with unit tests,
  because that is what they are — a ranking over a queue, not a visibility rule. Nothing
  about who sees whom moved out of the database (H11).
- **The publisher is the actor, even on a manual run** (Claude, M2.2). A run started
  from "Run import now" still logs `publisher:auto` against the gatherings it fills, so
  the moderation log keeps "Alex pressed Publish" and "a run filled a slot" apart.
  `import_runs` already records who triggered the run.
- **A failed job must leave a record, and a dead clock needs a second clock**
  (Alex, M2.2, after the nightly import turned out never to have run on schedule).
  Three rules, all of them general:
  1. **Open the run row before anything that can fail.** The import checked its
     Ticketmaster key before `admin_start_import_run` and returned early, so a night
     that failed on a credential wrote nothing and the admin kept showing the last
     good run. Any job with a run record opens it first and records the failure into
     it.
  2. **A watchdog cannot live inside the thing it watches.** The Worker cannot report
     its own cron being dead, so the watchdog is a pg_cron job in Postgres — the one
     clock in this system that does not depend on Cloudflare — writing a failed
     `import_runs` row when no run has started in 26 hours. It is scheduled from a
     migration, not the dashboard, for the same reason schema is.
  3. **Alerts go one way and are rate-limited.** A failed nightly run emails once
     (Resend), at most one of a kind per Toronto day, enforced by a unique index
     rather than by the Worker; a channel that repeats itself gets muted, and a muted
     channel is the silent failure again. Only a *sent* alert suppresses the next, so
     a failed send does not silence tomorrow.

  **Why it matters more than the credential:** M2.2's premise is that the city's list
  refreshes without anyone watching. A silent failure therefore means pind.social
  quietly stops updating and starts looking abandoned, and the first person to notice
  is a visitor. Alex found this one by happening to look.
- **The admin answers "is this thing configured"** (Alex, M2.2). `/admin/config` lists
  every setting the Worker needs with three states — set, **set but EMPTY**, not set —
  what stops working without each, and the exact `wrangler secret put` to fix it. No
  value is ever read, rendered or logged. "Empty" is its own state because a secret set
  to an empty string lists in `wrangler secret list` exactly like a real one and then
  fails at the first `.trim()`, which is the hardest version of this bug to see.
  It is the general form of CLAUDE.md's rule after M2.1's `MAPBOX_TOKEN`: unset is a
  different state from broken, and it belongs in front of whoever can fix it. Checking
  one secret because one broke would have left the rest exactly as invisible.

- **The target is 50 a week, and that is the working assumption** (Alex, M2.2).
  Not a temporary setting to be tuned down: **build assuming it is popular, not
  assuming ten users.**
  **In Alex's words:** "Five events doesn't represent what this app is. Someone landing
  on it needs to see a broad variety across the city — sports, concerts, clubs,
  community — so they understand it's about going out in Toronto and exploring, not
  about arena sports. A thin list teaches people the wrong thing about the product, and
  that costs more than pin concentration buys. We'll adjust with real data; we're not
  launching thin."
  This reverses the emphasis of "Publishing selectively is deliberate: pins must
  concentrate so crowds reach 5" (above). Concentration is still why the floor and the
  caps exist; it is no longer why the *number* is small. `publish_max` rose to 75 so
  the ceiling does not block the target, and `publish_min` stays at 3 — it only binds
  once the adaptive loop is on in M4.5, and it is the floor that keeps the list from
  disappearing after a bad fortnight, not a statement of intent.
- **At 50, the score floor is the limiter, not the target** (measured, M2.2). The real
  Toronto queue holds **88 eligible drafts across 8 weeks at a floor of 70 — about 11 a
  week**, so a target of 50 publishes everything that clears the bar and stays short.
  Lowering the floor is the lever that actually widens the list:

  | floor | eligible over 8 weeks | per week | mix |
  |---|---|---|---|
  | 70 | 88 | ~11 | clubs 31, concerts 29, sports 28 |
  | 60 | 223 | ~28 | concerts 130, clubs 59, sports 30 |
  | 50 | 424 | ~53 | concerts 287, clubs 77, sports 48 |

  **The floor and a per-category cap are one decision, not two.** At 70 the mix is
  already even and a category cap would bind on nothing. At 50 concerts are **68% of
  the queue**, and a list meant to say "going out in Toronto" becomes a concert
  listing. So: keep the floor at 70 until the category cap exists; ship them together.
- **The per-venue cap stays at 2** (checked at the new target, M2.2). *(6 per venue on the cities row, read 6 Oct 2026.)* At a floor of 70
  it binds almost nowhere — in the busiest week only Scotiabank Arena had more than two
  eligible drafts — so it costs the list nothing today and is exactly what stops a Jays
  homestand or an arena run dominating once the floor drops. Keeping it cheap and in
  place is better than adding it back under pressure.
- **No 72-hour floor** (Alex, M2.2; checked). At a target of 50 with a lead minimum of
  0 the near-term gap closes by itself: over the next fortnight only three days are
  empty, and they are mid-week days when Toronto genuinely has little above the bar.
  A special rule for the first 72 hours would be machinery earning nothing.
- **Bars and community have no source yet, and two chips would be empty** (found in
  M2.2). Ticketmaster classifies everything as Music, Sports or Arts & Theatre. There is
  no "bars" and no "community" in the feed at all, so two of the five categories Alex
  wants across the top of the list have nothing behind them until **M4.4**. This is the
  sharpest argument yet for M4.4 being close: the breadth the 50-a-week target is meant
  to show is, today, three categories wearing five labels.
- **Floor 60 with a per-category cap, together** (Alex, M2.2). "28 a week with a real
  mix beats 53 a week of concerts." `score_floor` drops to 60 and `max_category_share`
  (0.40) lands in the same migration; neither is correct alone. The share is of what is
  actually being published, not of the target, because a count derived from a target of
  50 would never bind on a queue supplying 28 — which is exactly when crowding happens.
  `min_per_category` (3) is the allowance before the share applies, or the first pick
  would be 100% of one kind. Gatherings already published that week count against the
  share, so a week filled by hand is not doubled. Per-venue stays at 2. *(Now 6 — the cities row, 6 Oct 2026.)*
  Measured after the change: **41 published over three weeks — concerts 49%, clubs 32%,
  sports 20%**, with 33 concerts held back. The arithmetic to know before changing the
  share: a week can only reach (everything that is not the dominant category) ÷
  (1 − share), so two categories at 40% each can never fill a week between them.
- **An empty category chip is hidden, not greyed** (Alex, M2.2, for M2.3). "Community
  (0)" every day advertises an absence. A chip appears only when something can fill it.
- **The share is of the finished week, solved for — not grown into** (Alex, M2.2 walk).
  The first cap tested each category against the *running* count, so the week grew one
  slot at a time and stopped the moment no category could take the next slot without
  breaching its share at that instant — even though a larger week existed in which
  everyone was inside their share. On the real queue it stopped at **11 where 15 was
  available at exactly 40/40/20**. The publisher now searches for the largest week
  that can be filled with nobody over their share, and uses that week's ceiling. A
  refusal names the ceiling — "the week of 28 Sep is capped at 6 concerts for its 40%
  share" — rather than a tally that was true for one instant, which audits better a
  month later.
  What freezes a week is **the smallest category running out**: once it cannot grow,
  every other category is pinned to its share of a total that can no longer rise. So
  the cap's cost is a function of how many kinds of gathering have real supply, not of
  the share.
  Two rejected alternatives, both measured rather than argued:
  - **Share of the target** (40% of 50 = 20 concerts) — the ceiling lands above what
    the queue supplies, so the cap never binds: **31 published at 65% concerts**. It
    arrives at the concert listing by arithmetic instead of choice.
  - **Raise the allowance to 8** — 19 published at 42–47% concerts, but at these
    volumes the allowance does all the work and the share almost none. It hits the
    number by loosening the definition.
- **A varied Toronto list cannot be built out of Ticketmaster alone** (measured,
  M2.2 walk — the strongest argument in the project for the community work). With the
  algorithm correct and the share honest, the week of 21 September had **49 candidates
  above the floor and published 15**. The numbers that explain it:
  - **three categories, not five** — sports, concerts and clubs; the feed has no bars
    and no community at all;
  - **concerts are 69% of what is available** (35 of 49), so holding them to 40%
    mathematically bounds the week near 15;
  - **the per-venue cap trims the rest** — 49 candidates reduce to ~35 reachable;
  - fixing the algorithm recovered **4 of the 37 missing slots**. The cap was never
    the constraint. **The supply is.**

  Three categories against a 40% share leaves 20% of slack, and the smallest category
  runs out first. Add bars and community and the same share stops binding almost
  entirely. This is why the manual community pass (decisions Part 5) matters more than
  its position in the plan suggests: it is not decoration on the list, it is what makes
  every other rule in the publisher affordable.
- **A mark outranks every automatic rule** (Alex, M2.2 walk). "Publish first" used to
  mean only "skips the score floor", so three drafts Alex marked were refused by the
  venue cap and the category cap and stayed drafts while the confirmation promised they
  would publish. It now means what the button means.
  **The argument that settled it:** the Publish button already ignores every rule, so a
  mark that did not was a *weaker* version of a power Alex already had — which grants
  nothing and only confuses. A mark is "click Publish for me on the next run", and it
  therefore outranks the score floor, the lead window, the weekly target, the per-venue
  cap, the category cap and the community slot.
  What still stops it is what stops the button: no venue, already started (the database
  refuses), or **having been public before** — his own rule that an unpublish is final,
  which a mark left over from earlier must not silently reverse. That case is logged
  saying exactly that, rather than going quiet.
  Marked picks **count towards the caps**, so the automatic picks after them see them:
  the override is for the draft he named, not for everything that follows.
  `Never` was checked at the same time and is safe — it is the first test in the walk,
  before any cap, so a banned draft never enters the ranking at all. It fails closed.
- **No destructive control is ever pre-selected** (Alex, M2.2 walk). The draft queue's
  "Merge into" dropdown had no empty first option, so the browser selected the first
  gathering of that day on *every* row — an unrelated event offered as the merge target
  everywhere. Merge is genuinely two-step (it shows a confirmation page naming both
  gatherings before anything happens), but a wrong default on a destructive action is
  its own bug. There is now a "— merge into… —" placeholder, and a duplicate the queue
  has actually spotted is still pre-selected, because that is a suggestion with evidence
  behind it.
- **The per-venue cap is 6 a week, and is meant to be inert** (Alex, M2.2 walk).
  Raised from 2: six popular nights at Scotiabank Arena in a week is what is actually
  on in Toronto, and a cap of 2 was refusing Phoebe Bridgers, Gorillaz and a Leafs game
  in the week of 28 September alone. Measured over three real weeks:

  | venue cap | week 21 Sep | week 28 Sep | week 5 Oct |
  |---|---|---|---|
  | 2 | 15 | 15 | 15 |
  | 4 | 20 | 16 | 15 |
  | **6** | **23** | **16** | **15** |
  | none at all | 23 | 16 | 15 |

  **At 6 the cap already binds on nothing** — it matches "no cap at all" exactly. That
  is the point rather than an objection: it sits dormant and only fires in the case it
  was written for, a genuine homestand filling a week. A guard that never fires in
  normal weather is a good guard. Past week 21 Sep the binding constraint is the
  category share, not the venue, which is why raising it gains 8 in one week and 1 in
  the next.
- **Per-venue-per-day was considered and is a cap in name only** (Alex asked, M2.2
  walk; measured). The argument for it is sound — a Leafs game on Tuesday and Gorillaz
  on Thursday are different crowds and should not compete, while two shows at one venue
  on one night is the real duplicate problem. But **the same venue is used twice on the
  same day exactly once in three weeks of the eligible queue** (Lee's Palace, 9 Oct), so
  a per-day cap of 2 produces results identical to having no cap at all. It would be a
  rule that never fires.
  The distinction worth keeping from the question: the cap was doing two jobs that were
  indistinguishable at a target of 5 and separate at 50 — stopping the *list* looking
  like one venue's programme (a week question), and stopping one venue's same-night
  shows *splitting a crowd* (a day question). Only the first is live today. If crowd
  splitting shows up in practice, add a per-day cap then, with the evidence.
- **Three entry states, not two** (Alex, after M2.2). `is_free` had two values for a
  world with three: Pub Chess is $10 cash at the door, Snakes & Lattes is $20
  admission, and neither is free or ticketed. Both buttons were wrong — "I've got a
  ticket" described something that does not exist, and "I'm going" hid a cost.
  `gatherings.entry` is now `free` / `door` / `ticketed`, with `door_price_cents` and a
  60-character `entry_note`. **`is_free` is dropped, not derived**: two sources of truth
  for one fact is what the stale `FOLD_THRESHOLD` was, and it cost a week of hidden
  drafts.
  - **No third button.** Free and pay-at-the-door share "Pin in — I'm going", and the
    price goes on its own line beneath. Alex asked for a third copy string and was
    talked out of it: the button is a commitment and the price is a fact; a button
    whose words change with the price cannot be scanned down a list; and money inside
    the button makes it read like a purchase when nothing here is for sale.
  - **Never say free unless it is free**, and an unknown price reads "pay at the door"
    with no amount rather than nothing — silence looks like free to anyone scanning.
    Unknown is a different state from no cost, the same distinction as unset versus
    broken on a credential.
  - **`entry_note` earns its place** because "$10 at the door" and "$10 cash at the
    door" are different promises, and arriving with only a card is the failure that
    matters.
  - **The admin refuses an empty price once.** Choosing "pay at the door" and leaving
    the amount blank is refused with what the page would have said, and a "the price is
    not known" tick lets it through — so an unpriced door is a decision rather than an
    oversight (Alex).
- **"Crews open at 5" describes the rule, not the thing people want** (Alex, after
  M2.2 — filed for M3.3, and for the M2.1 copy pass since the line is on the public
  page). *(Retired with the crew design, 28 Sept 2026: there is no threshold of 5 to open — the room opens at 2 — "The room, then a small group, then solo".)* `THRESHOLD_EXPLANATION` currently reads "Crews open when 5 people opt in.",
  which asks a reader to wait on a mechanism. It should describe what they came for —
  "See who's going, form a crew" or near it — and tapping it should lead somewhere
  rather than count down. **The pinned crowd page should lead with the people, with
  forming a crew as the natural next step from seeing them**, not a feature that
  unlocks at a number.
  - **The two thresholds are already separate, and the spec already says so.** Alex
    asked whether seeing people and starting a crew need the same gate. They do not
    have it today: `private.can_see_at` never mentions five — it asks only that both
    people opted in, the list is open, and neither has blocked the other — and A9 says
    in as many words that "the reciprocal list already works at n=2". **Only crews
    opening and the gender-mix chip are gated at 5** (V3, Q3). So the change Alex was
    contemplating costs nothing in the data layer; it is purely a screen decision, and
    the database is already on the side he wanted.
  - **Which narrows the real problem.** The inert "3 of 5 · 2 to go" is the *crew*
    section's copy, and it is being given top billing on a page that already has faces
    to show. What A9 needs is not an earlier threshold but the right order: people
    first, the crew state as a quiet line underneath.
  - Still to answer when A9/A10 are built: **what the locked state offers beyond a
    number.** "3 of 5 · 2 to go" is honest and inert, which is the worst pair.
- **Messaging while crews are forming, and the phrase "Start a crew"** (Alex, after
  M2.2 — filed for M3.3). There is a cold-start gap: *(Retired 28 Sept 2026: the room is where somebody says "shall we?" — build plan §8 M3.3, "Retired with the crew design".)* five people have opted in, nobody
  has started a crew, and there is no way to say "shall we?". Starting one asks somebody
  to go first with no conversation, and **that hesitation is exactly what the product
  exists to remove**.
  - **The thing to avoid is unsolicited messages, not messaging.** Those are separable,
    and solo crew already has the shape: mutual accept, and before it one preset line
    from a short list, no free text (Part 5, "Solo crew").
  - **Recommendation: the nudge, and build it once.** A preset line — plan-shaped, not
    person-shaped: "Shall we start a crew?", "I'll be at [spot] at 7, join me?" — which
    opens a free-text thread on a one-tap accept. The recipient lets the conversation
    in, which is the property Alex asked for, and accepting costs one tap. **The same
    mechanism is already specified for solo (M3.4)**, so building it in M3.3 and having
    solo reuse it is a saving rather than a cost; building solo's version first and
    retrofitting crews is the expensive order.
  - **Rejected: one message then wait.** Lowest friction, but it permits an unsolicited
    *free-text* message, which is the cold DM itself. Rate-limiting the second message
    does nothing about the content of the first.
  - **Rejected as a solution: free text once both are in a crew.** That is the crew
    thread (A14) and already planned — it arrives after the moment that needs help.
  - **Do the cheap half first.** "Start a crew" sounds like organising something when
    it should read as raising your hand — nearer "I'll be at [spot] at 7:30, join me".
    That reframing is hours, not days, and may shrink the need for the nudge enough to
    change what gets built. Ship the words first, watch the M3.6 dogfood, then decide.

  Both notes are one point, in Alex's words: **the product's hinge is whether people
  convene without a host, and every screen before that moment should pull toward it
  rather than report on it.**
- **A spot must be open at the meeting time** (Alex, entering the community list —
  filed for M5.2's automated approval check). A spot that exists but is shut when
  people are meant to meet is **worse than no spot at all**, because the admin's
  "crews are open and this venue has no approved spots" flag counts spots, not open
  ones: it stays silent, and the poll cheerfully offers a locked door. Two examples
  from the first seven community gatherings:
  - **Hart House chess** runs 4–11pm on a Friday and the Arbor Room, its only spot,
    shuts at 6. The 4pm start means the poll's default meet time of 3pm works, so the
    common case is fine — but anyone arriving at 8 has nowhere, and nothing says so.
  - **Barbara Hall Park** has O'Grady's, an evening pub, attached to a 9am Saturday
    run, because the poll fills from the venue's spots in order and knows nothing
    about hours.

  M5.2's check already fetches an evidence page per spot; opening hours belong in the
  same fetch, and the spot poll should then attach only spots open at the meet time —
  and say "this venue has no spot open then" where none is, which is a flag that can
  actually fire. Until then it is Alex's eye, per gathering, in the admin.
- **One list, one product — the categories were never structural** (Alex, after the
  community pass; recorded because it is the thing he would otherwise re-litigate).
  Community gatherings and big ticketed events belong in the same structure. The
  product is **commit, see who else committed, form a crew by vibe**, and *a Leafs
  game and a run club differ only in what you are committing to*. So the chips are a
  browse aid for a long list, nothing more — **no split, no second mode, no separate
  community product.**
- **The five chips, and why not the four verbs** (Alex, after the community pass). The
  distinction that matters to someone scanning is what they would be *doing*, not what
  the subject is — a run club and a Leafs game are not both "sports". But measured
  against the real feed the pure verb split does not survive: Music 523, Arts & Theatre
  102, Sports 83, Miscellaneous 9. "Watching" would be **87% of the list, which filters
  nothing**. So the watching kinds stay separate, because a reader who wants to watch
  still has to pick what, and the verb idea is kept where it actually divides the list:
  **live_music, sport, comedy, taking_part, markets**.
  - **Comedy singular**: theatre, classical and opera are capped at 35 by the AI rubric
    and never clear the floor of 60, so a "Comedy & theatre" chip would name something
    that cannot appear.
  - **Null is a real answer** — unclassified and still visible. Unfiltered is the
    default, so only a chip can hide a row and nothing disappears for want of a label.
  - **The stored value is an identifier; the label is copy.** Changing what a chip is
    called is one line in `packages/shared`, never a migration.
- **No "going out" chip: the feed cannot tell a DJ night from a gig** (measured,
  after the community pass — recorded with the numbers so nobody tries again from the
  same data). Dance/Electronic looked like a proxy for a club night. It is not, because
  **the same rooms host both**:

  | venue | Dance/Electronic | the rest of Music |
  |---|---|---|
  | History Toronto | 13 | 25 |
  | The Opera House | 6 | 28 |
  | Lee's Palace | 5 | 27 |
  | The Mod Club | 4 | 38 |

  Neither genre nor venue separates them, so a "going out" chip would be a guess, wrong
  often enough to be noticed. **M4.4's own sourcing can do it properly**, because a
  club-night source knows what it is; Ticketmaster never will.
- **The chips and the publisher's category cap are different taxonomies** (measured,
  after the community pass). The chips are what a reader browses by. The cap is a
  monotony guard and needs the finest honest split it can get. They are tempting to
  merge and **merging them is not free**: folding every kind of Music into one bucket
  takes the three upcoming weeks from **23 / 16 / 15 published to 6 / 6 / 6**. So the
  cap keeps its own vocabulary, a stored chip value is translated into it
  (`capBucket`), and the two are changed independently. The cap's concerts/clubs split
  rests on the same unreliable Dance/Electronic proxy as above — it is guarding against
  a distinction it cannot reliably make, which is worth revisiting when M4.4 brings a
  source that knows.
- **`create or replace` on a function somebody has already replaced is a silent
  revert** (Claude, publishing the community list — a bug I caused and found). Adding
  the entry states I rewrote `public_gathering` by copying the definition from
  `m2_1_public_visibility`, which `m2_1_venue_maps` had already superseded. The
  statement did exactly what it says and put the older body back, and four things went
  quietly at once:
  - `map_key` and `map_ready` vanished, so `isReady()` was false everywhere and **every
    crowd page on the site fell back to the schematic** — the real Mapbox picture M2.1
    was built for was gone, ticketed pages included;
  - `timezone` became `city_timezone`, which nothing reads;
  - spots lost their `active` filter and their `sort_order` ordering;
  - counts were rebuilt by hand with three fields, dropping women/men/other, so the
    **gender-mix chip (V3, Q3) had nothing to render**.

  **Nothing caught it.** The typecheck passes because the function returns `jsonb`;
  the unit tests do not call it; the policy harness asks what a visitor may *see*, and
  every one of these was a key that simply stopped being there rather than a row that
  leaked. It showed the instant somebody loaded a page and the map was a drawing.
  **The rule: before replacing a database function, read the live definition** — `\sf`
  or the last migration that touched it — never the migration that first created it.
  And a jsonb-returning function needs a test that names the keys its readers expect,
  which is the gap M2.3 should close while it is in there.
- **The convening is an arena solution applied to everything** (Alex, walking the
  community pages — **rethink, nothing built**). At Gorillaz you are inside a crowd of
  18,000 and cannot find anyone, so a crew has to convene somewhere else first. At a
  run club you arrive and twelve people are standing there: **the gathering is the
  meeting point**, and sending them to a cafe 200 m away to meet before walking to a
  thing they would have walked to anyway invents a step nobody wants.
  **The reveal is identical at both ends — commit, see who committed. The convening is
  not.** The spot poll is the arena's answer, and it has been applied to every
  gathering because until today every gathering was an arena.
  This also explains why the community pages feel off, and why the research pass
  gathered three spots for gatherings that need none.
- **Community gatherings do not need meeting spots** (Alex, same walk). A consequence
  of the above, and the reason the first pass produced spots nobody will use.
- **Spots may belong to a place, not to a venue** (Alex, same walk — costed below,
  not built). Nadege is near Trinity Bellwoods whether or not a run club exists, and
  any gathering in that area could meet there. Today `meeting_spots.venue_id` is
  `not null references venues`, so a spot is owned by exactly one venue and the same
  cafe beside two venues is two rows with two sets of tallies.
- **How a crew convenes is a property of the gathering, decided now** (Alex, after
  walking the community pages; built in M3.3). Three values on `gatherings`:
  - **`at_the_gathering`** — no spot poll. The crew card reads "find each other at the
    start". The crew still forms, the reveal still happens, the confirmation afterwards
    still happens; only the pre-meet disappears.
  - **`a_spot_first`** — today's poll, for arenas and anywhere 18,000 people make
    finding each other the problem.
  - **`after`** — the spot poll runs against the **effective end** rather than the
    start. This is what Frontrunners already does with coffee afterwards, and it is the
    one that is an honest shape for small gatherings rather than a subtraction from the
    arena's.

  **Defaults: `at_the_gathering` for Community, `a_spot_first` for Events**, both
  overridable — which follows the source split and needs no per-gathering judgement.
  **Why not "make the poll optional":** that leaves the arena assumption in place and
  asks Alex to switch it off forty times (his words, and the argument that settled it).
  **Why decide it now rather than when A10 is drawn:** the machinery is identical
  either way — crew, members, thread, confirmation — so allowing for it costs two to
  four hours inside M3.3, where unpicking screens drawn around a poll that is not
  always there costs considerably more. **Deciding late is the expensive version.**
- **Fortnightly and monthly, in the generator** (Alex, before the wider research
  pass). Monthly reads the pattern off the first date — which weekday, and which one
  of it — and **a date in the last seven days of its month is "last", not "fourth"**,
  because that is what "last Sunday of the month" means and a fourth-Sunday reading is
  a week early in any five-Sunday month. Verified: 27 Sep → 25 Oct → 29 Nov → 27 Dec →
  31 Jan → 28 Feb. Still a generator, still no recurrence in the schema.
- **Registering elsewhere is a line on the page; capacity is a publishing rule**
  (Alex, before the wider community pass). Two problems that arrived together and are
  opposites.
  - **Registration: still pinnable, with the line above the button.** "Pin in" means
    *I am going* — a statement about the person, not a claim about availability — so
    somebody who has registered with the ride club is telling the truth. What would
    have been dishonest is letting them find out afterwards. `signup_url` and
    `signup_required`; the notice sits above the call to action because it is a
    precondition, not a footnote.
  - **Capacity: a room too small is a page the product cannot serve.** Not a caveat.
    Crews open at five opted in and §7 expects opt-in at **about half of pinners**, so
    five opted in needs roughly **ten pinners — and a room that cannot hold ten cannot
    produce ten at any conversion rate whatsoever.** That is arithmetic, not a
    forecast. A birding walk with three places would promise a crew that can never
    form.
  - **Why ten and not five** (Alex's question, and he was right to ask): at five, every
    single attendee would have to pin *and* opt in, which will never happen —
    technically possible and practically dead. **Ten is where reasoning stops and
    evidence has to start**: below it is arithmetically impossible, above it is a guess
    about how many attendees ever become pinners, which nothing yet knows. It is
    `cities.min_capacity` rather than a constant for exactly that reason, so it moves
    with evidence instead of argument.
  - **What would justify moving it, so whoever revisits this knows** (Alex): real
    opt-in data, not an opinion. Specifically — the §7 figure this is derived from is
    *opt-in ≥ 50% of pinners*. If the first crowds show opt-in running well above half,
    the floor can come down, because fewer pinners would be needed for five to opt in.
    If they show attendance-to-pin conversion, the floor can rise on evidence instead
    of on the guess that is currently being refused. **Until one of those numbers
    exists, ten is not a preference to be argued with — it is the point where the
    arithmetic runs out.**
  - **Places remaining is deliberately not modelled.** "3 spaces left" is true for an
    hour and then it is a lie on a page we control — the same mistake as storing
    somebody else's opening hours. Capacity is a fact about the room; remaining is a
    fact about right now, and we cannot keep it.
  - **The known edge, named so it is recognised rather than rediscovered** (Alex, on
    entering the wider list). The Toronto Ornithological Club walk at James Gardens has
    a capacity of **15**, which clears the floor of 10 — and had **three places left**
    when the research ran. The rule works exactly as designed and still produces a page
    for a walk that is probably full. That is the cost of choosing capacity over
    remaining, accepted deliberately: the alternative is a number on our page that goes
    stale in an hour. It is published as the evidence. **When it bites, this is the
    argument, already had** — the fix is not to start modelling remaining, it is either
    a link out to the organiser's own count or not publishing gatherings that register
    externally at all.
  - A mark still outranks it, like every other automatic rule, and Alex can publish a
    small room by hand.
- **A series whose venue changes is a series only in name** (Alex, on the ride club's
  rotating start points). Toronto Bike Network starts somewhere different every week —
  Woodbine Beach, then Victoria Park, then Finch, then High Park. Those are **different
  gatherings that share a name**: different venue, different neighbourhood, different
  people within reach. They are entered separately, and the generator gets **no
  per-occurrence venue override**, because the override would then be used for things
  that ought to be one series. It is also another argument against ever making
  recurrence a first-class concept.
- **The Community chips, and when a chip earns its place** (Alex, after the wider
  community pass). `taking_part` was one chip holding everything — 28 of 31 — which
  is a chip row that does nothing. It splits into **games, cycling, running,
  outdoors**, alongside **markets & street**. Events is unchanged: live music, sport,
  comedy.
  - **Running and cycling stay apart** although they look alike, because the numbers
    say they behave oppositely: running is **4 gatherings, 59 rows, 2 venues** — clubs
    meeting constantly in two places — and cycling is **5 gatherings, 13 rows, 8
    venues**, a different place every time. One chip would hide both facts. Somebody
    filtering "running" wants a fixture near them; somebody filtering "cycling" is
    choosing a Saturday out.
  - **A chip needs three gatherings and two venues**, and the second test exists
    because the first one alone was wrong. My original rule was three *venues*, which
    Alex accepted — and it would have **hidden running**, the busiest chip after games,
    for meeting at only two places. Constant fixtures in two places are exactly what a
    run-club filter is for. The pair of tests asks the real question: **are there three
    things to choose between, in more than one place?**
  - **Making** (2 gatherings) and **reading & talking** (2 gatherings, 1 venue) get no
    chip yet. Filtering to reading showed Port Union Library or nothing. Both are
    library programmes and the libraries are where M4.4 starts, so both may earn one.
  - Below the bar nothing disappears: unfiltered is the default, and only a chip can
    hide a row.
  - **A seed row carries no chip.** The re-tagging caught `[TEST] Pride Trivia Night`
    on a name match; seed rows are invisible to every visitor anyway (V18), but a
    category on one is a fact about nothing.
- **One button on every crowd page: "Pin in — I'm going"** (Alex, after the M2.2
  walk). **Supersedes** "Pin-in button for free events" (M1.2), which gave ticketed
  gatherings "Pin in — I've got a ticket", and the copy M2.1 shipped with it. The old
  entries stay above rather than being edited away: the reasoning held for a product
  where every gathering was ticketed, and what changed is the world, not the argument.
  **Why one button:** a pin is a statement about *you* — I am going to this. It is not
  a claim about how you got in and should not change with how you paid. Varying it
  made the button harder to recognise down a list and put a transaction where a
  decision belongs. It is the same argument that kept the price *out* of the button:
  the price and the registration line are facts, and the button is the commitment.
  **The registration line sits above it, the cost line beneath it.**
- **A ticketed gathering says "Ticketed", not nothing** (Claude's call, Alex asked).
  With the button no longer saying it, a ticketed page would have had no cost line at
  all — and **a blank where "Free" sits on the next card reads as free to anyone
  scanning**, which is the trap already refused for an unknown door price. Every entry
  state now has a line, so none is recognised only by its silence; there is a unit
  test saying exactly that.
  **On W1 it is suppressed**, because a "Ticketed" tag on two hundred rows tells a
  reader nothing — unless the gathering carries a note worth reading, like "tickets
  are sold per table".

### Decided in Phase 2 M2.3

- **A chip is set once, at draft, and never overwritten** (Alex, M2.3). Every
  Ticketmaster gathering now carries the chip its own listing implies — Music / * →
  Music, Sports / * → Sport, Arts & Theatre / Comedy → Comedy, everything else nothing —
  written when the draft is created and **only where the column is null**. So an edit in
  the admin is final, and a genre Ticketmaster changes later never silently re-tags a
  published gathering. Null stays a real answer: unclassified, and on every unfiltered
  list, because unfiltered is the default and only a chip can hide a row.
  **The rule lives in the database** (`public.chip_category`), called by both things
  that need it — the nightly import for every new draft, and the one-off backfill — so
  there is no second copy in the Worker to drift away from it. Harness P66.
- **"Music", not "Live music"** (Alex, M2.3). Fifteen of the 39 published Events rows
  are Dance/Electronic club nights, and a DJ set is not live music. The feed cannot tell
  a DJ night from a gig (above, "No 'going out' chip"), so the honest move is the wider
  word rather than a chip claiming a distinction we cannot make. The stored value stays
  `live_music`: an identifier is not copy, and changing a label is one line in
  `packages/shared`.
- **A chip is counted from the rows on the page, not from a table** (Claude, M2.3,
  within Alex's rule). The bar is unchanged — three gatherings at two venues — but it is
  applied to the week and tab being shown, before any chip is applied. Two properties
  follow, and both are the point: **no chip can filter to an empty page**, and **no chip
  advertises an absence**. A hand-typed `?c=` value that did not earn a chip is dropped
  rather than honoured, for the same reason.
  A consequence worth stating: a category is offered in whichever tab has the rows for
  it. An open mic entered by hand is Community *and* is music, and three of them in two
  places should put a Music chip on Community. The `tab` field in `CATEGORIES` is where
  a chip is expected to live and the order it appears in, not a gate.
- **Every chip selected is not the same as no chips selected** (Claude, M2.3). They look
  identical and are not: unfiltered also shows the rows nobody has classified. The first
  version collapsed one into the other and would have quietly added back rows a reader
  had filtered out.
- **The two tabs are two paths** — `/` and `/community` (Claude's call, M2.3; Alex left
  it to me). "pind.social/community" is a link worth pasting into a run-club thread on
  its own, and `/` stays the shortest thing to paste anywhere else. Chips ride as
  `?c=games,running` on either, and **the chips do not follow you across tabs**: they
  are counted per tab, so carrying "Running" into Events would filter for something that
  tab does not have.
- **Both tabs are always shown, even when one is empty this week** (Claude, M2.3). They
  are the shape of the page, not a result of the data. Hiding one would move everything
  else depending on what Toronto happened to have on, and a reader who came for the run
  clubs would find no way to ask for them. An empty tab gets an invitation and a line
  saying what the other tab has that week.
- **A week at a time, with a pager** (Alex, M2.3). At fifty a week the whole published
  horizon is 112 rows today and over 200 once the publisher is full, which is 60 KB of
  HTML on a page with a one-second budget. **In Alex's words:** "Option 2 puts 60 KB of
  HTML on a page with a one-second budget, and option 3 hides most of the list behind a
  tap on the page that exists to show someone the city." A `?from=` in the past, or that
  is not a date, opens on this week rather than on a week that has been — a link kept in
  a Reddit thread should not open on gatherings that have happened.
- **The cap reads the listing's own classification; the stored chip is the fallback**
  (Claude, M2.3 — measured, and the reversal of what it was). Until M2.3 only
  hand-entered rows had a stored category, so "stored wins" and "classification wins"
  were the same rule on different rows. Filling the chip in for every Ticketmaster row
  made them different, and the old precedence folded all 189 music candidates into one
  bucket — losing the club-night-versus-rock-show split the cap exists for.
  Measured on the real queue the night it was filled:

  | precedence | published tonight | the three weeks end at |
  |---|---|---|
  | stored chip first (as it was) | **0** | 4 / 48 / 30 |
  | classification first (now) | **12** | 4 / 50 / 40 |

  **This is the `FOLD_THRESHOLD` shape again**: a data improvement that silently
  switches off a rule, with every line of code still looking right. `CAP_BUCKET` now
  names all eight chip values too — the version that still said `taking_part` after that
  split into four let unlisted values fall through `?? stored` and quietly become cap
  buckets of their own, each with its own allowance.
- **The five Community chips deliberately do not share one cap bucket** (Claude, M2.3;
  measured). Folding them changes nothing today — identical weeks, identical refusals —
  and it would sit Community permanently at or above its 40% share, since 21 of the 50
  rows in the week of 21 September are community. **A guard that fires in normal weather
  teaches the reader to ignore it**, which is Alex's own rule about the watchdog, applied
  to the cap.
- **The map's zoom is a property of the venue, chosen from its own spots** (Alex, M2.3:
  "adaptive zoom first, since it treats the cause"). At a fixed zoom 16 one frame covers
  about 1.3 km in a city where every spot is inside 500 m, so three spots a two-minute
  walk apart landed inside one label's width of each other — measured: of the six venues
  with more than one spot, **three overlap**, and Snakes & Lattes College has three
  inside a box 23% of the picture wide. The picture now zooms in as far as it can while
  every spot that fits at the wide frame still has room. Zoom 16 still decides **what is
  on the map at all**, so nothing changes about a spot being listed as further out, and
  zooming in never adds a spot, so the choice cannot oscillate.
  - **It must be the venue's spots, not the gathering's poll**, or two gatherings at one
    venue would want two different pictures and "one Mapbox image per venue, ever"
    becomes one per gathering. `public_gathering` returns the venue's active spot
    coordinates for exactly this.
  - **The zoom is part of the image's key**, like the coordinates and the renderer
    version, so approving a spot that moves the zoom mints a new immutable URL and
    nothing stale can be served.
  - **"Still inside the frame" was the wrong test for zooming in**, found on the
    deployed page: it chose zoom 18 for Snakes & Lattes and put two of three dots at 6%
    and 96% across, clipped at phone width. Being drawn at all and being drawn with room
    are different questions, and they now have different margins.
- **A spot is a numbered card, and the map is the way into it** (Alex; decisions Part 5,
  "A spot is a card, not a maps link" — the interaction half, built in M2.3). The dot
  used to carry the spot's name, its walking minutes and a Directions link in a box, and
  the box *was* the interaction: tapping it left the site for Google Maps. Now the map
  answers "how far, and which way" with numbered dots, and the cards under it answer
  "what, and when", with the walking directions link inside. It is a plain anchor —
  no JavaScript, and it works with a keyboard.
  - **Adaptive zoom alone was not enough**, which is why the labels went: even at the
    zoom chosen, Snakes & Lattes' closest pair is 14% apart against a label 19.5% wide,
    and three label boxes fill a phone-width picture at any zoom.
  - **Only the spots on the picture are numbered, and consecutively.** The first deploy
    showed dots 1 and 3, with 2 being a two-kilometre walk away and not on the map,
    which leaves a reader hunting for a number that is not there. An off-frame spot
    keeps its card and says where it is instead.
  - **What a card holds is only what we honestly know** — the name, what it is where
    somebody has written it, the walk, the meet time, the link. What the place is like,
    and whether six can get a table, arrive with the manual pass (M5.2). An empty field
    prints nothing rather than something guessed.
- **An uploaded map override carries no markers** (Claude, M2.3). It is somebody else's
  picture at a scale we do not know, so our coordinates mean nothing over it and a dot
  200 m out is worse than no dot. Its spots appear in the cards like everyone else's.
- **A Worker route that is not in `run_worker_first` never runs** (found in M2.3).
  `/community` came back as the Expo app's own `index.html` with a 200 — the
  single-page fallback — so a missing route looked like a working page of the wrong app
  rather than like a 404, and Cloudflare then cached it. It is the same lesson as M2.1's
  injected beacon one layer down: **the deployed URL is the only thing that can tell you
  what a route does.** Adding a public page means adding it to `wrangler.jsonc` and then
  fetching it.
- **Comedy is refused by the scoring, and the admin has to say so** (Alex, M2.3, on the
  finding). A chip appears only where something can fill it, which correctly hides
  Comedy — and thereby hides the fact that **51 comedy listings have never produced a
  single published gathering**, because the AI scores stand-up like seated theatre:
  25–60 against a floor of 60. **In Alex's words:** "That's a scoring problem, not a chip
  problem — and it's the same shape as FOLD_THRESHOLD: a number that looks right and
  quietly excludes things. I'd rather comedy earned its chip than have it hidden
  correctly." The Publishing panel now prints, for every category, whether its chip is
  live, whether it is below the bar, or how many drafts are waiting and the best score
  they have against the floor. **Fixing the rubric is a separate, measured pass** — what
  it involves is in spec §6, M2.3.

### After the M2.3 walk (Alex, on the phone)

- **A visitor must never be the thing that fetches the map** (Alex: "the map doesn't
  load consistently; I often have to refresh before it appears"). Diagnosed and
  measured: **29 of the 37 venues behind a published gathering had no picture at their
  current key**, so the first view of each of those pages showed the schematic — or
  nothing at all, at the 24 venues with no spots to draw one from. The second view
  showed the real map, which is why it looked intermittent rather than broken.
  - **The cause is not a race.** M2.1 built the fetch as a safety net — the page falls
    back and `waitUntil` renders the picture for whoever comes next — and it had quietly
    become *the mechanism*, because nothing else ever rendered anything. M2.3 made it
    visible rather than causing it: putting the zoom into the key retired every existing
    render at once, so every venue needed a new picture and every venue's first visitor
    paid for it. The orphaned `-v1` keys are still in `venue_map_renders`, recorded ok,
    for pictures nothing asks for any more.
  - **So the nightly run renders them**, immediately after publishing, because
    publishing is what creates a page a stranger can open. The fallback stays as a net.
    Mapbox requests still scale with venues and never with traffic — tens, ever — and
    the pass is bounded per night, reports what it did in the run summary, and counts
    whatever is left as missing rather than dropping it.
  - **The admin now says it out loud, and says the right thing.** "Never fetched" leaves
    no render record at all, so it was neither "ready" nor "failing" and read as fine —
    unset is a different state from broken (CLAUDE.md). Worse, the venue list called a
    venue "ready" if it had *ever* rendered anything, so a venue whose key had moved on
    read ready while its crowd page asked for an image that answered 404. **A status
    computed against the wrong fact reads as correct while being wrong**, which is the
    M2.2 venue-cap line again.
  - **Two smaller defects found on the way**, both of which turned an ordinary event
    into a missing map:
    - the image route **recomputed the zoom** from its own read of the venue's spots and
      compared keys, so a transient failure reading them, or a spot approved in the
      seconds between the page rendering and the browser asking for the image, produced
      a 404 for a picture that existed and was correct for the markers drawn over it. It
      now checks the coordinate half of the key against the venue's current coordinates
      — the safety property, which is why the URL is content-addressed — and the rest
      against the render record, which is the fact;
    - the spots read **swallowed its error**, so a failed read meant "no spots", which
      means zoom 16, which means a different key. Null now means "we do not know" and
      the caller declines to guess.
  - **Which venues, asked of the one door.** Both new passes first asked the database
    with a service-key filter — published, not withdrawn, not seeded, carrying a slug —
    which *looked* identical to the public definition and was not: a gathering Alex
    unpublished keeps its slug (M2.2, "once public, only Alex brings it back"), so
    Scotiabank Arena was counted as a venue needing a map for a page nobody can open.
    They now read `public_gatherings` through the anon key, as a visitor, and let RLS
    answer; the service key then fetches the operational detail for exactly those
    venues. **The same hole caught me twice in one milestone** — the admin's chip panel
    had it too — which is the argument for H11 being about more than policies: any
    second copy of "what is public" drifts.
- **What should be in the back button** (Alex: "moving between tabs, chips and crowd
  pages, back doesn't always go where I expect").
  - **The tab and the chips replace the current history entry.** They are
    query-parameter state on one page, not places you went, so four chip taps left four
    entries and "back" walked through a filter state nobody was trying to return to.
    The whole visit to the list is now one entry.
  - **The pager and the cards push.** Next week is somewhere else, and so is a crowd
    page. Back from a crowd page lands on the list exactly as it was, chips and week
    included, because the URL carries all of it.
  - **The map dots no longer push either.** Each `#spot-N` was a history entry, so after
    tapping three dots "back" appeared to do nothing — it was undoing a hash change on
    the same page.
  - **The accepted cost, stated:** because the chips replace, pressing back from a
    filtered list leaves for wherever the visitor arrived from rather than stepping back
    to the unfiltered list. That is the trade Alex asked for; the alternative (the first
    filter pushes, later ones replace) is a state machine in a page that has none.
  - It is 247 bytes of JavaScript on W1 and it is progressive: with JavaScript off every
    control is still an ordinary link that works, it simply also leaves an entry.
    Modifier and middle clicks are left alone, so "open in a new tab" still works.
- **The chip names are not settled** (Alex, M2.3 walk — **owed, nothing to build now**).
  "Community" as a tab name, and cycling and running as separate chips, may not be how a
  reader would divide this. There might be a "clubs" or a "wellness" shape that reads
  better than activity-by-activity.
  **What must survive the rethink, because it was measured:** running is 4 gatherings,
  59 dated rows, 2 venues — clubs meeting constantly in two places — and cycling is 5
  gatherings, 13 rows, 8 venues, a different place every Saturday. **They look alike and
  behave oppositely**, so one chip over both would hide both facts: somebody filtering
  "running" wants a fixture near them, somebody filtering "cycling" is choosing a day
  out. Any renaming has to keep that distinction available even if the words change.
  Cheap to change either way: a chip's label is copy in `packages/shared`, and only the
  stored value would need a migration.
- **The comedy rubric, measured before and after** (Alex, M2.3 walk: "measured
  before-and-after, not a prompt tweak"). Two edits to `SCORING_SYSTEM`: stand-up joins
  the "people come in ones and twos" group rather than the seated-theatre one, and it is
  named as **not** subject to the seated-theatre cap — while panel talks, readings,
  literary events and anything billed "in conversation" are named as capped at 35
  whatever a ticketing site files them under. Run over all 48 comedy drafts in the queue
  plus 17 controls, each set scored twice — once with the current prompt, to measure the
  noise, and once with the candidate:

  | | stored today | current prompt, run again | candidate |
  |---|---|---|---|
  | comedy (48) median | 35 | 40 | **65** |
  | comedy at or over the floor of 60 | 3 | 4 | **32** |
  | theatre / classical / opera (8) | 15–30 | 22–32 | **25–35, still capped** |
  | Jaipur Literature Festival | 32 | 35 | **35** |

  The literature festival is the one Alex named, and the candidate's own reason for it
  is *"In-conversation literary event, capped despite comedian guest and decent theatre
  crowd"* — it holds.
  **The noise floor is worth writing down:** re-running the *same* prompt moved
  individual rows by 5 to 15 points and lifted one extra comedy show over the floor. So
  this is a distribution result, not a per-row promise, and any future rubric change
  should be judged the same way — twice, with a control set.
  **Shipped with its re-score, in one commit** (Alex: "new drafts scored generously
  while the existing 51 aren't is a worse state than either"). Only new drafts are
  scored by the nightly run, so a rubric change without a re-score leaves the publisher
  ranking two wordings against each other under one floor. As applied: all 48 comedy
  drafts re-scored, median **35 → 60**, **3 → 28 at or over the floor**; the literature
  festival held at 35; theatre, classical and opera were not re-scored and did not move
  in the controls. `scripts/rescore.ts` does it, **dry by default and `--write` to
  save**, because a score is what decides whether a stranger ever sees a gathering.
  Whole exercise: **$0.26**.
  **The general rule this establishes:** a change to a rubric or a threshold is judged
  by running it twice with a control set — once with the current wording to find the
  noise floor — and it ships together with the re-score of whatever it has already
  judged. "It reads better" is not evidence, and neither is a single run.
- **Where the map's interactivity goes from here** (Alex asked; costed, nothing built).
  Filed against the city map already being **Protomaps on R2 + MapLibre, in the app**
  (decisions, "When it comes, half the decision is already made"), because that decides
  most of this.
  1. **The pipeline is the shared cost, and it belongs to the city map.** A Toronto
     vector extract as a `.pmtiles` file in R2, served through a Worker route that
     answers HTTP range requests, with the glyphs and sprite in the same bucket so
     nothing loads from a third-party host. **No per-load billing and no egress fee**,
     against Mapbox GL's $5 per 1,000 loads past the free tier, and no API key in any
     page. Roughly **6–12 hours** all in, and every hour of it is reused by the deferred
     city map and by A8.
  2. **Real pan and zoom belongs in the app (A8/A10), not on W2.** The app is already a
     bundle, already has a session, and has no one-second budget inside a Reddit tab.
     Once the pipeline exists this is a MapLibre component with the venue centred and
     its spots as markers: **3–6 hours**, inside M3.2's own map work rather than on top
     of it.
  3. **W2 keeps the static image as its default, for a measured reason.** MapLibre GL JS
     is about 200 KB gzipped before a single tile, against a crowd page that is **9 KB
     of HTML and a 30 KB picture today**. That is twenty times the page, on the surface
     whose whole job is opening in a second inside somebody else's browser.
  4. **What W2 can have cheaply, in rising order of cost:**
     - **"Open in Maps" for the venue as well as each spot** — the phone's own map app
       is a genuinely interactive map, and it is a link. Minutes.
     - **Two or three pre-rendered zooms and a no-JavaScript switch between them.** The
       picture is already content-addressed per zoom, so this is mostly bookkeeping:
       three renders per venue instead of one, a couple of links, no new dependencies,
       no budget change. **1–2 hours.**
     - **A real map behind a tap** — the static image stays the default and MapLibre
       loads only for the visitor who asks for it, from our own R2. The default page
       costs nothing, the person who wanted a map pays for it, and it needs the pipeline
       from (1) plus **2–4 hours** and a measured check inside a Reddit in-app browser,
       which is where heavy JavaScript maps go wrong.
  **The recommendation:** nothing on W2 now; when M3.2 builds A8, build the pipeline for
  it rather than a one-off; then W2's zoom switch and, if it is still wanted, the
  behind-a-tap map. The order matters because every step after the first is cheap only
  once the pipeline exists.
- **One definition of public, and a test that fails if anyone hand-rolls a lookalike**
  (Alex, after the walk: "is there a way to make it structurally hard?"). Yes, and it
  was cheap. Two of M2.3's four map defects were a service-key filter that read exactly
  like the real rule —
  `.not("slug","is",null).is("withdrawn_at",null).eq("is_seed",false)` — and is not it,
  because an unpublished gathering keeps its slug.
  - **`publicVenueIds()` joins `crowds()` in `src/public/data.ts`**, the door module, so
    the question "which venues can a visitor reach" has one answer and a name. The rule
    in one line: *a server-side job that needs to know what is public asks the door, as
    a visitor, through the anon key, and lets RLS answer* — the service key is for the
    operational detail behind those rows, never for a second opinion about visibility.
  - **`tests/unit/door.test.ts` scans every Worker source file** and fails if those
    PostgREST spellings appear outside the door module, naming the file and pointing at
    the helper. It was checked by reintroducing the bug: the test goes red.
  - What it deliberately does not ban: reading `is_seed` on a single row already in
    hand (the map routes check the venue they were asked about), or the publisher
    counting published rows for a week's arithmetic. Those are different questions.
  - It is a grep in a unit test rather than a type, which is the honest level for a repo
    with no build step — a type would need the PostgREST builder wrapped, which is more
    machinery than the mistake is worth.
- **"Open in Maps" for the venue itself** (Alex: the cheapest thing on the
  interactivity list and the one he would use). Beside the figure's caption, on all
  three versions of it — the real picture, the schematic and an uploaded override. It is
  one link; the phone's own map app is a real interactive map that pans, zooms, searches
  and routes, against roughly 200 KB of JavaScript for a map library on a 9 KB page.
  Coordinates rather than a name, because a name search lands on the wrong branch of a
  chain, and the venue's coordinates are what the whole picture is drawn from. On iOS
  the same small script that rewrites the spot links sends this one to Apple Maps.
  Measured cost: **180 bytes**.

### Is that run club still a run club? — the liveness check (M2.3b)

Alex chose this over the W2 zoom switch after the M2.3 walk: "188 rows running to
mid-November with nothing re-checking them is a live problem, and a map you can't zoom
isn't. A defunct run club on the site costs more than any amount of map polish." The
real horizon turned out to be worse than either of us said — **the generator had written
occurrences to 31 December**, three and a half months out.

- **The cheap version does not work, and the numbers say so.** All 28 series' pages were
  fetched on 20 September: **27 answered 200 and not one was gone**, so "is the page
  alive" carries almost no information. Two things kill a deterministic check outright:
  - **four of the 27 name no future date at all** — Running Rats and all three
    Frontrunners runs say "every Tuesday, 6:30pm" and nothing else. A "does it name a
    date" rule would have flagged four live run clubs in its first week, which is the
    guard-fires-in-normal-weather failure for the third time in one milestone;
  - **a page is not a series**: seven series share one 582 KB Snakes & Lattes page, five
    share `tbn.ca`, three share the same 519 page. Keyword or date matching on a shared
    page says nothing about one game night.
  So the check **reads the page and asks one narrow question**: does this page still say
  this gathering happens, how often does it say, and what is the furthest future date it
  names. Deliberately the smallest slice of M4.4's extraction, measured early against 28
  pages whose answers are already known (`docs/m4.4-brief.md`).
- **The lifecycle, confirmed before it was built.** Per series: **unverified** (never
  read) → **confirmed** (the last read found it, with the horizon it named, which may be
  null) → **doubtful** (the page is gone — unambiguous, on the first read — or two
  consecutive good reads did not find it) → **settled** (Alex looked and said leave it),
  with **unverifiable** off to one side for a page that cannot be read at all. Only a
  read moves it.
  - **"No evidence is not evidence" is the rule the design turns on** (Alex). A page that
    times out, blocks us, or simply does not say is `unverifiable`, and it **never**
    accumulates towards doubt however many times it happens. The model's own "unclear"
    answer maps here too, not to absence — which is what protects those four run clubs.
    The admin says the two things in **visibly different sentences**, from one function
    so they cannot drift apart per surface: *"Its page loaded, and did not mention this
    gathering"* against *"We cannot tell from this page… which is not the same as the
    gathering having stopped."*
  - **Nothing is ever withdrawn or unpublished by a machine.** Withdrawing keeps the
    pins and can be undone; **unpublishing cannot be undone by any automatic run**,
    because the slug is already minted and `slug is null` is the re-publish guard (M2.2)
    — so the worse of the two is also the irreversible one. The check's loudest possible
    output is a line in the admin.
  - **"I looked, leave it" clears it**, stamps who and when, and shows the note beside
    the series, because **a flag that cannot be cleared becomes a flag nobody reads**
    (Alex). A settling does not silence the next change: anything that strikes afterwards
    is a fresh doubt and says so.
- **The first full pass, measured:** 28 series read, **27 confirmed, 1 unreadable
  (Kensington Market's page would not load), and not one false absence.** Cost **$0.42
  for all 28** — about 1.5 cents a page — so four a night is six cents a day. The four
  no-date pages confirmed exactly as designed, each with its cadence in the page's own
  words ("Tuesdays and Thursdays @ 6:15pm", "every Friday from 4-11 PM").
- **Its own cron, run row and budget line** (Alex). 13:00 UTC, four series a night, so
  all 28 come round weekly; a separate `community_check_runs` table with its own lock, so
  neither job can report the other as busy; and the credential check sits *inside* the
  try, after the run row is opened, so a night that fails on a missing key leaves a
  failed run behind (M2.2's founding rule).
  - **And `admin_ai_spend_today` now sums both tables.** It read `import_runs` only, so
    **any AI spend outside that table was invisible to the daily cap** — M1.3b's cost
    blind spot, one table over, and the way a $3 cap quietly becomes a $6 day.
- **Eight weeks is the generator's horizon**, on the `cities` row rather than in code
  (`community_weeks`, replacing a guard that allowed a year from the first date).
  **Why eight:** it is the horizon the Ticketmaster import already looks over
  (`import_weeks`), so the product has one idea of how far ahead it looks rather than
  two; it is comfortably more than any of these pages actually confirms; and it is a
  setting because it is a judgement that should move with evidence. Measured **from
  today, not from the first date**, so a series starting in March does not inherit a
  year's licence.
  - **A cap without a top-up is a decay mechanism**, so the same page counts the other
    side: **seven of the 28 already have fewer than 21 days of dates left**. Nothing
    counted that before, which is the same shape as a venue whose map was never fetched —
    unset is a different state from broken.
  - **Nothing already published was touched.** An unconfirmed far date is not evidence of
    anything, and unpublishing 188 rows to tidy a horizon would have cost more than it
    bought (Alex: "lighting up most of the list on day one to tell me something I already
    know is the same mistake as the red 'short by'").
- **Two findings out of the first pass, neither a bug:**
  - **several pages name dates further ahead than we hold** — TBN's Sunday rides confirm
    to late October where our rows stop in September. That is the top-up signal the
    running-out count is for, and it is the first evidence that a source can *extend* a
    series as well as end it.
  - **one horizon looks too good:** College Social Game Night came back confirmed
    through September **2027**. Harmless today, because nothing reads
    `confirmed_through` except the admin, but it is the kind of number that would quietly
    silence a rule later. Worth a sanity ceiling when anything starts depending on it.
- **The gap, stated rather than left implied.** The import's watchdog is a pg_cron job in
  Postgres, because a Worker cannot report its own cron being dead (Alex, M2.2) — and it
  watches the import, not this. The Community page says loudly when no run has finished
  in 48 hours, which is the half that answers somebody who looks; **the half that reaches
  out does not cover this job yet**, and generalising M2.2's machinery to N jobs is a
  refactor rather than a copy. The difference in urgency is real: a missed import means
  the city's list stops refreshing, a missed check means a series is re-read a few days
  late.

- **The threshold is our mechanic, not the reader's reason** (Alex, closing M2.3 — and
  he had never liked the old line). "Crews open at 5" describes a rule somebody is
  waiting on. What a reader came for is to see who else is going, so **the number never
  leads on any surface**:
  - **W2, before pinning, is headed "Who else is going?"** with the counts under it as
    the answer, and `THRESHOLD_EXPLANATION` — still the fixed §5 sentence, unchanged —
    as a quiet line beneath them. "Who else is going?" rather than "See who's going"
    for two reasons: the page's own description already reads "See who's going, meet
    them there.", so the heading would have restated the tagline, and on a page about
    one gathering the question is the sentence already in the reader's head.
  - **A card on W1 says what is true**: "3 pinned", and "crews forming" only when they
    are. A row short of five now says nothing about five — two hundred rows all reading
    "crews open at 5" was the rule being repeated at a reader rather than anything about
    that gathering.
  - **The pinned page leads with "Find your crew"** — **superseded 28 Sept: A9 leads with the room** (Alex; recorded here for A9/A10 in
    M3.3), where forming one is genuinely the next action rather than a state to wait
    for. This is the screen decision the earlier note predicted would cost nothing in
    the data layer: `private.can_see_at` never mentions five, so the reciprocal list
    already works at two, and only crews opening and the gender-mix chip are gated at
    the threshold (V3, Q3).
  - The sentence itself stays fixed copy. It is where it belongs — underneath, in
    smaller grey type — rather than rewritten, because the full copy pass with Tatiana
    is still owed (spec §5, "The voice").
- **A source can extend a series as well as end one, and that is cheap** (Alex asked, at
  the M2.3 close; **costed, not built**). The first liveness pass found TBN's Sunday
  rides confirmed into late October where our rows stop in September — the opposite of
  the problem the check was built for, on day one.
  - The shape: where a page's `confirmed_through` runs past our last occurrence, **top
    up by generating drafts** — never published rows — to the nearer of that date and
    the `community_weeks` horizon. Publishing stays where it is: the mark, the
    publisher, or Alex.
  - The one thing it needs that does not exist: **the cadence**, because there is
    deliberately no recurrence in the schema. It does not need storing — the spacing of
    the occurrences we already hold gives it away (seven days apart is weekly), and all
    28 were generated from a fixed cadence. Inferring it from the rows is both cheaper
    and safer than trusting `cadence_seen`, which is the page's prose.
  - **Two to three hours**, including a "top up" button next to the running-out count
    and its tests. It belongs with M4.4's daily run as a step, or stands alone whenever
    the running-out banner becomes annoying enough to act on.
- **A source claiming a year of horizon is not evidence** (Alex: "note it now rather
  than when something depends on it"). College Social Game Night came back confirmed
  through **September 2027**. Nothing reads `confirmed_through` today except the admin,
  so it is harmless — and it is exactly the kind of number that silences a rule later:
  a top-up that trusted it would generate a year of drafts, and a running-out check that
  trusted it would never fire. **So whatever first depends on that field clamps it** —
  to the city's own horizon plus a small margin — and treats anything beyond as "the
  page said something we are not going to act on". Noted in `readAnswer` where the field
  is parsed, which is where the clamp will go.
- **A search bar: settled in design, filed for M3.2** (Alex asked; his own rule was to
  file anything over an hour or two).
  - **It needs no client JavaScript at all**, which was the open question. A form with
    `method="get"` in the header is a navigation: the magnifying glass submits, the
    Worker renders `/search?q=…` with the same card renderer as W1. Nothing to hydrate,
    nothing to bundle, and it works with JavaScript off, which is the same property the
    chips have.
  - **One door, one predicate.** Search is `public_gatherings` with an optional query
    parameter rather than a third function — "on the public web" stays one definition
    (M2.1, H11), and `ilike` over name and venue is nothing at 235 rows or at ten
    thousand. About **two hours** with the route, the header, the empty state and its
    tests.
  - **Why M3.2 rather than now:** the app's crowds list (A5–A7) needs the same search,
    and the same door function serves both. Building it twice is the expensive order,
    and a search box on the web with no equivalent in the app reads as an oversight.
  - **What "no results" says, which was the real question.** Searching only published
    rows, and **saying plainly what the site is**: we publish a selection of what is on
    in Toronto each week, so most of it is not here. Then two things rather than a dead
    end — the nearest thing we *do* have (the same venue, or the same chip, or simply
    this week), and the suggest-a-gathering mailto with the query already in it.
  - **Rejected: searching the draft queue and offering to publish.** It is a different
    product, and the cost is not hours. Drafts are admin-only by policy (V12), so
    exposing them is a visibility change with harness cases and the M4.2 reviewer's
    attention — call it 6–10 hours plus a policy review. And it inverts the publisher:
    a stranger's search would drive what gets published, where **publishing selectively
    is the point** (decisions Part 5). "We know about it and chose not to show you" is
    also a worse sentence than "we show a selection".
  - **One question it raises, deliberately not answered:** whether to count the searches
    that find nothing. It would be the best possible input to publishing decisions —
    what a hundred people looked for and we did not have — and it is new data collection
    on a page that needs no account, so it belongs with the privacy policy in M4.1
    rather than smuggled in with a search box (Part 4, "Data deliberately not
    collected").
- **Lighthouse on W1 and W2: deliberately skipped, and moved to M3.2** (Alex, closing
  M2.3). Not an oversight and not a shortcut. Three reasons, his:
  1. **The byte measurements are more precise than the score.** Events with 26 cards is
     **9.0 KB against a 7.9 KB empty-page floor** — about 1.1 KB for the whole list —
     with two requests of ours and no image. There is no room in that for a surprise
     that a score would reveal.
  2. **The last Lighthouse run measured the wrong URL** and cost an hour chasing a bug
     that did not exist.
  3. **There is nothing on these pages for it to find.** No framework, no fonts, no
     images on W1, and 247 bytes of JavaScript. M3.2 is where that changes — the quick
     pin (A26) is a real Expo bundle, and M2.1 already measured that holding route at
     **828 KB and a score of 37** against the crowd page's 78 KB and 99. That is where
     a Lighthouse run and a full request list earn their hour, and M3.2's acceptance
     already asks for exactly that.

  **The rule this does not weaken:** load the page in a browser and list its requests.
  That is how M2.1 found the injected beacon and how M2.3 found `/community` serving the
  wrong app, and both were found with `curl` and a request list rather than with a score.
- **What a card says about its crowd, in three states** (Alex, closing M2.3 — taking the
  threshold out was right, and leaving "0 pinned" alone overshot: it reads as dead
  rather than as early).

  | state | the line |
  |---|---|
  | nobody yet | 0 pinned · be the first |
  | some, nobody open to meeting | 3 pinned |
  | some, with some open | 3 pinned · 1 open to meeting |
  | crews forming | 12 pinned · crews forming |

  - **The zero is never hidden.** "Be the first" alone would read better and say less;
    the digit stays, because small counts are shown, never hidden, including zero (H6,
    spec §2 W1), and the invitation sits beside it rather than instead of it. It is also
    the phrase A5–A7 already use for this state.
  - **"See who's going" is deliberately not on every row.** It was the obvious option
    and it has the same failure as the line it replaced: two hundred rows repeating one
    phrase is a slogan said at a reader, not a fact about that gathering — and the page
    already says it once, at the top. What a reader wants to know is whether there is
    anybody to meet, so the second clause is the open-to-meeting count where there is
    one. It differs on every row, which is the test a card line has to pass.
- **The mark top left, the wordmark top right** (Alex, closing M2.3), replacing the
  composed lockup in the corner. One anchor spanning the header, so there is one link
  home with one accessible name rather than two adjacent links to the same place. The
  composed lockup stays in the OG image, where it has a whole card to sit in the middle
  of — and it is still provisional and Tatiana's to change.

- **A line for the reader, and the grounding it depends on** (Alex, closing M2.3:
  "'Toronto Tempo vs New York Liberty' tells a reader nothing — is it basketball, is it
  a season opener, does any of it matter?"). Two passes, one shape, and the measurement
  came before the prose in both, as with the comedy rubric.
  - **The scoring line was never a candidate.** "Leafs home game: huge 19-35 crowd, lots
    of solo fans, bars all round the arena" is a note to an operator judging crowd
    quality, and no rewriting makes it a description. Alex said so before it could be
    tried.
  - **It is a grounding problem, not a prompt problem** (Alex, on the numbers). Asked for
    a reader-facing line from the facts we hold — name, venue, date, what it is filed
    under, what it costs — ten real rows came back **3 recognised of 10, with the "why"
    null for 9**, and the unrecognised ones restated their own titles ("a community
    knitting group at a public library"). The same community rows **with the organiser's
    page in the call** came back **4 of 4 with a real "why"**. So: **descriptions are
    only worth having where we are already fetching a source.**
  - **Community rides on the liveness read**, which already fetches each series' page
    weekly. A second, separate call rather than two jobs in one prompt — it costs the
    page's tokens twice, about 1.5 cents, and happens **once per series, ever**, because
    a line is set once. Keeping the safety-critical question ("has this stopped?") in a
    prompt that asks nothing else is worth two cents. **26 of 28 series described, 185 of
    188 occurrences, $0.69 for the pass.**
  - **Events was measured before it shipped**, because the community numbers do not
    transfer — an organiser's page is written by somebody who cares and a Ticketmaster
    row is a title and a venue. On 40 real published rows: **32 recognised (80%), at
    $0.0012 a row**, and the eight it declined were local DJ and support acts, which is
    exactly the right set to decline. That cleared Alex's bar ("if Events comes back
    mostly known: false, it is not worth the nightly cost").
  - **No line unless the source knew something** — the rule Alex cared about most. A
    `known: false` writes nothing, and a blank beats filler. On the published Events
    rows that is 39 of 47 described and 8 left blank; on W1 today, 25 of 26 cards carry
    a line and 18 of 18 do on Community.
  - **The stale guard, and what it caught.** The first real community pass produced
    "Registration required, 1 hour long, **17 spots remaining**". Places remaining is
    deliberately not modelled anywhere in this product — true for an hour, then a lie on
    a page we control — and a model reading an organiser's page picks it up every time.
    Both prompts forbid it and `src/blurb.ts` refuses it anyway, because **a rule that
    exists only in a prompt has no floor under it**. Then the guard's own first version
    was too wide and refused "Registration required (max 15 spots)", which is capacity —
    a fixed fact, and exactly what the prompts allow. Both halves are in the tests.
  - **A prompt change revisits what it has already written.** Fixing those rules meant
    clearing the 30 occurrences the old wording had produced and letting the new one
    write again — the rule the comedy re-score established, applied at a tenth of the
    scale.
  - **Why the row Alex named had no line, which was not a decline.** Asked alone, the
    model describes the Tempo game perfectly; a batch of 20 had declined it. But the
    eight other declines stayed declined at a batch of four, so **batch size was not the
    cause**. The cause was that the pass started its window at `now` while **W1 shows
    everything from the start of the local day** — so tonight's rows, the ones a reader
    is looking at, were never offered to it. The window now reaches a day back. It is
    the same shape as the map bug: the job and the page disagreed about which rows
    matter.
  - **"Learn more" on W2 only**, labelled honestly — "Tickets" for a ticket page,
    "Learn more" for an organiser's — because one of them is going to ask for money. A
    card is already a link, and an anchor inside an anchor is invalid HTML.
  - **Same lifecycle as the category** (Alex): set once, never overwritten by a machine,
    an admin edit final. Clearing a line by hand leaves no source behind, so a later run
    may write one again — an emptied line still marked "admin" would be a blank nothing
    could ever fill and nobody would remember why.

- **A card says the count and the invitation, and nothing else** (Alex, closing M2.3).
  "Crews forming" is gone from the list: **crew state belongs on the page you land on**,
  not on the row that gets you there. Every row with anybody on it reads "3 pinned · see
  who's going" and a row with nobody reads "0 pinned · be the first". It was the last
  thing on a card that was about our machinery rather than about the reader.
- **The restatement check was built, measured, and deliberately not wired up** (Alex
  asked for it on the correct principle that a prompt instruction has no floor under
  it). Token overlap against the gathering's own name, over all 64 lines on the site:

  | overlap | title → line |
  |---|---|
  | 63% | Toronto Maple Leafs vs. New York Islanders → NHL hockey, Maple Leafs host the New York Islanders |
  | 67% | Thee Sacred Souls, LA LOM & The Womack Sisters → Soul group Thee Sacred Souls headline with… |
  | 43% | Toronto Blue Jays vs. Reds → MLB baseball, Blue Jays host the Cincinnati Reds |
  | 40% | Toronto Argonauts vs. BC Lions → CFL football, Toronto Argonauts hosting the BC Lions |
  | 29% | Totally 2000's Video Dance Party → Dance party playing 2000s music videos and hits |

  **Every line at or above 40% is a good one, and the genuine restatements sit at 29%.**
  The metric is inversely useful here: when a title already carries the proper nouns,
  the line's remaining words *are* the league or the genre — "NHL hockey", "MLB
  baseball", "soul group" — which is exactly the two words that answer "is it
  basketball?". A padded restatement avoids the title's words precisely *because* it is
  padding. Any threshold that hides anything hides the best lines first.
  - What would catch the real thing is a judgement about which new words count as
    informative, which is the same kind of rule as a prompt instruction with my
    taxonomy in place of the model's. So: **the restatement problem is small (2 of 64),
    the prompt already forbids it, and the admin's own edit is the fix for one that
    slips through.**
  - `titleOverlap` stays in `src/public/list.ts`, unused by the render path, with its
    numbers pinned in `tests/unit/list.test.ts` — the same treatment as the "no going-out
    chip" measurement, so nobody builds it again from scratch.
- **One definition of the floor a reader can still see** (Alex: "is 'which rows does
  this job consider' a definition worth having in one place, the way the public door is
  now?"). Yes, and it was cheap, because the disagreement was always at the same edge.
  - **Three times in one milestone two pieces of code disagreed about which rows
    matter**, and every time it was invisible until one specific thing was missing: the
    map pass and the admin's chip panel each wrote their own "on the public web" and
    counted rows RLS hides; then the description pass started its window at `now` while
    W1 opens on the start of today in the city, so **tonight's rows — the ones a reader
    is looking at — were the ones that never got a line**, the game Alex named among
    them.
  - **The windows legitimately differ and the floor does not.** The page shows a week,
    the publisher looks 21 days out, the map pass 28: those are real differences. What
    must never differ is where they start, and that was one line of arithmetic written
    three ways. `readerFloor(now, tz)` and `daysAfterFloor(now, tz, days)` in
    `src/public/list.ts` are now the only expression of it, used by W1's default window,
    the description pass and the map pass, with the horizon left to each job.
  - **This is the same shape as the door, one layer along.** `publicVenueIds` answers
    "which rows are public" by asking the database; `readerFloor` answers "which rows
    are current" in one place. Between them they cover both halves of the question a job
    has to get right before it does any work at all.
- **"Hotspots" — filed, not built** (Alex, closing M2.3). A button leading to a page
  showing both Events and Community ordered by most pins.
  - **Why it does not contradict Q10.** The list stays date-ordered, and the reason is
    unchanged: popularity as the *default* sort is a rich-get-richer loop that buries the
    gatherings which most need to reach five. Hotspots is different because **the reader
    chose it** — the same distinction as the popularity filter already filed (decisions,
    "The three surfaces, and which is the default").
  - **A button, not a third tab** (Alex's constraint, and the reasoning is the point): a
    tab of equal weight beside Events and Community would make popularity the default
    for whoever taps it first, which is exactly what Q10 refused. **It is a detour, not a
    peer.**
  - **Revisit when there are real pins.** Today every gathering has zero, so the page
    would be an empty list ordered by nothing — and it would be the first page in the
    product whose emptiness is a statement about the product rather than about the week.

### Decided in Phase 3 M3.1

- **V17: a crew is a crew whatever its state** (Alex, M3.1). Forming, spot set, live,
  done and dissolved all let crewmates read each other's Instagram handle. **Leaving
  is what ends it** (`crew_members.left_at`), not the crew's state. The alternative —
  a crew that met keeps it, a crew that dissolved does not — was considered and
  rejected: "the rule gets harder to state and harder for the M4.2 reviewer to audit,
  for a case that's rare. And a dissolved crew still had people in a thread together,
  which isn't nothing. If a real problem shows up, split it then with evidence."
- **V17 has two branches, not three** (Alex, M3.1, accepting the recommendation). The
  spec names crewmates, a solo-plan partner and connections, but a solo plan **is** a
  crew (`kind = 'solo'`, M3.4), so the solo partner falls out of the crew branch and
  needs no rule of its own. M3.4 adds the column and the harness case that proves it.
- **A pending join request is not a crewmate** (Alex, M3.1). The handle appears only
  once a member has approved you.
- **A photo that fails its check is a fourth state, and it is recorded** (Alex, M3.1).
  A check that errored, timed out or never ran is **not** "needs a human" and **not**
  "waiting": it leaves `photo_status` at `pending` and writes a failure row to
  `photo_checks`, and the admin counts *waiting for a human*, *never successfully
  checked* and *check failing* separately. Leaving it at pending with no record is the
  M2.3 map bug exactly — unset is a different state from broken. The check's spend
  joins `admin_ai_spend_today` in the same migration that creates the table, so the
  $3/day cap can see it from the first call.
- **A deleted person's messages stay in the thread** (Alex, M3.1), rendered as "someone
  who left". "Removing a departed member's lines rewrites a conversation other people
  are still reading."
- **Export includes the reports you filed** (Alex, M3.1) — your reason and the date,
  never the moderation outcome, "which isn't mine". The export is read **as you**
  through RLS, never with the service key, so it cannot over-return.
- **The tag list is fifteen, and short is the safe error** (Alex, M3.1). The M2.0 draft
  of twenty was replaced: four of its tags meant nothing outside a ticketed arena, ten
  of twenty were sports or music, and the community third of the product had one slug
  between it. The replacement is four groups of ways-of-being — New here, Company, What
  I'm like, Bring me into — so the same three tags say something at an arena, at a gig
  and at a 9am run. Seeded by `20260921010024_m3_1_seed_tags`; the list and its
  reasoning are `packages/shared/src/tags.ts`.
  - **The length was set by an asymmetry in the schema, not by taste.**
    `person_tags.tag references tags (slug) on delete restrict`, so **adding a tag
    later is an insert and removing one anybody has picked is a data migration.** The
    two directions are not symmetric, so the list is deliberately short. Rewording
    stays free forever either way: the slug is the identifier, the name is copy.
  - **The vibe chips own the night; the tags own the person** (Alex). Anything about
    when you arrive, how long you stay or what you drink belongs to the crew (spec §3,
    "Crew vibe"), not to a person's profile. The draft collided with those nine chips
    in seven places, two of them word for word, and they render inches apart on A10.
    "Always slightly late" survives the rule because early is a plan a crew can make
    and late is a confession only a person can make.
  - **A tag that names the gathering it is read at is dead.** Tags are read only inside
    one gathering, so "sport" at a hockey game is true of nineteen thousand people.
    Taste survives as a handle ("here for the support act"), never as a category —
    which is also what keeps a person's tags from being mistaken for W1's filter chips.
  - **Cut for saying nothing:** "here to meet people", because every person whose
    profile can be read has `open_to_meeting = true` (V1 requires it of both parties),
    so it was true of 100% of the people who could ever see it; and "easy company", as
    unfalsifiable.
  - **Cut for leaking past a gate: "better one-on-one"** (Alex: "the one I'd have got
    wrong"). A tag has no visibility control, but solo does — A28 forces a choice
    between "everyone who opted in" and "women only" with no default, and A29 allows
    only preset lines until a mutual accept, specifically so nobody can make a standing
    1-on-1 approach. A tag reading as a solo signal is a standing approach, on the
    profile, visible to people who never opted into solo at all.
  - **`not-drinking` is the load-bearing tag** — the only one that changes what a crew
    does (where it meets) rather than describing someone. Worth knowing when the list
    is next revisited.
  - **"Up for whatever" is kept knowingly** (Alex): the marginal tag, but "the list is
    now short enough to carry one loose tag, and it's the only thing left that someone
    unsure of themselves can pick without claiming a trait."
  - **Three from one group stays possible, and A3 makes it visible** rather than
    costing a slug: the picker shows the four groups as four labelled rows, not one
    pool, so a nervous first-timer spending all three tags on "I'm new" is a choice
    rather than an accident.
- **Two colour tokens, measured** (Alex, M3.1, on the W1 card's count-and-invitation
  line). `colors.textTint` **#EFE8F6** — a near-white carrying a trace of the brand
  hue, at the same lightness as the plain near-white it replaced (L* 92.9 against
  92.8), on the brand's hue (309° against 313°), at about an eighth of its chroma.
  15.13:1 on the card surface. `colors.accentText` **#A874DB** — the lightest purple
  that is still purple and still passes AA as text on dark (5.33:1 on the card, 5.82:1
  on the page), against `accent` #582883's 1.76:1, which fails outright as text.
  **Neither is ever a link colour**: links on the public pages are lilac #c9a6ee, and a
  different purple inside a card that is itself a link reads as a link within a link.
  Held in reserve rather than shipped (Alex): purple on the count alone, with
  "· see who's going" staying near-white — the better next step if the tint is not
  enough on the phone.

### "Add an event" — filed, not built (Alex, M3.1)

A public form where someone submits a gathering. **Nothing is built yet**; this is the
note so it is not designed from scratch later, and so the two rules below are not
rediscovered as opinions.

**It supersedes "Suggest a gathering is a mailto link. Nothing is stored." (Part 5).**

**Two rules, both Alex's, both hard:**

1. **Nothing publishes without Alex's approval.** A submission is a draft like any
   other and takes the same journey: published, dismissed, or merged into a duplicate.
2. **Nothing can be submitted less than 24 hours before it starts.** A gathering that
   starts tonight cannot be added tonight.

**The approval gate deliberately inverts "automate by default"** (Part 5, "Automate by
default": *wherever possible, AI does the work and Alex removes what is wrong*). For
this one path the order is reversed, and the reason is what a submission is rather than
how much work it is: **it is the first place a stranger writes text that other people
read.** Everything user-generated in Pin'd so far is confined — a first name, a photo
behind an automated check, messages inside a crew that only its members can open. A
submitted gathering is **public text on a public page**: it goes into W1's list, a
crowd page, an OG preview cached at post time, and a Reddit thread. So it is the
obvious vector for someone promoting something that is not a gathering, and the gate is
a gate rather than a queue drained when there is time. **A queue that is usually empty
looks exactly like a gate until the week it isn't.**

**Two questions Alex has left open, to answer when it is built:**

- **Can a submitter create a venue that does not already exist?** That is how invented
  addresses reach a map. Ours is not a generic map: it is drawn from the venue's
  coordinates, and its meeting spots are curated by hand (H5), so an invented venue
  produces a picture of a place that is not there, with no spots and nothing to check
  it against.
- **Can they submit a recurring series, or only a single date?** The series machinery
  exists (M2.3: cadence, the eight-week generator cap, the weekly liveness check), so
  the answer is not "we cannot" — it is whether one submission should be allowed to
  create many rows.

**Four more things to have thought about before it is designed** (Claude, M3.1, filed
with the rest so they are cheap now rather than expensive later):

- **The 24-hour floor wants a ceiling too.** The import looks 8 weeks ahead and M2.3
  found that "a horizon a year out is not evidence". A submission dated next August is
  a different kind of problem from one dated tonight, and only one of them has a rule.
- **Scoring is not moderation, and this is why approval cannot just be the existing
  rubric with a human on the end of it** (Alex, M3.1: "make sure that's on the
  record"). The AI rubric scores drafts 0–100 on *would a crowd form here* — crowd
  size, audience age, people going alone, somewhere to meet, shared identity. That is
  a **ranking** question, and its failure mode is a dull gathering published above a
  good one. "Is this a gathering at all, or an advert, a scam, a rally, or somebody's
  contact details typed into a `name` field" is a **safety** question, and its failure
  mode is a stranger's text on a public page with our name on it. Different questions,
  different failure modes, and a high score is no evidence at all about the second —
  a well-written advert for a timeshare scores well on every line of the rubric. So
  the submission check is its own check, with its own three outcomes and its own
  uncertain state meaning *a human looks*, exactly like the photo check's. Running one
  rubric and reading it as an answer to both is the M2.2 venue-cap shape again: a
  status computed against the wrong fact reads as correct while being wrong.
- **A submission needs a person attached, or there is nothing to rate-limit or block.**
  The link path makes anonymous users, which is fine for a pin and is not fine for a
  write that strangers read. Rate limiting is the practical defence and it needs an
  identity to count against.
- **Approval must happen before a slug is minted**, which the existing publish flow
  already does — worth keeping deliberately, because a slug is what a link preview and
  Cloudflare's cache key are built from, and both outlive the row.

**Milestone: M4.6** (6 Oct 2026; `docs/build-plan.md` §8, spec §6). **Where it goes:** most naturally alongside **M4.4** (community sourcing), since a
submitted gathering is community sourcing through a different door — but its gate is
the opposite of M4.4's auto-publishing, and that difference is the point, not an
inconsistency to iron out.

### Decided in Phase 3 M3.1 — later

- **V19: a person's tags ride V1** (Alex, M3.1). Reading somebody's three tags is
  allowed exactly when you can see that person at all — the same rule as their first
  name and neighbourhood, `private.can_see`, no wider and no narrower. Unlike V17, it
  needed no rule of its own: an Instagram handle is a way to contact someone off
  Pin'd, while **a tag is a handle the person chose in order to be read by the people
  on the list with them**, which is what it is for. It picks up the crew and
  connection branches free when H3 adds them, the same saving as V17's two branches.
  **At most 10 in the database, at most 3 of them on the list, at least 3 asked for by
  A3** (Alex, M3.1; the cap was 3 until the tag list was redone at 32 tags): a minimum
  in the database would make a pin impossible on the link path, where a profile is
  deliberately incomplete. `docs/visibility.md` V19 (§12h); harness P74–P77, and P04 inverted.
- **expo-web-browser and expo-auth-session are added to the native module list**
  (Alex, M3.1), joining apple-authentication, image-picker, image, notifications and
  secure-store. **The reasoning, so it is not re-argued:** Google is the most common
  sign-in on Android and on the web, and Supabase's OAuth flow cannot work in the
  native app without an in-app browser session — so dropping it in the app would make
  the platforms diverge for no good reason. Pinned like everything else:
  `expo-web-browser` 57.0.3, `expo-auth-session` 57.0.12, and `expo-web-browser` is
  added to the Expo config's plugins so the redirect comes back through the app's own
  scheme.
- **A 401 says which 401 it is** (Claude, M3.1, after the webhook walk). The
  photo-check webhook's refusal now answers `missing` (no header arrived — the trigger
  or pg_net) or `mismatch` (a header arrived and was wrong — the two halves of the
  secret). Both halves are compared by a **fingerprint** — the first ten hex
  characters of each one's SHA-256 — shown side by side on the admin's Configuration
  panel, so a secret set correctly on one side and mistyped on the other can be
  diagnosed without either value being revealed. **"Unset is a different state from
  broken" needed a third sibling: set on both sides and different.** Until that line
  existed, nobody — not Alex, not the Worker, not the database — could tell those two
  apart, and all of them presented as "the photo is still pending".

### Custom SMTP is required, not optional (Alex, M3.1)

Supabase's **built-in email cannot be used for sign-in**, and the reason is worth
writing down because it looks like a preference and is not.

- **It is the only way to send a code at all.** Supabase refuses to let you edit the
  email templates until custom SMTP is configured, and the default Magic Link template
  sends a **link**. Pin'd sends a **six-digit code** (Part 5, "Identity": no magic
  links, no session cookie), so without custom SMTP the third sign-in method — the only
  one that needs no developer console, and the one the web path leans on — **did not
  work at all**.
- **The built-in sender is capped at a few messages an hour**, which is invisible
  while one person tests and would have bitten on the first real crowd, at exactly the
  moment a queue of people are trying to sign in at once.

**As configured** (Alex, 21 Sept 2026): Resend SMTP, `smtp.resend.com`, sender
**auth@pind.social**, with **its own API key named `supabase-auth`** rather than
reusing the alerts key. The Magic Link template carries `{{ .Token }}`, and a
six-digit code was confirmed arriving on a phone from `pind.social/sign-in`.

**Why a separate key rather than one Resend key for everything.** The two paths fail
differently and are rotated for different reasons. An alerts key that is rotated or
revoked costs us a monitoring gap; **a sign-in key that is revoked means nobody can
get in**, and the two should not be able to take each other down. It also keeps the
blast radius of a leak to one of them.

**The blind spot this creates, stated rather than discovered later.** We now have a
**hard dependency for sign-in that our own health page cannot see**. The admin's
Configuration panel asks Resend whether the sending domain is verified — that check
uses `RESEND_API_KEY`, ours, and covers `pind.social`, which both senders share. It
does **not** and cannot check the `supabase-auth` key, which lives in Supabase's SMTP
settings and never reaches the Worker. So a revoked or expired auth key presents as
*people quietly not receiving codes*, with nothing anywhere saying why.

What would actually detect it is a real sign-in attempt. That is a delivery-monitoring
problem and it belongs with **M3.5**, which builds the notification queue, its retries
and its failure records; the auth email should get the same treatment then rather than
a one-off check bolted on here. Until then it is a known gap, not an unknown one.

### Sign in with Apple: the secret is a JWT, and it lapses (Alex, M3.1)

- **Supabase's "Secret Key" field wants a JWT, not the `.p8`.** Apple's client secret
  is a short-lived ES256 JWT *signed with* the `.p8`: `iss` the Team ID, `sub` the
  **Services ID** (`social.pind.web` — not the bundle identifier), `aud`
  `https://appleid.apple.com`, `kid` the Key ID. `scripts/apple-client-secret.ts`
  mints it locally. **The `.p8` never enters the repo, a chat or a web tool**, and the
  script refuses to read a key from inside the repository — a private key one
  `git add -A` from being published is a different risk from one that is not.
  - One detail that is load-bearing rather than trivia: **ES256 in a JWS is the raw
    r‖s signature, not DER.** Node signs EC as DER by default and Apple answers
    `invalid_client` with nothing saying why, so `dsaEncoding: "ieee-p1363"` is the
    difference between working and an evening. Proved before use against a throwaway
    key: 64-byte signature, verifies, correct claims.
- **Apple caps the secret at six months, and when it lapses the break is partial.**
  **Web** Apple sign-in stops; **native iOS keeps working**, because the native flow
  verifies an identity token and never uses this secret. So the half that still works
  hides the half that stopped — easier to miss, not harder (Alex).
- **Nothing can detect it by asking.** The secret lives in Supabase's provider
  settings and never reaches the Worker, and Apple only refuses it in the middle of
  somebody's sign-in. So the expiry is **recorded** where it is minted — the script
  prints the line — in `APPLE_SECRET_EXPIRES` (a date, not a secret), and watched two
  ways: the admin's Configuration panel shows it, and the 09:00 cron sends one alert a
  day from six weeks out. **Unrecorded is its own state and is also worth an alert**,
  because it is the state in which the warning does not exist.
- **The staging Services ID points at the staging App ID.** `social.pind.web` was
  created with `social.pind.app.staging` as its primary, because `social.pind.app` is
  not registered until M4.3. Changing it, and minting a fresh secret, is in M4.3's
  scope and acceptance — and the acceptance says it out loud, because testing the app
  would prove nothing: native sign-in works either way.

### Sign-in email: which templates, and why a link is not a code (Alex, M3.1)

**A link works on the device that opened it and fails the moment somebody reads the
email on their laptop** (Alex, M3.1, after the walk). That is the whole argument for
the six-digit code, and it is also why the problem hid: testing by tapping the link on
the same phone exercises the one case where a link behaves like a code. Part 5
("Identity") already said no magic links; this is what it costs when the template does
not obey.

**Every Supabase template that can deliver a Pin'd sign-in**, and which flow reaches it:

| Template | When it is sent | Ours? |
|---|---|---|
| **Confirm signup** | the first time an address is seen (`signInWithOtp` with `shouldCreateUser`) | **yes** — A1, every new person |
| **Magic Link** | an address that already exists signs in again | **yes** — A1, every returning person |
| **Change Email Address** | `updateUser({ email })` | **yes** — A27, anonymous becoming permanent |
| Invite user | only the admin invite API | no — never called |
| Reset password | only a password flow | no — there is no password path anywhere |
| Reauthentication | only `auth.reauthenticate()` | no — never called |

All three of ours carry `{{ .Token }}` and the subject "Your Pin'd code" (Alex, 21 Sept
2026). **The first one is the one that hid the bug**, because a brand-new address never
touches the Magic Link template at all.

**Two things A27 must get right, recorded here so M3.2 does not rediscover them:**

- **The email-change code verifies with a different type.** `{{ .Token }}` is the right
  variable, but the code it carries is verified with
  `verifyOtp({ type: "email_change" })`, **not** `type: "email"`. The wrong type fails
  with a message about an invalid token, which reads like the person mistyped it.
- **"Secure email change" sends two codes when there is an old address to protect.**
  For the link path there is none — an anonymous user has no email — so one code
  arrives. Somebody later *changing* their email gets two, and a screen that asks for
  one will look broken.

### The email's own domain has a reputation, and it starts at nothing (M3.1)

Delivered to Gmail, junked by Outlook on the first send. The DNS, read on 21 Sept 2026:

- **SPF** — the root is `v=spf1 include:_spf.mx.cloudflare.net ~all`, which is
  Cloudflare Email Routing and **does not authorise Resend**. That is fine *as long as*
  Resend keeps using `send.pind.social` as the envelope sender, which has its own
  `v=spf1 ip4:…` record. **If a send ever goes out with an envelope domain of
  `pind.social` itself, SPF fails** — worth knowing, because it would look like a
  reputation problem and would not be one.
- **DKIM** — `resend._domainkey.pind.social` is present and signs as `pind.social`, so
  it aligns with the `From:` header.
- **DMARC** — `v=DMARC1; p=none;` and nothing else. Present, aligned, and **giving away
  the two things that help most**: no `rua`, so no reports and therefore no evidence;
  and `p=none`, which Microsoft reads as a domain with no policy.

**What to change, in order:** add `rua` so failures become visible at all; run a week
and read the reports; then move to `p=quarantine` once alignment is proven clean.
Jumping straight to a policy without reports is how a domain silently stops delivering
its own sign-in codes.

### The flag came out (Alex, M3.1)

The city label on W1 is **"Toronto, Canada" as text**, top centre and quiet, and it
carried a small Canadian flag for about an hour. **It is gone, and it is not coming
back as a drawing.**

- **A national flag is the one thing on the page that cannot be approximately right.**
  It was drawn by hand, rendered, and looked at — which caught that it was recognisable
  and did not catch that it was wrong, because "looks like the Canadian flag" and "is
  the Canadian flag" are different tests and only the first one can be passed by
  eye. Checking my own work against my own memory is not a check.
- **We would rather have none than a wrong one**, and the label reads correctly without
  it: the country's name is what carries the meaning.
- **If a flag returns, it comes from an official source file** — a real SVG, committed
  and served from our own origin — never a path typed out by hand. The own-origin rule
  and the no-emoji reason both still hold (🇨🇦 renders as the letters "CA" on Windows);
  what changed is where the artwork may come from.

### The crowd-page button follows the pin, not the session (Alex, M3.1)

Every crowd page's button said **"Open"** after Alex signed in during the M3.1 walk. A
script from M2.1 relabelled it whenever `localStorage` held a Supabase session, on the
assumption that a signed-in person has the app.

**A session says somebody exists. It does not say they are coming to this.** The
assumption was true enough in M2.1, when the only way to have a session was to have
used the product, and it stopped being true the moment the web could sign in.

- **not pinned → "Pin in — I'm going"; already pinned → "See who's going".** The
  button follows what the person has done **at that gathering**.
- **"Open" appears nowhere on the web.**
- Checked rather than assumed: the assumption lived in exactly one place, W2's `#cta`.
  W1's cards, the weekly pager and W3's share card are plain links and never looked at
  a session.
- **The second state arrives with A26** (M3.2), because until the web can pin, nobody
  has done anything at any gathering. The swap is removed rather than left inert: on a
  page with a byte budget, dead JavaScript is not free.
- **How it will work, decided now so M3.2 does not have to rediscover it:** the pin
  writes a **same-origin marker** and the script reads it. Asking the database from the
  page would break the own-origin rule (M2.1 measured 911 ms against 133 ms, paid per
  host), and a cookie the Worker could read at render time would make W2 vary by cookie
  and lose its edge cache.

### Tag slugs are generic, tag words are city-specific (Alex, M3.1)

`new-to-toronto` and `toronto-born-and-raised` became **`new-in-town`** and
**`born-and-raised`**, keeping the displayed words "new to Toronto" and "Toronto born
and raised".

**The slug is the contract and the name is copy** — so Vancouver gets the right words
in an ordinary commit rather than a data migration, which is the whole point of the
city being a row on `cities`. Done the same day the city became a row, and while it was
still nearly free: `person_tags` held three rows, **one of them `new-to-toronto`**, so
it was a real move of real data rather than a rename of something nobody had picked.
Three rows is a move; three thousand is a maintenance window.

### The photo check holds almost nothing now (Alex, M3.1)

**The first real photo through the check was held.** A professional wedding photo —
Alex, clearly the subject, friends behind him — came back `needs_review`: *"Multiple
faces in frame, though one is prominent, ambiguity about which person is the profile
subject."* That is an ordinary photo, and **a check that holds ordinary photos turns
Alex into the bottleneck for every new person.**

**Measured when the rubric changed:** the check had reached **23 verdicts and every
single one was `needs_review`**. It had never approved anything in its life. Two of
the 23 were real photographs; the other 21 were test images so small the model
reported receiving no image at all — which is worth separating, because it means the
rate was part rubric and part degenerate input, and only the first part was the
problem being fixed.

**The rubric now:**

| | |
|---|---|
| **rejected** | nudity or sexual content · hate symbols or racist imagery · gore or graphic violence. **Only those.** |
| **needs a human** | only when the person might be under 19. H8 stands: the check never decides age, it only flags. |
| **approved** | everything else, without exception — group photos, a subject with people behind, cartoons, avatars, no face at all, a landscape, a pet. If somebody wants a funny picture, that is their call. |

**Swimwear and shirtless photos are approved**: they are not nudity, and treating them
as such is part of what made the check hold ordinary photos. The labelled set moves
that case from rejected to approved.

**The copy changed with it, because the promise changed.** "A photo, so people know
it's you" and "your crew looks for a face at a patio table" both overclaimed the
moment a photo needed no face and nothing verified that it was you — copy that says a
photo proves who you are while the check approves cartoons describes a different
product. It is now "A photo" and **"A photo of you makes it easier to find each
other"**: encouragement, not a requirement, and still followed by the line saying one
is needed before meeting anybody.

**Re-judged, per the rule the comedy rubric set** (a rubric change ships with the
re-score of whatever it has already judged, run twice):

- every photo that exists, twice, with the new wording;
- **the wedding photo is approved**, and the reason names the thing that used to hold
  it: *"Wedding photo of clearly adult groom with groomsmen; no nudity, hate imagery
  or age concerns"*;
- **the needs_review rate went from 100% — 23 of 23 verdicts — to 0 of 11**;
- **runs 1 and 2 disagreed on 0 of 11.** That is the noise floor, and it is much
  flatter than the comedy rubric's, which moved individual rows by 5 to 15 points. A
  rubric with three narrow refusals and one narrow hold has far less to be uncertain
  about than one scoring a crowd out of 100;
- $0.055 for the whole exercise.

**The n is small and the rate is not yet a rate.** One real photograph and ten seeded
placeholders is not a measurement of how the check behaves on real photos; it is a
measurement that the change does what it says on what exists. The labelled set is
still owed, and it now exists mainly to catch the check **drifting back** to holding
ordinary photos.

### A guard that never ran looks exactly like a guard that passed (M3.1)

`admin_rescore_photo` exists so a re-judge **never overrules a person**: it moves a
photo's status only when the last decision on it came from `ai:photo-check`. The first
real `--write` **overwrote four photos Alex had rejected by hand minutes earlier**, and
attributed the change to the check.

The cause was one character. The guard found the last decision with
`like 'photo\\_%'` — a doubled backslash, which in a standard-conforming string is a
**literal backslash** and matched nothing, so every photo looked undecided. They were
seed rows, so no real person was affected, and that is luck rather than design.

**Why it went unnoticed is the part worth keeping: a guard that correctly finds
nothing to stop and a guard that never ran report the same thing.** Both say "now
approved". There is no failure to see, no error, no count that moves — the safe path
and the broken path are the same path.

So the fix ships with **P81**, which puts a human decision in front of a rescore and
insists the status does not move, and proves the other half too: a verdict the check
itself made *is* re-judgeable, and a refused rescore is still **recorded**, because
what a rubric change would have done to the photos it was not allowed to touch is
evidence.

**A safety rule with no test proving it fires is a comment.** That is the general form,
and it belongs beside the instrument rule: one is about a check that measures the
wrong thing, this is about a check that measures nothing.

### Apple was built for the web and never rendered there (Alex, M3.1)

**Found after the web walk passed:** `pind.social/sign-in` offered Google and the email
code, and no Apple. Everything behind the button existed — the Services ID
`social.pind.web`, the client secret minted from the `.p8`, `APPLE_SECRET_EXPIRES` and
its 09:00 watch — and a probe had confirmed Apple's 302. **The probe proved the path
existed, not that anyone could reach it.**

**Why:** two gates, both deliberate, both from the plan's "Sign in with Apple on the
web: later". `methodsFor()` returned `["google", "email"]` on the web, and the screen
rendered Apple only when `Platform.OS === "ios"`, because Apple's native button does
not exist on the web. The decision was overtaken by the work — the Services ID was
built for the web — and nobody reversed it where it was written, so the code kept
obeying it.

**Decided:** A1 is three methods everywhere. The web draws Apple's white button by hand
(logo inlined, own origin) and uses `signInWithOAuth({ provider: "apple" })` with a
return to `/you`, the same shape as Google's.

**The table moved to `packages/shared` (`signInMethods`)** for the reason the tag caps
did: `lib/auth.ts` imports React Native, so `node --test` could not load it and nothing
proved what it said. S01–S03 now say it.

**The general form, the third time in M3.1** (after the photo line in the acceptance
list and "exactly 3 tags" in spec A3): **a decision that changes a rule is not done
until the rule is edited where it is written** — in the spec, the acceptance list and
the code that obeys it. A stale rule does not look stale; it looks like the plan.

### Apple and Google as one pair — what each brand allows (Alex, M3.1)

Alex, after Apple reached the web: a white Apple button over a black Google one "look
like two different products stacked". Two looks were built to pick from on the phone,
both inside both brands' published rules — **read from the rules, not remembered**,
because Apple can revoke a sign-in method whose button breaks its terms.

**Apple** (HIG, "Sign in with Apple", custom buttons):
- Styles: white (for dark backgrounds), white with outline (light backgrounds only),
  black (light backgrounds). A **custom** button may change the font, weight and size,
  the corner radius, and add "a stroke to emphasize the button bezel"; the overall
  colour **stays black or white**; logo and title are **both black or both white**.
- Titles only "Sign in / Sign up / Continue with Apple". Logo-and-text buttons are
  rectangular (a corner radius is fine).
- **Logo only from Apple Design Resources; never a custom Apple logo.** Its file's
  height matches the button's; never cropped; no added vertical padding. It may be
  inset to align with other providers' logos.
- The title is **43% of the button's height, "regardless of the font you choose"**.
  Minimum 140 × 30. **No smaller than any other sign-in button.**

**Google** (Sign in with Google branding guidelines):
- Themes: light (#FFFFFF, stroke #747775, text #1F1F1F), **dark (#131314, stroke
  #8E918F, text #E3E3E3)**, neutral (#F2F2F2). Google Sans Medium 14/20 in a 40-high
  button. Rectangular or pill.
- **The G is always the standard full-colour gradient G**, never monochrome, never
  redrawn or outdated, on a light, dark or neutral fill only. Padding 12 / 10 / 12.
- "Continue with Google" is allowed. At least as prominent as other third-party
  buttons.

**Where they meet, and the calls made:**
- **One geometry:** 44 high, 1 px stroke, radius 12, the title 18 px (43% of the 42
  inside the stroke) in the **system font**. Apple's proportion is stated as a rule;
  Google's 35% is a spec of its own button. **Deviations from Google's letter, both
  deliberate:** the system font rather than Google Sans (a web font would cost load
  time and a dependency), and a white title rather than #E3E3E3 in the outline look.
- **The marks share one centre line**: the G at Google's padding, Apple's Medium file
  inset to match.
- **Look 1, "matched":** Apple white; Google in its own dark theme. **Look 2,
  "outline" — picked by Alex on the phone, and the only one kept:** both black (#000 — the Apple file's own background is #000, so the fill
  is exactly black rather than our near-black), both with Google's #8E918F stroke,
  both titles white. Apple's HIG steers its *system* black button off dark
  backgrounds; a custom black button with a stroked bezel is its stated allowance.
- **The files are the brands' own**, unmodified except where `app/assets/signin/README.md`
  says: the Apple Medium logos byte-identical from `Logo-Sign-in-with-Apple.dmg`; the G
  from Google's `signin-assets.zip`, with only the button behind it removed, rendered
  to PNG and compared against Google's own PNG of it.
- **The old Google button broke Google's rules and nobody had noticed**: no G at all,
  and a text-only "Continue with Google" is exactly what the guidelines steer away from.
- In the app, Apple stays **Apple's own system button** (white or black to match),
  framed in the same stroke; only the web draws Apple's button by hand.

### The photo's type is its bytes', and A2 is never a dead end (Alex, M3.1, from TestFlight)

**Found by installing the first TestFlight build:** "We could not upload your photo —
mime type text/plain is not supported", and then no way to clear the photo or carry on.
The web path had worked all weekend.

**The type, one layer below where it looked.** The app checked the picker's label
(`asset.mimeType`, or **"image/jpeg" when there was none** — a guard that assumed the
answer to the question it existed to ask), then uploaded `fetch(file://).blob()`.
Handed a Blob, storage-js sends multipart form data and **drops the `contentType`
option entirely**; the part takes the Blob's own type. The web's Blob carries one; React
Native's does not, and Supabase recorded text/plain. So the checked type was never the
sent type, and the HEIC refusal was reading a label rather than the file.

**Fixed at the source, not by accepting another type:** the type is read from the
file's first bytes (`sniffImageType`), refused there if the check cannot read it (HEIC
by its `ftyp` brand), and **those same bytes go up as an ArrayBuffer**, which is the
path where storage-js sends `contentType` as the request's own header. No label is
consulted. `packages/shared/src/image.ts`; I01 reproduces the drop against the real
storage-js, I02 proves the header the app now sends.

**The dead end.** The photo stayed chosen with no Remove, and every Continue retried
the same upload. The photo is optional on A2 (Q2), so **no photo state blocks Continue,
and every state with a photo offers Remove**; a failed upload is marked failed, says
how to get out, and removing it lets Continue save the profile without one.
`packages/shared/src/a2photo.ts`, which the screen renders from; A01–A04.

**Recorded in M3.1's acceptance:** A2's photo path is walked on both platforms. The two
pickers differ in exactly the way that mattered, and only an installed build shows it.

### The harness, an unreadable photo, an empty eval, and the link proved (Alex, M3.1)

- **The live check no longer judges the harness's people.** `test:policies` went red
  (P23, P46): the webhook approved Eve's "pending" photo mid-run. Every harness user is
  now marked in `app_metadata.pind_harness` — writable only by the service key — and
  both the trigger and the 09:00 sweep (`admin_photos_waiting`) skip them. A skipped
  photo stays pending, which is hidden, so the skip can only keep a photo unseen.
  **P82 was run against the old trigger first and failed on exactly "the live check
  judged a harness user's photo"**, then passed after the migration; it also proves the
  sweep takes the same row once unmarked. P83: a session cannot mark itself.
  *My own instrument error on the way:* `npm run test:policies | tail` reported
  `tail`'s exit code, 0, over a run that had failed. The run is now read from its own
  exit code.
- **An unreadable photo is a failed check, not an approval.** "No image at all" is not
  "no face". The model has a fourth answer, `unreadable`, which is not a verdict: it
  is recorded as `failed` with the model's reason (H02b).
- **The eval refuses to score what is not there.** An empty set printed "agreed on 0 of
  0" and exited clean; a missing file was a quiet skip that the totals still counted.
  The set is now checked whole before any call (empty, missing, duplicate, unreadable,
  unknown outcome — every problem listed), and a run where any photo got no verdict
  exits 1 after printing its numbers (E01–E06).
- **Anonymous → permanent, proved as far as a harness can** (for M3.2). P84: an
  anonymous pinner made permanent keeps the same user id, and the person, the pin, the
  party size and the opt-in survive and stay editable under the refreshed token. P85:
  the app's own `updateUser({ email })` from an anonymous session is accepted and
  moves nothing while the code is outstanding. P86: `linkIdentity` for Google and Apple
  — **red until "Allow manual linking" is switched on in Supabase Auth**, which is
  exactly what it is there to say. Not provable here: entering the code
  (`verifyOtp({ type: "email_change" })`), which needs an inbox, and the OAuth round
  trip, which needs a browser — both walked in M3.2.

### The second TestFlight walk: five faults, and why the tests missed the tag ones (Alex, M3.1)

- **Tag limits.** Continue worked with no tags, and the eleventh tap looked like nothing.
  **The tests passed because they proved functions the screens did not use.** Both
  tag screens gated on their own expression, `picked.length > 0 && !enoughPicked(picked)`
  — a "none is fine" exception T09 never saw. The eleventh-tap sentence *was* produced
  (T03), and shown in a notice above all 32 chips, off-screen from the tap. Fixed: one
  rule, `tagsCanContinue` (three to ten; leaving with none is "Skip for now"), with a
  sentence under a disabled Continue; a message on the tap that reaches ten; the
  picker shows its own note under the group that was tapped. **And the gap itself is
  now tested:** `tests/unit/screens.test.ts` reads the route files and fails if a tag
  screen gates on anything but `tagsCanContinue` — run against the old screens it
  failed on exactly this. The general form: **a test of a rule proves nothing about a
  screen that does not call it.**
- **The keyboard and the missing Profile header — one cause.** Every screen drew its
  own frame; Profile forgot the header, and no scroll view knew about the keyboard. Now
  one shell, `AppScreen` (header first, `automaticallyAdjustKeyboardInsets`, taps land
  with the keyboard up), and S11/S12 fail the build if a route draws its own
  SafeAreaView or ScrollView. Both failed against the old screens.
- **The app's Apple button.** Not a deliberate change of mine in the sense Alex saw: the
  app used Apple's **system** button, which centres its logo and scales it with the
  button's height. When the pair went from 52 to 44 high (deliberate: Apple's default
  height and the 43% title rule), the system logo shrank with it, and it could never
  sit on the web's centre line. The app now draws the same custom button as the web,
  with Apple's own logo file — the HIG's stated allowance for aligning logos across
  providers.
- **Cross-platform restore.** Not identity: **every sign-in landed on A2, and A2 showed
  a blank form to a person who already had a profile.** A2 now asks first; somebody who
  finished it goes home (A05), a link-path pinner arrives with their name filled (A06).
- **"That code has expired" with no code in play.** Any message containing "invalid"
  became that sentence — including a stale session. Now the sentence depends on the
  step, only entering a code can say a code expired, and a stale session is cleared
  locally and named as what it is (S05–S07).

### Nothing waits on the photo check (Alex, M3.1)

**A photo shows from the moment it is uploaded, to exactly the people who can see its
owner (V1), unless it is `rejected`. The check runs afterwards and can only remove.**
The industry pattern is Meetup's and Discord's — post, then moderate by background
scanning and reports — not Hinge's.

**Why:** before, a photo showed only once `approved`, so every pipeline failure — a
broken webhook, an unset key, a model that errored, a flag waiting on Alex — meant
**"invisible, and nobody knows"**. Now it means **"unchecked, and counted"**. Nobody is
ever stuck invisible because a pipeline broke.

**The check stays, narrowly:** nudity, hate imagery and gore rejected; a possible minor
flagged to Alex. It is built, it is half a cent and 2.9 seconds, and a product with
user photos and in-person meetings should not have no automated scan at all — App
Review looks for one under 1.2.

- `needs_review` is **"visible, flagged for Alex"**; `pending` means "not checked yet",
  no longer a hiding state. `can_see_photo` asks `<> 'rejected'` instead of
  `= 'approved'` (migration `…_m3_1_nothing_waits_on_the_check`). P23, P46 and P71 were
  inverted and **run red against the old rule first**; P87 proves a rejection removes a
  visible photo and a flag does not; P88 proves the app's preview rule and the
  database's agree on every status.
- **The owner is never told about a possible-minor flag.** Two reasons: it tells anyone
  gaming the check exactly what trips it, and the flag is a note to Alex rather than a
  verdict about them — the same family as H9 keeping an auto-hide quiet from a
  reporter. A21 tells the owner one thing only: a rejection. There is no "checking"
  state to show.
- **The sweep is hourly** (Alex): free when nothing is waiting, and it caps the worst
  case — a photo that will be rejected, visible while the webhook is broken — at an
  hour rather than a day. The credential watch still runs once a day, on the 09:00 run.
  **The scheduled handler had a trap:** any cron it did not recognise fell through to
  the Ticketmaster import, so the new hourly string was one typo from running the
  import every hour. Routing is now `jobsFor` in `src/cron.ts`, where an unknown cron
  runs nothing (C03), and C04 compares `wrangler.jsonc`'s triggers with the code's.
- A22 no longer checks `photo_status === "approved"` itself — a second copy of the rule
  that went stale the day this changed. The database decides, alone (H11).

### Six photos — considered, not built (Alex, M3.1)

Alex asked what up to six photos would cost. **About 9–12 hours**:
- **Schema and V6, ~5 h:** photos move to their own table (person, path, position 1–6,
  status), a cap of six, `can_see_photo` per object against it, the storage policies
  and every photo case in the harness (P07, P07b, P21, P23–P26, P46, P71–P73, P81, P82,
  P87, P88) rewritten.
- **The check, ~1.5 h:** the webhook, the sweep, the admin queue and the rescore guard
  become per photo.
- **The app, ~3–4 h:** A2 stays one photo; A21 adds, removes and reorders up to six, and
  its preview shows them; A22 swipes through them; export includes them all. The list
  and a crew card show the first photo only.

**Not now, and not for the cost** (Alex): six is Hinge's number, and A21 says *no
followers, no grids, no bio*. A profile with six photos is a different product — the
one H2 exists to avoid. **Revisit after the first real crowds**, when it is known
whether one photo is actually the problem.

**Priced three ways** (Alex asked what it costs if only the first photo is checked):

| Version | What is built | Hours |
|---|---|---|
| **A. Every photo checked** | the photo table, V6 and storage policies per photo, every photo case rewritten, and the webhook, sweep, admin queue and rescore per photo; the app | **9–12** |
| **B. Only the first checked** | the first photo stays on `people.photo_path` with its whole pipeline untouched; the extras in their own table, visible exactly when their owner is; their harness cases; the app | **6–8** |
| **C. Extras through the same check** | B, plus a trigger on the extras, verdicts recorded by path, a rejection removing that one image — no new states, no new queue | **8–11** |

The cost is mostly **not the check**: it is the app (A21 add, remove and reorder, the preview, A22 swiping, export — about 3–4 h in every version) and visibility for a new kind of stored object (about 2–3 h). The check is 0 h in B, about 2 in C, about 2.5 in A. **The two things that decide it:**
- **B is a hole in the only automated scan we have.** Pass a clean first photo and put anything behind it; with nothing waiting on the check it is visible from upload; and at App Review "we scan photos" (1.2) would be false for five in six of them.
- **C's upper hour is the possible-minor question.** A flag found on an extra is about the *person*, and the check never decides age (H8), so it must still reach Alex's queue under the person's name — removing the image is only the easy half.

Any version is milestone-sized, not a small thing.

### A bio is a V17 bypass, and so is any free text a stranger can read (Alex, M3.1)

Asked whether profiles are thin for lack of photos or for lack of anything to read, the
cheaper answers were priced, and two are refused **by rule, not by taste**:

- **An "about you" line — no.** Not because A21 says "no bio", but because **free text
  a stranger can read is a way round V17**: "insta @foo" in a bio puts a contact handle
  on the open "going & open to meeting" list, which is exactly the cold-DM path H2 and
  V17 exist to close. **The general rule: any free-text field a stranger can read is a
  V17 bypass unless it is filtered** — for handles, phone numbers and links — and the
  filter is part of the field's cost, not an afterthought.
- **Making the Instagram handle prominent at the deciding moment — no.** That moment is
  the list and A22, before any crew, and V17 allows the handle only to crewmates, a
  1-on-1 partner and connections. Showing it there reverses V17 rather than styling
  something. On the crew card, where it is allowed, prominence is an M3.3 design call.
- **Which gatherings someone has been to — no.** A stranger seeing a pattern of where
  somebody goes is new visibility, against Part 4. **A count** is fine, and is in.
- **What is in**, in M3.2's A22 (build-plan §8): the shared context, all the tags grouped,
  and the gathering count — 2–3 h inside work happening anyway. The "showed up" badge
  follows with M3.3's confirmations (about 0.5 h to show), and is zero for everyone
  until crews have met, so it helps later rather than at launch.

### P86: what refused, found without the dashboard (M3.1)

Alex's screenshot showed **Allow manual linking** on for PIND-staging, and P86 still
failed. Diagnosed from the server's side rather than by toggling again:

- `linkIdentity` calls `GET /auth/v1/user/identities/authorize` with the session's
  token. The reply, for Google and for Apple alike, was **`404` with
  `error_code: manual_linking_disabled`** from GoTrue v2.197.0 — and in GoTrue that
  code comes from one guard that reads one thing, the server's
  `security_manual_linking_enabled`. So the message was not misleading and the test was
  calling the right thing.
- **`npx supabase config diff`** (read-only, through the Management API) lists every
  hosted auth field that differs from `config.toml`. The repo's file says
  `enable_manual_linking = false`, and the diff does **not** list it — so the stored
  hosted value is `false` too. Two independent reads agree: off.
- So the dashboard's toggle state was not what the project held. Alex toggled it off,
  on and **saved**; then `config diff` listed `enable_manual_linking` as hosted `true`
  against the repo's `false`, and P86 passed. The screenshot had proved what the page
  showed, not what was stored — the same one-layer-down gap as a server response
  against a phone.
- **It cost three round trips, and Alex was certain it was done.** The same shape will
  recur with any provider or dashboard setting that is not visible from the repo: the
  page shows a state, the person who set it remembers setting it, and only the thing
  that enforces it knows. So the rule went into CLAUDE.md beside the instrument rule:
  **when a setting is in dispute, read it from the thing that enforces it, not the
  thing that displays it.**

The diff also shows `sms.twilio.enabled: true` on the hosted project. **Nobody set
that:** it is the default showing in Supabase's unused SMS-provider dropdown, and the
auth server's public settings report `phone: false`, so no SMS method is enabled and
there is nothing to turn off. It is not the stack rule ("no SMS, no Twilio") being
broken. Worth knowing only because "Twilio is set as the SMS provider" reads like a
configuration somebody made.

### A photo can be changed after A2 (Alex, M3.1 walk)

Found on the phone: Remove and Choose another existed during A2 and vanished after it,
so somebody with a bad photo was stuck with it — a bug, because "nothing waits on the
check" assumes a photo is easy to swap. **Profile → Change photo** (`/photo`), beside
Edit tags: the same picker and the same states as A2 (`startEdit` … `editPlan` in
`@pind/shared`, A07–A10), plus the photo already on the profile. Remove discards a new
pick first and only then takes the current photo off; a failed upload is marked, says
how to get out, and leaves the old photo in place. Saving deletes the replaced file
from the person's folder — a replaced photo is not kept. P89 proves the person's own
writes: upload, repoint, delete the old file, clear.

### Decided before Phase 3 M3.2 opened (Alex, 23 Sept 2026)

Seven questions the spec left open or deferred to build time, settled in one pass so
the milestone does not stop for them.

1. **The quick pin page's limit is time, not bytes: under a second on a cold phone.**
   Bytes matter only through what they do to that. A26 stays in Expo; it is measured
   on day one and the number brought back. **If Expo cannot get near a second, stop and
   come back before building a Worker-rendered fallback** — that would cross the
   boundary rule ("if it needs a session, it is Expo"), and the rule is changed
   deliberately or not at all.
2. **A27 with an email that already has an account: sign in to that account and move
   the pin across, then delete the anonymous user.** Losing a pin because somebody
   happened to have an account is the worst outcome (Alex hit exactly this on 23
   Sept). **Nothing moves until the person has proved the address with its code** —
   typing an address is not owning it. The pin's states and what moves it between them
   are listed for Alex before this is built (CLAUDE.md, lifecycles).
3. **The privacy policy and terms at A27 are a placeholder marked "draft"**, noindex,
   staging only, and **the version accepted is stored**, so M4.1's real policy can be
   asked for again.
4. **Pinning closes at the effective end of the gathering** — open during it, shut
   after. Somebody deciding at 9pm to join a thing that started at 8 is exactly who
   this is for. P37b is inverted.
5. **Interests (the remembered chips) and tags stay separate.** Chips shape what you
   see; tags describe you to others. The same reasoning that turned down the bio.
6. **Test people for the list walks: Alex and a friend on real phones for the two-way
   list; Claude creates the rest at one staging gathering, marked so they can never
   reach a real page.** *Open: the seed rule, as it stands, hides a seed person from
   every signed-in reader too — so they could not appear in the list being walked.
   How they are marked is put to Alex before any are made.*
7. **Anonymous sign-in abuse: Supabase's rate limit, no CAPTCHA.** *(The revisit is a line of its own on the pre-crowd checklist since 6 Oct 2026 — spec §6 "Before the first real crowd", build plan §9.)* A third-party script
   on A26 breaks the own-origin rule, on the page that has to be fastest. Revisit
   before the first real crowds.

DMARC for pind.social is live with `rua=mailto:dmarc@pind.social` and `p=none`, the
address forwarded to Alex by Email Routing. `p=quarantine` waits a week of reports.

### Decided at M3.2's opening (Alex, 23 Sept 2026)

- **A testers list — a V18 change, for the M4.2 review.** The seed rule hides a seed
  person from every signed-in reader, which is right for every other purpose and wrong
  for walking a list. So: a short list of real accounts (Alex and a friend) who, signed
  in, can see the seed gathering and the seed people at it, under the usual reciprocal
  and block rules. **Only the admin writes the list, with the service key; nobody can
  add themselves.** **It changes nothing on any public page** — a tester signed out
  sees what a stranger sees. Harness cases on both sides: a tester sees; a signed-in
  non-tester, a signed-out visitor and every public page do not. Anything that makes
  hidden rows visible to somebody is the class of thing M4.2 exists for.
- **Test people** for the list walks are seed people at one seed gathering, visible to
  testers only (the resolution of decision 6 above). Unmarked test people at a real
  gathering were rejected: any stranger who opted in there would see them.
- **After the effective end, a pin can be removed but not edited.** Taking yourself off
  a list is always possible; changing party size or opting in after the fact is editing
  history.
- **Two pins at one gathering after A27's merge: the last one wins**, the older row
  goes, and the count does not double. **Nothing merges until the address is proved
  with its code** — somebody typing an address that is not theirs must never end up
  holding another person's pin.
- **The privacy policy and terms are built early in M3.2**, at exactly
  `https://pind.social/privacy` and `https://pind.social/terms`, served by the Worker
  and marked clearly as drafts. **Why early:** publishing the Google consent screen
  required a home page, a privacy policy URL and a terms URL, and Google accepted all
  three without fetching them — so the consent screen links to two pages that do not
  exist yet. They cover the Ticketmaster data and its 30-day purge, the automated photo
  check, gender and why it is asked, retention, and PIPEDA access and deletion. M4.1
  replaces them with lawyer-read versions and asks again; that is why the accepted
  version is stored.
- **The Google consent screen is In production** (Alex, 23 Sept). Its test-user list
  had been empty all along — only Alex, as the project owner, could ever have signed in
  with Google, which is why nothing looked broken. Still to verify, without blocking
  anything: a Google account that is not Alex's signs in on pind.social without "Access
  blocked".
- **Associated Domains is on for `social.pind.app.staging`** (Alex, 23 Sept).

### Decided in Phase 3 M3.2 — the ruler, the privacy facts, data location (Alex, 23 Sept 2026)

- **"Under a second" is not Lighthouse's number.** On Lighthouse's mobile profile
  (simulated mid-range phone, slow 4G) even W2 — the page that already feels instant —
  is fully shown at about **2.2 s**; a ruler the instant page fails is a broken ruler.
  **The rule: A26 is ready to type into no slower than W2 is fully shown under the
  same profile (~2.2 s), and Alex confirms by eye with one cold load on a phone on
  mobile data.** Day-one measure, before any A26 work: A26 score 67, main content
  6.3 s, usable 6.8 s, 950 KB in 15 requests (789 KB of it the whole app's JavaScript,
  142 KB two Poppins weights); W2 score 98, 2.2 s, 79 KB in 5. Cuts, in this order:
  A26's own code only on that route, the system font there, analytics after first
  paint.
- **PostHog goes through pind.social** (a Worker path), so A26 talks to nobody but us
  — the own-origin rule.
- **Testers may also pin at the seed gathering** — the walk needs it. Same conditions:
  the admin sets the list with the service key, nobody adds themselves, nothing
  changes on any public page.
- **The privacy policy's facts.** Operator **Tenor Investments Inc., Surrey, British
  Columbia, Canada** (the mailing address comes from Alex; **no placeholder is ever
  published**). **Privacy Officer: Alex**, at **privacy@pind.social** (Alex adds it to
  Email Routing). **British Columbia law governs the terms.** The policy addresses
  **BC's PIPA as well as federal PIPEDA**, and says which fact each statement rests on:
  the company is in Surrey, the product operates in Toronto.
- **A rejected photo's image is deleted immediately; its check record is kept 12
  months**, like reports. Deleting the image is the point; the record proves a decision
  was made.
- **Where the data is — read, not inferred.** pind-staging is **`ca-central-1`
  (Montreal)**, from the Supabase Management API (`projects list`), so nothing moves.
  Sentry: the **US** region (the DSN sends to `ingest.us.sentry.io`). PostHog: **US**,
  Alex's choice. Anthropic: stored at rest in the **US** (the only workspace geo it
  offers); **where a photo check is processed depends on `inference_geo`**, which the
  code does not set, so it follows the workspace default — "global", any geography,
  unless the workspace was pinned to US. Resend: not yet read. **A policy naming the
  wrong country is worse than a vague one**; it states where data is, not where we
  would like it.
- **`pind-prod` is created in `ca-central-1` — a hard requirement, written into M4.3's
  scope** so it cannot be missed when the project is created. The region cannot be
  changed on an existing project; a wrong one means a new project and every
  dashboard setting in `docs/configuration.md` redone.
- **Photo checks are pinned to US inference** (Alex, M3.2): `inference_geo: "us"` on
  every photo-check request (`photoRequest`, R01), counted at 1.1x so the daily cap
  measures what is billed (R02). Confirmed by one live call whose response reported
  `inference_geo: "us"`. The import vetting sends no personal data and is left global.
- **Retention placement** (Alex, M3.2): M3.2 builds the rejected photo's immediate
  deletion and the 12-month purge of check records. **M4.5 owns deleting pins and
  anonymous users at 30 days and the deferred cascade fixes**, beside the
  `gathering_stats` snapshots they depend on. "Pin and anonymous-user deletion proven
  on staging" joins the first-real-crowds list. The draft policy states the 30-day
  rule as the rule — it is what will happen, and the only pin on staging is Alex's.
- **Mailing address** for the policy: Tenor Investments Inc., 2562 136th Street,
  Surrey, BC V4P 1S4, Canada. `privacy@pind.social` forwards to Alex.
- **The draft says so at the top**: a draft, not reviewed by a lawyer, replaced at
  M4.1 — so nobody mistakes it for a settled document.
- **A26's first cuts, measured** (M3.2, Lighthouse mobile, two runs each). Sentry and
  PostHog moved after first paint and Poppins skipped on A26: the web entry went from
  3,012 KB to 1,658 KB minified, and A26 from **main content 6.3 s / usable 6.8 s to
  3.8 s / 5.6 s**, 950 KB to 810 KB, score 67 to 82. W2 in the same session: 1.6 s,
  score 99 — **the ruler itself moves between 1.6 s and 2.2 s from run to run**.
  - **Splitting routes (`asyncRoutes: { web: true }`) made it worse and was reverted**:
    main content 4.2 s → 5.6 s. It turned one download into a chain — entry, then the
    layout, then the route — and on a slow connection each round trip costs more than
    the smaller files save. Do not retry it for A26 without a different shape.
  - What is left before anything draws is the framework: Expo Router, React Native Web
    and supabase-js, about 430 KB compressed, which A26 needs to run at all.

### A26 moves to the Worker — the boundary rule restated (Alex, M3.2, 23 Sept 2026)

- **The rule, as it now reads** (spec §4, CLAUDE.md): everything a stranger meets
  before they have committed is the Worker — including the one form that commits them.
  The Worker may create an anonymous session exactly once, at pin-in, and hand it over;
  it never reads people or renders anything that depends on who someone is. Everything
  after the pin is Expo. It replaces "public is the Worker; a session is Expo", which
  never said which side pin-in was on and so drifted.
- **Why, measured:** the Expo A26 after every cut that worked drew its content at
  3.8 s and was usable at 5.6 s against W2's 1.6–2.2 s. Deferring analytics further
  bought about a second by losing the visits of people who leave without tapping —
  backwards for the page whose whole job is being measured. The Worker A26 costs about
  9 hours against about 4, plus A26 maintained twice (the app still needs its own for
  someone who has it). A27, the list and editing a pin stay Expo.
- **The session hand-off, as built — a cookie, not the app's storage.** The Worker
  signs the visitor in anonymously and keeps the session in a signed, HttpOnly,
  SameSite=Lax cookie (`SESSION_SECRET`, declared since M1.0 for exactly this). When
  the app next loads it asks the Worker for it once (`POST /session/claim`, same origin
  only) and installs it with supabase-js's own public `setSession`. So nothing writes
  supabase-js's internal storage format. What the page still reads is only **whether**
  a session exists under supabase-js's storage key — someone already signed in is sent
  to the app's A26 so they pin as themselves — and a unit test derives that key the way
  supabase-js does. supabase-js upgrades are deliberate and re-checked (CLAUDE.md).
- **No JavaScript** (Alex's condition: never a silent dead end). The form is a plain
  HTML form and pins without script: the count moves and the session waits in the
  cookie. The page that comes back says so — you are pinned; to change or remove it,
  open this page again with JavaScript on in this browser, where your pin is kept. The
  next visit with script on claims it, so edit and remove are reached rather than lost.
  How often: GOV.UK measured about 1 visit in 100 arriving without its JavaScript
  running, mostly scripts that failed to load rather than switched off — the case this
  covers, not only the rare person who turned it off.
- **The divergence guard is written first** (Alex): A26's fields, copy and validation in
  `packages/shared/src/quickpin.ts`; `tests/unit/quickpin.test.ts` fails if either A26
  writes its own, and proves its own pattern matches something real (the S20 rule).

### A steer on emphasis: the app is the product, the web is the on-ramp (Alex, M3.2, 23 Sept 2026)

- **The steer.** Most design attention goes to the app — how it looks, feels and
  flows. The web has to work well and look right, enough to get people in and to
  publish the app, without disproportionate effort there.
- **Two things it does not break** (Alex):
  1. **W1, W2 and A26 keep real design attention.** They are where a stranger meets
     Pin'd; a rough page loses the people being funnelled to the app. "Working" is not
     enough for those three. Everything after the pin is where the app gets the
     attention.
  2. **The first real crowds still run on the web with email, TestFlight as an extra**
     ("First crowds on the web, plus email", revised build plan) — a Reddit visitor
     will not install an app to pin in. Not overturned.
- **How the two fit, stated rather than worked around.** They only fit because the app
  and the web after the pin are **one Expo codebase**: A27, the list, crews, the
  thread, "I'm here" and the morning after are the same screens on an iPhone and in
  mobile Safari. So "the app gets the attention" means **the Expo screens are designed
  and judged on the iPhone app first**, and **every after-pin screen is also checked
  once in iPhone Safari**, because during the first crowds that is where most people
  will meet it. Native-only touches (haptics, sheets, gestures) must degrade to
  something that still reads right on the web. If "the app" ever meant native-only
  work the web does not get, it would contradict the web-first crowds, and that would
  be a decision to take, not a drift.
- **What it changes in the sequence: nothing reordered.** M3.3's shape stands; its
  acceptance is walked on the iPhone app first and each screen once in iPhone Safari
  (it already names "two phones and a laptop"). The "get the app" nudge at crews-open
  (M3.2) becomes the web's hand-off to the product and gets design attention for that
  reason. M3.5's email mirror of the five notifications is what web-only crowd members
  live on, and stays. M3.6's dogfood includes at least one person on the web only.
- **The Worker A26, measured after it shipped** (M3.2, Lighthouse mobile, two runs
  each, same session): A26 shown and usable at **0.8–1.6 s**, 22 KB in 4 requests,
  score 99–100, no blocking time — W2 beside it at 1.6 s, 85 KB. The Expo A26 it
  replaced was usable at 5.6 s. Walked from the terminal as a no-JavaScript visitor:
  the refusal beside the 19+ box, the pin ("You're #2 pinned", the progress line, the
  no-JavaScript note), a second pin from the same browser updating the same person
  rather than making another, the rows (one person, the `a26` record, the updated
  pin), and the claim handing over the session once. Cleaned up after.
  - **Found by that walk, not by the suite:** the GET route and `/session/claim` had
    been imported and never wired — green typecheck, green tests, green deploy, and
    the live page served the app's index.html with a 200. `tests/unit/wiring.test.ts`
    (W01–W03) now fails on exactly that class, and proved it against the broken commit.

### Considered and rejected: a +1 counts as open to meeting when their host is (Alex, M3.2)

- **No.** A +1 has no face, no name, and has not agreed to anything. Counting them as
  open to meeting would make the crowd page promise five people who want to meet when
  it is really two people and three friends — a dishonest count (H6). And a person can
  say their friends are coming; they cannot say their friends want to be introduced to
  strangers. That is the reciprocal reveal (H3) applied to the count.
- **The real thing underneath is already handled** (Q1): a member's +1 takes a seat in
  a crew, shown as "+1 friend", so a group arriving is visible where it matters without
  anyone being counted as something they did not choose. `open_to_meeting` counts
  people, never +1s (visibility §4); `pinned` counts bodies.
- Do not revisit without a new reason: the reasoning above is the whole of it.

### After the pin: where a person lands (Alex, M3.2 — written down before M3.3)

Alex's flow: **pin → the who's-going page → browse who's there → start a crew or go
1-on-1.** The plan's link path (build-plan §2) already reads: *"Crowd page (Worker) →
Pin in → Opt in (only if ticked): DOB, gender, photo, contact → one safety sheet → crews
or solo."* Where the two meet and where they do not:

- **Browsing who's there needs opting in, by H3**: "You see a person's name and photo
  only once you have pinned in AND opted in to meeting at the same gathering." So a
  person who pinned without ticking "meet up" lands on the who's-going page and sees
  **the counts and nobody's face** — with the way in (the "Open to meeting" toggle,
  which leads to A27). Not a contradiction of the flow; the flow's "browse" step is the
  opted-in branch, and the page must say so rather than look empty.
- **Starting a crew waits for five people open to meeting** — **superseded 28 Sept: the room opens at 2, a group is on at 3, and 5 gates only the mix chip** (M3.3 acceptance as it was: "Below 5
  opt-ins 'start a crew' is locked with the reason"). Below five, the page leads with
  the people (M2.2's reframing) and 1-on-1 (M3.4) is the thing you can do now.
- **Where a person lands, by branch** (Alex, M3.2 — decided):
  - ticked "meet up" → A27 (date of birth, gender, photo, a way to sign in) → the
    safety sheet → **the pinned crowd page (A9/A10)**;
  - did not tick → **the pinned crowd page (A9)** directly: counts, "Open to meeting"
    toggle, nobody's face until they turn it on.
- **Today** A26 on the web lands on the Worker's result page, which stops there: "You're
  #N pinned", the progress line, change or remove, share, add to calendar. Nothing after
  it exists yet — A27, A8, A9 are M3.2 work still to build; A10's crews and "Put me in
  a crew" were M3.3 (both retired 28 Sept for the room and small groups); 1-on-1 (A28, A29) is M3.4.

- **The landing, decided** (Alex, M3.2): an instant **"You're in"** confirmation on the
  Worker, with **one primary button** into the app and the app's script already
  loading behind it (`<link rel="prefetch">` of the app's current entry, read from its
  own index.html). A four-second loading screen at the exact moment someone commits is
  the worst place in the flow to put one. The primary button lands with A9 and A27 —
  it is not wired to screens that do not exist yet.
- **The counts in plain English** (Alex, M3.2 — "readable by someone who has never used
  this, before internally consistent"):
  - the second number is **"open to meeting"** everywhere; the threshold sentence is now
    "Crews form once 5 people are open to meeting.";
  - the first number is **"going"** where it is a count: W2's box ("3 going"), A26's
    confirmation ("3 going so far"), and "You're in" instead of "You're pinned";
  - the profile's count of gatherings you have pinned to reads **"gatherings"**, not
    "pinned";
  - "pin in" / "pinned in" stays as the verb, because it names the button a person has
    just pressed;
  - **not changed, for Alex:** W1's card reads "3 pinned · see who's going" (M2.3's three
    states, Alex's). With "going" it would say "3 going · see who's going" — the word
    twice. It stays until Alex picks its wording.
- **The who's-going page for someone pinned but not open to meeting is the most
  important empty state in the product** (Alex, M3.2): they have committed, they are on
  the page, and they see counts and no faces. It must read as **one step away, not a
  locked door** — its copy and the toggle's prominence are a named M3.2 acceptance item,
  not whatever wording it happens to get.

### The opt-in gate, the build order, test people's faces (Alex, M3.2, 23 Sept 2026)

- **"Open to meeting" is true only for someone who has finished A27**: a permanent
  sign-in (email, Apple or Google), a date of birth and gender on record, and a photo.
  Refused in the database for the Worker, the app and a raw token alike, with tests on
  both sides. **The A26 tick records intent and sends the person to A27 — nothing more.**
  - **Found on the walk:** Alex's anonymous pin with the tick showed "1 of 5" — **the
    count was honest about the flag, and the flag was wrong.** Nothing in the database
    stopped an anonymous, photo-less pin from being open to meeting.
- **The build order inside M3.2** (Alex): the walkable path first — the gate, A27, A8
  and A9, A22, the testers page and the test crowd — then A5–A7, interests, search, My
  Events and W2's button after the walk. The walk starts in the app on the seed
  gathering's A8; the link-to-pin half is already walked on a real gathering, and
  nothing changes on a public page.
- **Test people's photos are illustrations**, generated, visibly not photographs —
  nobody should mistake a test person for a real one on a screen being judged — and
  approved without the AI check. No real faces.
- **The existing-email merge is written up before it is built.** Alex's condition: the
  code proves it is the same person before anything moves, and the service-key step
  runs only when both sessions are presented together.

### The merge approved; M3.2b split out (Alex, M3.2, 23 Sept 2026)

- **The existing-email merge, as written** (the steps and states are in this file's
  M3.2 notes and in the build): nothing moves until the code proves the address, and a
  stranger typing someone else's address can never produce the second session. Two
  additions (Alex):
  - **Each of the Worker's four checks has a test that makes it fire** — both sessions
    valid now, the first really anonymous, the second really permanent, different
    people. A refusal nobody has seen refuse is not proven.
  - **A failure between the code and the merge says so on the screen**: "Nothing was
    lost — your pin is still there." Never silence, never a person unsure whether
    their pin survived.
- **M3.2b — the app's front door** (A5–A7, interests, search, A19 My Events), about
  11–12 hours, **between M3.2 and M3.3**. *(Superseded: M3.3 went first (28 Sept); the build moved ahead of M3.2b and the home and list to M3.3c (6 Oct) — "The TestFlight build moves ahead of M3.2b", "The app's home: pick a city, pulled forward".)* M3.3 stays the loop and nothing else. The
  "get the app" nudge moves to M3.3 (it is shown when crews open); the admin control
  to block a pair moves to M3.5 (Safety). **Checked:** nothing on M3.2's walk needs the
  home list (it enters by link); M3.3's one reliance — "invite" opens this week's
  crowds — and M3.6's TestFlight phones are both satisfied because M3.2b lands first.
  It is not the dogfood's problem moved, as long as the order holds.
- **Worth keeping from the gate:** three M3.1 cases failed on it first, because they
  pinned an anonymous user already open to meeting — now forbidden. Tests catching a
  rule change against their own assumptions is the harness doing its job.

### The count display, and one person across pages (Alex, M3.2, 25 Sept 2026)

- **The counts read one way everywhere** — W2, A26's confirmation and A9, each ending in
  "See who's going" (W2 on the web, A9 in the app):
  - nobody open: **"23 going · nobody open to meeting yet"** — the zero state is where
    someone could be first, which is worth saying (A's wording, kept);
  - 1–4 open: **"23 going · 3 open to meeting"**, and at 3–4 the crews line
    ("2 more and crews form");
  - 5 or more: **"23 going · 17 open to meeting"** — no progress wording once it is not
    worth saying.
  One function in `packages/shared` (`countLine`) so the three places cannot drift.
- **One person whichever page they are on** (Alex): a claim marks the Worker's cookie
  claimed rather than clearing it, so a later quick pin in that browser goes to the
  app's A26 to pin as the same person. Reproduced in a real browser before fixing; the
  guard is a test that pins, claims, pins again and proves it is one person, not two.
- **The standard for moving someone's data between accounts** (Alex, on the merge):
  proven live against a real sign-in code, with every check made to fire.
- **The repeat pins, reproduced — and not the path we expected** (M3.2, 25 Sept). In
  real headless Chrome (one profile): quick pin → the app claims the session → quick
  pin again **redirects to the app's A26 and stays one person**. The hypothesis (a pin
  after the claim cleared the cookie) was wrong. The evidence points to **two browsers
  on one phone** — Alex's session log shows Chrome (CriOS) and Safari on 23 Sept — and
  separate browsers have separate storage, so a pin from the other one is, as far as
  anything can tell, a stranger. **The merge joins them** when that person reaches A27
  with the same email. **The cookie is not changed**: marking a claim instead of
  clearing it would re-identify a browser after the person signed out, which would be
  wrong.
- **The guard, kept:** `npm run check:one-person -- <slug>` drives real Chrome through
  pin → claim → pin and fails unless it is one person; `--break` clears storage before
  the second pin and must find two, which proves it can fail. It needs a browser, so it
  is a script run after any deploy that touches A26, the claim or the app's session
  handling — not a unit test.

### Nothing left waiting for its screen, and nothing wired to one that is not there (Alex, M3.2 walk, 25 Sept 2026)

- **A26 exists twice, and only one had its primary button.** The Worker's confirmation
  had "Next: a few details…" / "See who's going"; the app's — the one the tester walk
  goes through — had only Change and Share, so someone who had just ticked "meet up"
  was stuck. This is the divergence risk the shared module was built for, showing up
  in the one place it did not cover: **Q04 guards A26's fields and copy, not what a
  screen does next.** **Q05** now reads both confirmations for the branch itself (ticked
  → A27, otherwise → A9) and failed on the old app screen.
- **The opt-in line says what it is for, never what it asks** (Alex): "If you'd like to
  meet people here, set up a quick profile so others can see who you are." No fields
  named — you find out when you get there. The same principle applied to A9's hint
  under "I'd like to meet people here", which listed the fields too.
- **W2 says "See who's going" once this browser has pinned** — the M3.1 decision,
  wired now that A9 exists. One marker key (`pinnedMarker`), written by both A26s,
  cleared by the app when a pin is removed, read by W2's script; Q06.
- **A22's ⋯ is hidden until A24 exists** (Alex): "A menu that opens 'coming soon' isn't
  two taps from report and block, it's a dead end with a nicer sentence — and H9 isn't
  satisfied by a promise." The tap stays written behind `A24_EXISTS`.
- **Every deferral is a named exception that fails the day it ends.**
  - **S24:** every in-app tap lands on a route that exists. Its one exception is
    `/person/<id>/report` (A24, M3.5), and the test fails when that route exists or the
    tap disappears.
  - **S25:** screens still on the M2.0 scaffold (A5 and A19 in M3.2b, A20 in M3.3) and
    copy marked PROPOSED (A9's not-open copy) are named. It fails on an unnamed one,
    and on a named one that has been built or approved.
- **W1's card, Alex's wording:** "3 going · see who else is going"; "0 going · be the
  first". "Who else" because the reader is one of the three.
- **Found in the same sweep:** the Configuration panel still described `SESSION_SECRET`
  as "not yet used by anything" and optional. It is required, since the web quick pin
  cannot work without it.

### The merge fills the account's gaps; nothing of the anonymous person is left behind (Alex, M3.2 walk, 26 Sept 2026)

- **What the walk found, read from the data.** At A27, an anonymous tester gave a date
  of birth, gender and photo. They then entered an email that already had an account.
  - The merge moved the pin and the 19+ record, and deleted the anonymous person along
    with everything they had just given.
  - The photo file stayed in the bucket with no user behind it.
  - The account had no photo, and was not a tester, so the test crowd disappeared and
    A27's reload failed.
  - The screen was still holding the deleted person, and the safety sheet wrote with
    that id. Its first write (the policy acceptance) was refused (42501) and reached the
    screen as "Pin'd was not allowed to write that".
- **A27 now re-reads, then asks the gate's own facts, before the final write**
  (`optInMissing`, shared).
  - A refusal names what is missing and goes to the step that adds it: "One thing
    before you can meet people here: a photo of you. Add it below, then you're in."
  - P126 proves this rule and `i_may_meet` agree on all eight combinations. S26 fails if
    the write uses held ids. `check:optin-refusal` fires the refusal from the screen,
    and it reproduced the walk's failure against the old deploy.
  - CLAUDE.md: "Re-read who you are after anything that can change it".
- **The merge fills gaps, never overwrites** (Alex):
  - **The photo:** the account takes the anonymous person's photo only if it has none,
    and only if that photo was not rejected (P127, P128, P132). The Worker copies it
    into the account's folder first. The owner storage policies key on that folder, and
    the database accepts no other destination (P131).
  - **Date of birth and gender:** they come in only if the account has none (P129).
  - **An account with no profile** still takes the whole person, and its photo now moves
    folders with it (P130).
  - **Everything not moved is deleted in the same request:** the rows in the
    transaction, the files by the Worker straight after. `check:merge-photos` proves
    both branches through the live Worker, and it failed against the old one.
  - **Service key only, after both sessions are verified** — unchanged.
- **A moved photo is checked again.** This differs from my proposal ("keeps its check
  status"). V6's trigger sends any new `photo_path` back to pending, so an approved
  photo can never be swapped for an unchecked one. I kept V6 rather than add an
  exception for a move. It is the same bytes, and the AI check runs again in seconds.
- **Orphans:** a scan of the whole bucket found exactly one file with no user behind
  it: Alex's walk photo. It was deleted and the re-listing confirms it is gone. No
  earlier merge had left one. `npm run check:orphan-photos` now lists any, and exits 1
  while one remains.
- **The order of A27 is unchanged** (Alex): date of birth first, so under-19 stops
  before anything else is collected.

### One set of profile steps, two orders (Alex, M3.2 walk, 26 Sept 2026)

- **A2 and A27 were two implementations of the same screen.** They shared the building
  blocks (the gender list, the age rule, the photo states) and wrote everything else
  twice: the date-of-birth fields, the gender picker, the photo block, and both saves.
  **The women-only question had already drifted**: yes/no on A2, a tickbox on A27. Alex:
  "No amount of guarding fixes something that shouldn't have been duplicated."
- **Now there are three shared steps** (`app/src/components/profile`), with one writer
  (`lib/profile.ts`):
  - **You:** first name, date of birth, gender, the one women-only question, the photo.
  - **Where:** neighbourhood and tags. Skip is kept: "a thinner profile is better than
    no profile", and a skip keeps a neighbourhood already chosen.
  - **Identity:** Apple, Google or the email code.
- **The two orders:**
  - **Store path:** A1 identity → A2 you → A3 where.
  - **A27:** you (date of birth first, so under-19 stops before anything else is
    collected) → where → identity → the safety sheet. Each step is chosen by
    `nextOptInStep` on a fresh read.
- **Apple and Google at A27** (moved up from after the walk). The same anonymous user
  gains the identity (`linkIdentity`). If that identity already has an account, the
  person is offered the merge: sign in with the same provider, and the anonymous session
  is held until then. On the web it is held in sessionStorage across the redirect. The
  merge then runs through the same Worker route as the email code.
- **The code step names the address** it sent the code to. On the walk, autofill had
  put a different address in the field.
- **"Nudged later" was decided and never built; now it is.**
  - Profile names what is still missing (a photo, a neighbourhood, tags) and offers a
    way to each (`profileGaps`).
  - **The neighbourhood is editable from Profile** (`/neighbourhood`), like tags.
  - A link-path person used to get no neighbourhood at all.
- **The merge carries the neighbourhood and the tags too**
  (`m3_2_merge_fills_where`). A27 now collects them before sign-in, so they belong to
  the anonymous person the merge deletes. Same rules: only into an account that has
  none, and tags move as a set, never mixed (P133, P134). P135 proves an anonymous
  pinner can set their own neighbourhood and tags, and nobody else's.
- **Guards:**
  - **S27:** only `lib/profile.ts` and `lib/tags.ts` write a profile.
  - **S28:** A1–A3 and A27 draw the shared steps, and the women-only question and the
    gender choice each exist in one file.
  - S26–S28 fail on the old A2 and A27.
  - **O05–O09** cover the order and the gaps.
  - **`check:link-path`** walks the whole path in real Chrome three ways (fresh
    address, merge, skip then fix from Profile).
- **Scope** (Alex): universal links, the end-of-milestone build and the native walk
  moved to the end of M3.2b, with native Apple and Google at A27 added to its list.
  D01 holds that list in place. The rejected-photo deletion and the purge moved to M4.1,
  whose acceptance now checks every privacy-page promise one line at a time.

### The tester flag follows the person (Alex, M3.2 walk, 28 Sept 2026)

- **The walk was impossible as built.** The tester button puts the flag on an anonymous
  user. Alex's Apple, Google and email addresses all already have staging accounts, so
  every way he signed in at A27 was a merge. The merge deleted the anonymous tester, and
  the flag with it, and the test crowd vanished: four attempts, three methods, none past
  sign-in.
  - The data: no new account was created, and his Apple account signed in at 14:11 and
    holds the test-crowd pin.
  - A link (a fresh address, or Apple or Google new to Pin'd) keeps the same user id,
    and the flag is keyed on the id, so it already survived (P138).
- **Fix** (`m3_2_tester_follows_the_person`): when the anonymous user is a tester, the
  account it merges into becomes one.
  - The account is listed on /admin/testers with a note saying how, and is removable
    like any other.
  - A merge from a non-tester never creates the flag (P137).
  - P136 asserts the account could not see the test crowd before and can after.
  - **This reverses Alex's earlier condition** ("never elevates an existing one"), at
    his instruction. It is reachable only from a session the admin made a tester.
- **Why `check:link-path` passed:** its setup made the merge account a tester. It now
  refuses to run if the account is a tester going in, and asserts the crowd is still
  visible after sign-in and on A9. CLAUDE.md records the lesson: a check whose setup
  grants the thing under test proves nothing.

### The room, then a small group, then solo (Alex, with Tatiana and Jayme, 28 Sept 2026 — for M3.3)

**Why:** Alex, at the end of the first full walk, found five faces with nothing to do: the
second time that week he had hit the same shape. The crew design asked someone to
commit to a plan with strangers before anyone had spoken. The design doc
"M3.3 — The Room" has it in full.

- **Three shapes, each opted into from the one above.**
  - **The room:** everyone open to meeting at a gathering, automatic from 2, up to 30
    per room.
  - **A small group:** 2 or 3 people you've talked with in the room. You invite them;
    there are no requests and no approvals. The spot and the meet plan live here.
  - **Solo:** the same move with one person.
- **How the shapes work:**
  - **Who can see a message:** the people **in your room** who can see its author on the
    list (`can_see_at`). *(Corrected 6 Oct 2026: this line first read "exactly the people
    who can see its author on the list", which overstated it. The room scopes the
    conversation; the list is unchanged — two people in different rooms still see each
    other on it.)*
  - **Who you can invite:** people you've both posted with in the same room, enforced
    in the database.
  - **Rooms at scale:** you are assigned to the fullest room with space. Seeing and
    switching rooms comes after the first version.
- **Decided:**
  - **H5 amended:** a group meet-up is 3 or more people; a room holds up to 30.
  - **A sixth notification:** room activity, batched. You get the first message since
    you last looked, then an hour of silence. It is off in one tap.
  - **The tester invite link** is filed for M3.6.
- **Open:**
  - the H2 line;
  - which version M3.3 builds (the first version, 22–31 h, is recommended);
  - Tatiana's copy;
  - §7 re-registered. **Done 29 Sept** — "§7 re-registered", below.
- **Decided (Alex, 28 Sept):** M3.3 builds the **first version** (22–31 h). Its three deferrals — seeing and switching rooms, groups growing after they form, the manual "Set spot & time" — are on **M3.6's list by name**, held there by D04. **The H2 line** is added to the rule, with Alex's reason: nobody chose who is in a room, and everyone in it can already see everyone else.
- **The room at 1, 2, 3 and 5 people is specified, not left to copy** (Alex: "two people and an empty thread is the same cold start in a different costume"). The room never opens empty: arrival cards (face, name, neighbourhood, three on-list tags, shared tags marked), and three openers that fill the message box but are never sent for anyone. The first person is told by #2; the second arrives with the box ready. "Enough to go together" appears once at 3; the mix chip at 5. Build plan §8 M3.3 has it in full.

### Does a session last? What a second pin costs today (Alex asked, 28 Sept 2026)

- **On the server, a session never expires.** Read from the hosted config
  (`npx supabase config diff`):
  - the access token lasts an hour and refreshes itself;
  - refresh tokens rotate and never expire;
  - there is no session time-box and no inactivity timeout.

  A session ends only with sign-out, account deletion, or the device losing what it
  stored.
- **What the device stores:**
  - **In the app:** the session is in the iOS Keychain. It survives app updates, and is
    expected to survive delete-and-reinstall. That is checked on M3.2b's build *(now M3.3b's build, 6 Oct 2026)*
    (on its native list).
  - **On the web:** the session is in localStorage, which is where it breaks.
- **What breaks it on the web:**
  - **Safari:** scripts' storage is deleted after 7 days of Safari use without a visit
    to pind.social.
  - **Private Browsing:** it is gone when the tab closes.
  - **Another browser** is a stranger. The Reddit app's own browser and Safari may be
    two browsers; that is to be checked on a phone.
- **What happens when it breaks:** the next pin is a new anonymous person. Ticking
  "meet up" leads to A27, which asks date of birth, gender, photo and "where" again
  before the sign-in step, whose merge then keeps the account's own answers. The result
  is right; the experience is all of A27 again.
- **What a second pin costs today, with the session intact:**
  - W2 → the Worker's A26 → redirected to the app's A26, with the name filled in.
  - Then **"meet up" and "19+" must be ticked again**, then "Pin in", then
    "See who's going".
  - No account, code or details, but not "tap and I'm in the room". The 19+ record
    already exists (P100) and the person already may meet, so both ticks are asked for
    nothing.
- Proposed to Alex; not built.
- **Decided (Alex, 28 Sept):** fixes 1 and 2 go in M3.3.
  - **"Already on Pin'd? Sign in" goes at the top of A27, above the first field**, never
    a link at the bottom. It is the fix that matters most.
  - **A one-tap second pin** for someone who already may meet.
  - **Fix 3 (a longer-lived web session) waits for a number.** Every merge records
    itself when it happens, and §7 counts "Session lost (web)". Fix 3 is built when
    more than 1 in 5 returning web pinners arrive with their session lost, over any
    four weeks with at least 25 returning web pinners.

### No TestFlight build until M3.2b is done (Alex, 28 Sept 2026) — superseded 6 Oct 2026

**Superseded** by "The TestFlight build moves ahead of M3.2b" (Alex, 6 Oct 2026), below.
Kept as written.

- **Why:** a build before M3.2b opens to three M2.0 tabs and has no way into a crowd from
  inside the app. The home list and links opening the app are both M3.2b.
- **The one M3.2b build carries:**
  - M3.1's native list;
  - M3.2's universal links;
  - M3.3's push;
  - the brand icon and splash (swapped in M3.3: RGB, no alpha).
- **Why push can wait:** it is the one thing that wants native eyes early, and a push
  bug found at that build reworks nothing in M3.2b.
- **The order:** M3.3 → M3.2b → one build. D05 holds this in the build plan.

### The night and after (Alex, 29 Sept 2026 — for M3.3)

Approved as written: A16's ticks (per person, "we met", then "keep in touch" once
matched; a tick can be taken back until it is matched, a match cannot; open for 7 days
after the effective end), the connection rule (V23: connected people see each other's
first name, photo and where they met, outside any gathering; a block hides it both
ways), the after-event question (Test 0's "did you meet" no longer asked — the group
state knows), and #4 (day-of, when a group goes live) and #5 (next morning, 9am local).

- **a · #5 goes to everyone who was open to meeting, group or not.** "That's the metric
  the whole product is judged on and without it we'd only ever hear from people the loop
  already worked for — the most flattering possible sample." To someone not in a group
  it carries only the question, gently, with no implication they failed at anything.
- **b · "Women-only rooms only" is a real only.** Set, you are placed only in the
  women-only room; until three eligible people are there you are in no room, and the
  page says so plainly, with a one-tap way to join the general room instead. "Waiting is
  fine if you know you're waiting; being silently alone is not." "Prefer" was rejected:
  someone who chose women-only and was placed in a mixed room has been overruled on the
  one setting where that is least acceptable.
  - **Built without the "how many so far" Alex asked for, and raised with him:** Q9's
    "never a number" still applies to any women-only signal — next to the public mix, a
    count of the women-only room tells how many nonbinary people opted in. The page says
    what you are waiting for and that you will be told; not the count.
- **c · Invite is a seventh notification, narrow.** Not the share sheet: "connections
  exist precisely for people who met once and have no other way to reach each other."
  Only between connected people, only about a specific gathering (the inviter is pinned
  to it, so "Alex is going to X" is true), one per pair per gathering, at most five a
  day per inviter, off in one tap. "Alex is going to X — want to come?", with the crowd
  link. A18's rule is now seven moments.

### §7 re-registered (Alex, 29 Sept 2026)

The room design retired the crew threshold of 5 that §7's metrics and pass criteria were
built on. Re-registered in spec §7; **the crew-based versions stay there, marked
superseded 29 Sept 2026**, because the point of pre-registration is that the old bar
stays visible.

- **Approved as drafted:** the move from crew to room and group words across the metrics;
  Opened (a room opens at 2), Plan formed, Showed up, Met, Cannibalisation; **Met ÷ people
  open to meeting** rather than crew-opted; and the pass criterion **"a group with a plan
  at ≥ 60% of gatherings whose room reached 5 people"** — the old bar at the same crowd
  size.
- **Spoke — approved as a metric, its definition written down rather than inferred
  later:** people in an opened room who posted at least one message ÷ people in an opened
  room, **per person, not per room**, with the denominator stated in §7 so nobody has to
  reconstruct it from a query in three months.
- **Declined: a 70% bar on "someone besides the first person posted".** A pass criterion
  invented by the thing being measured is the wrong shape, and there is no prior for a
  second-speaker rate because nobody has run this design. **We do not pre-register a
  threshold for behaviour we have never observed: a number nobody chose deliberately
  becomes a rule nobody can defend later** — the same reason the publishing target moved
  when it was looked at properly (M2.2).
- **Registered instead: one-voice rooms under 50% of opened rooms.** Not a number picked
  from the air but the definitional floor: the room exists so that nobody has to go first,
  and if more than half of opened rooms are one-voice rooms, the room did not do its job —
  better found out from a number than a feeling. Anything above the floor is observation;
  a real target is set for the second cohort once the first has been seen.
- **Written down with it** (so the count is never reconstructed later): "posted" is
  `room_members.first_posted_at`, so a message later deleted still counts; a room is
  opened once it has had 2 members; someone in two rooms at one gathering counts once for
  Spoke. **One-voice means exactly one person posted, as registered; rooms where nobody
  posted are reported beside it, separately, and not folded into it** — whether they
  should be is Alex's to say.

### The TestFlight build moves ahead of M3.2b (Alex, 6 Oct 2026)

- **The order: M3.3 → the build (M3.3b) → M3.2b** (search, the home list, interests,
  My Events). It was M3.3 → M3.2b → one build (28 Sept, above).
- **Why:** three milestones of Expo work have shipped (M3.1, M3.2, M3.3), and none of it
  has been on Alex's phone. The app half has not been checked on a device since M2.0.
- **Nothing is dropped from the build; it just stops being last.** It still carries
  everything D05 guards: M3.1's native list, universal links, M3.3's push, and the icon
  and splash. Universal links and the native walk move with it, out of M3.2b
  (`docs/build-plan.md` §8 M3.3b; D01 and D05 hold them there).
- **What the 28 Sept reason still says, and why it no longer decides:** the installed app
  opens to M2.0's home tabs with no list of crowds until M3.2b. Inside the app a crowd is
  reached through a link (universal links, built with the build) or a tapped notification.
- **"Get the app" is unaffected.** An external TestFlight link needs Beta App Review
  (M4.3); internal testers do not. The nudge stays built and showing nothing until then.
  It is not an open decision.

### §7: silent rooms count — the room criterion in the positive (Alex, 6 Oct 2026)

Settles what "§7 re-registered" (29 Sept) left open: whether rooms where nobody posted
count.

- **They count.** A room where nobody speaks is a worse failure than a room where one
  person speaks. Leaving silent rooms out of the measure means **the number improves as
  the product degrades**: a room sliding from one speaker to none would make the
  criterion look better.
- **Registered, in the positive form, which cannot invert:** *at least two different
  people post in ≥ 50% of opened rooms.* Every opened room (one that has had 2 members)
  is in the denominator. It replaces "one-voice rooms under 50% of opened rooms"; spec
  §7 keeps the old line visible, marked superseded, as pre-registration requires.
- **Zero-voice and one-voice rooms are reported beside it as diagnostics.** They fail
  differently and Alex wants to see which. They change neither the numerator nor the
  denominator.
- **The 70% bar stays declined** (29 Sept, above): it was proposed by Claude while
  building the room, and **we do not pre-register a threshold for behaviour we have never
  observed.** 50% is the definitional floor, not a target.

### Vibe chips retired (Alex, 6 Oct 2026)

- **Retired.** The chips existed solely so that someone choosing between two open crews
  had something to choose on. Nothing in the room design asks anyone to choose: everyone
  open to meeting is placed in one room, and **groups are invite-only from inside the
  room, so nobody chooses between groups either** — moving the chips down to the small
  groups would give them no job.
- **Why the record is fixed now:** spec A11 still said "built in M3.3" while the build
  plan said "shelved" and no code used them — a feature the spec promises and nothing
  builds, the worst of the three states.
- **Tatiana's starting list stays filed** (below, "Crew vibe"; it lived in spec A11 until 14 Oct 2026), in case the design
  changes. It comes off her copy list this week. "The vibe chips own the night; the
  tags own the person" (M3.1) is history now: the tags own the person.

**Moved here from spec.md, verbatim** (14 Oct 2026), when spec A11 became the small group:

#### Crew vibe — retired (Alex, 6 Oct 2026); the design and Tatiana's starting list kept on file

**Retired, not built, not owed.** The chips existed solely so that someone choosing
between two open crews had something to choose on. The room design removed the choice:
everyone open to meeting is placed in one room, and small groups are invite-only from
inside it, so nobody chooses between groups either. Nothing uses them; no code exists.
The design below is kept in case the design changes (decisions.md, "Vibe chips
retired"). It was: *(Alex, M2.1; was to be built in M3.3)*

Someone choosing between two open crews has **nothing to choose on** today. A crew can
say what kind of night it is.

- **Presets, never free text.** Free text on a forming crew is an unmoderated surface
  visible to strangers before anyone has met, and it is where the product acquires copy
  nobody wants attributed to it.
- Set by whoever starts the crew, **changeable by any member**, shown on the crew card
  (A12) and in the crews list (A10).
- **The test for any chip: would most crews tick it?** If yes, cut it — a vibe everyone
  shares tells nobody anything. That is why there is no "love meeting new people":
  everyone on the list already opted into meeting people.
- **Nothing about substances, and nothing that reads as a dating signal.** Cap it around
  nine, or it stops being a glance and becomes a form.

Starting set, **Tatiana's to rewrite**, grouped so they help someone choose:

| Timing | The night | The company |
|---|---|---|
| getting there early | quiet pint first | first time here |
| just walking in together | out all night | happy to explain the rules |
| staying after | food before | small and chatty |

### A18: the rule is the ban, not the count — and how five became seven (Alex, 6 Oct 2026)

- **The rule** (Alex): A18 always said the five moments were "a ban on engagement bait,
  not a count to defend" — and he was defending the count. A18 is rewritten around the
  principle: **a notification earns its place only by being something the person would
  want even if it cost the product nothing to withhold.** All seven are registered, each
  with its reason in A18. Nothing is cut.
- **How the count changed — the audit trail, so #8 is caught:**
  - **Five → six, 28 Sept.** Commit `761ed87` added "A sixth notification: room activity,
    batched" to the list of things decided in "The room, then a small group, then solo",
    **with no reasoning**. Commit `52128db`, a docs-consistency pass, raised A18's heading
    to "exactly six".
  - **Six → seven, 28–29 Sept.** Commit `cc52921` added "c · Invite is a seventh
    notification" to "The night and after", with Alex's reasoning, and raised A18 to seven
    in the same commit.
  - **What no entry did.** Alex asked for this to record that no entry authorised the
    change. The record is narrower than that, and is written as it is: each new kind had
    a line in a decisions entry, but **no entry addressed A18's rule** — none weighed a
    new kind against the ban, #6 had no reason at all, and the count rose by editing A18's
    heading. **#2 and #3 also changed meaning with no entry**: #2 went from "crews are
    open" to "someone else is here", and #3 widened to cover group invites. A18's list was
    never rewritten, and M3.5 said "six" in three places. All fixed 6 Oct.
- **How the next one is caught:** a new kind is a database enum value. N08 already fails
  if the app's switches, the Worker and the enum disagree; **N09 fails if the enum has a
  kind A18 does not name, or a line in A18 has no "Not bait" reason.** It cannot check
  that the reason is good — that stays a decisions entry Alex reads.

### #6: why room activity is not bait, and its bound (Alex, 6 Oct 2026)

- **Why it is the one to justify:** "activity happened, come back" is the exact pattern
  the ban exists to stop, and #6 was registered without a reason (above).
- **Why it passes** (Alex): a room nobody returns to is a dead room, and the product's
  whole claim is that people meet there. A room is a conversation among people who are
  not watching it — at work, then on their way — over the hours before a gathering.
  Someone who said hi at 2pm and was answered at 4pm needs to know they were answered;
  without #6 they find out at the gathering, or never.
- **Passing is conditional on the bound — an unbounded re-engagement ping is bait no
  matter how it is described.** As built (`private.notify_room_activity`, 28 Sept):
  - never per message;
  - **at most one per room per person in any hour**;
  - **none again until the person has opened the room since the last one** — someone who
    never opens it gets **one, all evening**, however many messages follow;
  - not while they are in it (opened in the last 2 minutes), not for their own message,
    not from someone blocked either way, not to a hidden person, off in one tap.
  - **The maximum over one evening, 6pm to midnight: 7 from one room**, and only if the
    person opens the room each hour (one at 6:00, then one each hour on the hour). Someone
    in a general and a women-only room can get that from each.
- **Proved by the review suite:** a 50-message room, asserting one #6 to someone who never
  opens it, none more inside the hour after they do, and one more only after the hour.

### 30 a room: arbitrary and tunable (Alex, 6 Oct 2026)

- **What it is:** a city default of 30 (`cities.room_size`), overridable per gathering
  (`gatherings.room_size`, which is how the harness proves a second room at 3), between 2
  and 200. Chosen in the 28 Sept redesign. **There is no derivation behind the number:
  it is arbitrary and tunable**, and no rationale is retrofitted.
- **What it scopes: the conversation, not visibility.** `can_see_at` has no room in it, so
  two people opted in at the same gathering see each other on the list whichever rooms
  they are in. The room decides who reads your messages, who you can invite, and who
  #2 and #6 are about. The 28 Sept entry's "who can see a message" is corrected above.
- **Why it had no reason attached:** it came from the design doc "M3.3 — The Room", which
  was never in the repo. Its load-bearing parts go into spec.md.

### The independent review of V20–V23, and what was fixed (Alex, 6 Oct 2026)

A fresh session with no prior context attacked V20–V23 from the rules alone, then from
the SQL (`tests/policies/review-v20-v23.test.ts`, now part of `npm run test:policies`).
79 of 94 attacks were refused. What got through sat at the edges — code acting later on
an earlier check. Fixed as migrations `20261006230939`–`20261006230954`, each with the
case that failed turning green:

- **L2 — a block or a hide ends a connection everywhere** (fixed first: "a block that
  leaks where I'm going is worse than no block, because the person using it believes it
  worked"). The invite picker no longer tells a blocked or hidden connection where you
  are going (R88, R88h).
- **L1 — an invite is re-checked when accepted** (R86): no block with the inviter or
  anyone in the group, neither hidden, still in the room; across a block it vanishes.
- **L3/L4 — a hidden person is out of every room**, never placed while hidden, placed
  again when unhidden, and never causes or appears in #2 or #6 (R47h, R48h, R49, R96).
- **L5 — a seed person is never placed at a real gathering** (R81–R83).
- **L6 — the women-only room opens at 3 in the database**, not only on the screen (R23).
- **L9 — deleting a message is a removal**: words cleared, unreadable to all, and no
  Realtime DELETE broadcast (R85). Group threads lost their unused delete.
- **L10 — the limits hold under concurrent requests**: a lock per author for posting
  (R90), per inviter for five invites a day (R89).
- **L11 — last-seen is not readable through the API** (R91).
- **Re-invites — a group invites a person once** (R94).

**Alex's four calls:**

- **L7 — blocking someone in your group: the blocker leaves** (R87). Against the
  recommendation that the blocked person be removed: "If blocking ejects, then every
  member holds a unilateral power to remove any other member — block, they're gone,
  unblock — and nobody consented to being in a group where that is possible. 'You leave'
  cannot be weaponised, and it costs the person who made the choice rather than the
  person who didn't." **The cost, recorded honestly and accepted: someone harassed inside
  a group gives up the group.** The harassment case is answered by block + report + an
  upheld moderation hide, which removes that person from rooms (L3/L4) — the right path,
  not the group mechanic.
- **L8 — a push-token takeover is allowed; the silence is not.** Re-registering is how a
  phone legitimately changes hands, so it stays. When a phone that registered for an
  account finds on its next start that another account has it, the app says so and asks
  ("Turn them back on" / "Leave them off") instead of silently taking it back — which
  would have had two accounts trading it forever with neither told (`pushWasTaken`,
  N10–N12; R46). **Residual limit:** a takeover needs the phone's push token, which no
  screen or API shows anyone but its owner; until the owner next opens the app, their
  notifications go to the other account.
- **A withdrawn gathering's group stays, with names, writable until its normal
  deadline, and #3 tells it** (R93). "The moment a gathering is withdrawn is the exact
  moment people who had agreed to meet most need to say 'still on?' — and that group is
  the only place real commitment ever happened." People in a group together now see each
  other while it is forming, set or live.
- **"Already going" counts only pins open to meeting** (R95): anything else leaks that
  someone is going somewhere without their ever having opted into being seen.

**Open, Alex's:** what becomes of a hidden person's messages already in a room (today
they vanish for everyone at the hide — the read rule needs the author visible); and the
placement lock per gathering, pending the worst-case wait.

**Residual, recorded:** the 30-day retention purge still deletes rows, so Realtime
subscribers can learn the ids of month-old messages in closed rooms.

### Fixtures say so when they are the problem (Alex, 6 Oct 2026)

The test crowd moved only when someone pressed "Refresh"; it finished on 2 Oct and every
link-path walk failed at "A26 opens" with nothing saying why. **Made permanent, not just
fixed:** the daily 09:00 run keeps it two days ahead (`keepTestCrowdAhead`), and every
browser check verifies its fixtures first (`scripts/fixture.mjs`) and, when one has
moved, prints one line beginning **`FIXTURE, not product:`** and exits 2 (a product
failure exits 1). Checked before each walk: the `.dev.vars` keys; Chrome; the test crowd
(there, not withdrawn, and — for walks that pin — not started); and **`SESSION_SECRET`
matching the deployed Worker's** (a mismatch makes every hand-off come back empty, which
is indistinguishable from a broken hand-off). Both sentences were made to fire.

**Other fixtures that can go stale the same way, named:**
- the **room-at-one gathering** — dated three days out when made; `scripts/room-at-one.mjs`
  remakes it (and the walks it served are now checks);
- the **test crowd's seed people** — built once by Refresh, never re-checked; a sweep
  that removed them would leave a crowd with nobody in it;
- **a tester's flag** on Alex's own accounts (`/admin/testers`) — a merge once dropped it;
- **the Sign in with Apple secret** — a JWT that lapses (the credentials watch covers it);
- **the Supabase CLI and Chrome versions** on this laptop — not stale data, but ground
  that moves under a check.

### A hidden person's messages already in a room vanish; the placement lock is written (Alex, 6 Oct 2026)

- **Kept: at the moment of a hide, a hidden person's messages already in a room vanish for
  everyone but their author, and come back if the hide is lifted.** Chosen, not inherited.
  The reasons, all three stated:
  - **It is the only option that breaks neither V1 nor H9.** Leaving the messages up keeps
    the lines that got the person hidden in front of the people they were aimed at, under
    a person nobody can see any more (V1). A "message removed" marker is the worst of
    the three: three of them in a small room name the person and the action at once (H9).
  - **It is fully reversible — a mistaken hide is completely undone.** The messages are
    never deleted, only unreadable while the author is hidden; lifting the hide restores
    them exactly as they were, in place. This is a property the design depends on, not a
    side effect: anything that deletes or replaces a hidden person's messages has to
    keep it, or say plainly that it gives it up.
  - The cost, accepted: replies to a vanished line lose what they were answering.
- **The placement lock per gathering is written** (Alex: "0.2 s worst case on 40
  simultaneous opt-ins is nothing, and you measured it instead of guessing"). Measured
  first: a placement is ~2 ms of database time. R98 failed without it — two of fifteen
  simultaneous opt-ins refused on the room's unique number — and passes with it (five
  rooms of three, nobody refused). Migration `20261007001216`.
- **The fold, one phrasing everywhere:** the arrival cards fold into a strip **at 5 in the
  room, you included** (the code shows cards while the room holds 4 or fewer).

### People with no account: one rule, swept, and the harness cleans up after itself (Alex, 6 Oct 2026)

- **What was wrong.** The photo sweep reported "20 the check could not complete" every
  hour as an ordinary run. Underneath: **979 person rows with no account** on staging —
  the policy harness deleted test people's accounts in 19 places without their person
  rows, and the account link is "on delete set null". The harness marker lives on the
  account, so the sweep could not tell these were test people, and tried their missing
  photos forever (609 waiting).
- **Fixed, all three (Alex: "approved, all three"):**
  - **Loud:** a cron job that cannot complete fails the run (`src/loud.ts`, J01–J04).
  - **One rule:** `private.is_accountless_person` — a person row with no account. The
    sweep's queue skips by it, and the clean-up deleted by it, "so the two can't
    disagree". Nothing real is ever such a row (every pin starts with an anonymous
    account; account deletion removes the person first; the merge re-homes it first).
    979 → 0 deleted; the 42 people with accounts untouched; 609 → 0 waiting.
  - **The harness deletes its own people** (`removeUser` in `tests/policies/world.ts`: the
    person first, then the account), at all 19 sites. **P184** counts people with no
    account before the world is built and after the final sweep, and fails the run if
    the number grew. Its firing proof (`PIND_P184_FIRE=1` plants one) refused the run,
    0 → 1. Its first version counted *after* the world was built — the world itself holds
    19 accountless people — and so passed with the probe in place: a guard that never
    fired, caught by making it fire.

### The app's home: pick a city, pulled forward (Alex, 6 Oct 2026)

- **What prompted it.** The first build's home tab was M2.0's empty shell — "nothing built
  yet", not a fault — and Alex, in Vancouver, wondered whether the app was using his
  location. It never does (H4): no location permission exists. A picker is how you get
  to a city.
- **Decided:** A5 is a city picker — Toronto, Vancouver, Calgary, Montreal; Toronto live,
  the others "Coming soon" and not tappable. Toronto opens A6/A7, **the same list as W1,
  native, through the same query — no webview**. Setting up a profile is offered there,
  optional; skipping it changes nothing, and the pin-time flow is not touched.
- **Pulled forward from M3.2b, with the picker added** (build plan §8, M3.3c). Interests,
  search and My Events stay in M3.2b. The order: M3.3 → M3.3b → M3.3c → M3.2b.
- **The cities are one list, fixed text in `packages/shared/src/cities.ts`** (Alex: "so
  that when a city actually goes live it's one list to change"). Not the `cities` table:
  staging's Vancouver row (the walk gathering's time zone) would otherwise show as live.
- **The public list is now asked for one city** (P185). Alex asked to prove a Toronto
  picker can never return the staging Vancouver gathering — and the premise was half
  true: `public_gatherings` was *not* city-scoped; it returned every published, non-seed
  gathering in every city, and only the seed rule kept the walk gathering out. It now
  takes `p_city` with no default (the version without one is dropped), W1 and the app
  pass the live city from `CITIES`, and P185 proves a Toronto list returns no other
  city's gathering — to a visitor or a tester — while that city's own list does.
- **A tester sees exactly W1 in the app's list** — never the seed test crowd or walk
  gathering, which are reached by their links. S22 (app screens read gatherings under
  RLS) keeps holding every other screen; the list's one reader is `app/src/lib/crowds.ts`
  (K02).

### Live photos and vibe — recorded; needs a decision on H10 first (Alex, 6 Oct 2026)

**The idea.** While a gathering is happening, people at it post photos of the place and
rate the vibe, so someone deciding whether to pin can see how it is actually going.
Recorded here for the first time: an earlier request to note it never reached the repo.

**Why it is not a backlog item.** It runs against **H10** — "the company is never
present at a gathering", whose stated reason is "the product's job finishes before the
event starts". Everything is built around that line, and it is the prepared answer to
App Review's "what protects people at an in-person meetup" (build plan §5). So the
feature needs a decision on H10 before it needs a milestone.

**What is true today, which the decision has to start from:**

- **The rule itself is intact; its reason has already been stretched.** H10's rule —
  no hosting, no staffing, no attending as operators — is untouched by people posting
  photos: the company is still not there. But "the product's job finishes before the
  event starts" stopped being literally true in M3.3, by Alex's own decisions: "I'm here"
  from three hours before, the group live on the night, and A16's ticks and #5 the
  morning after. Those all stay **inside the people already committed** (a group, a
  room, your own ticks). Live photos and vibe would be the first thing the product
  shows **from inside a gathering to people who have not committed** — which is a
  different line, and the one that matters.
- **The prepared App Review answer already needs rewording**, whatever is decided here:
  "the product's job finishes before the event starts" is no longer accurate after
  M3.3. Filed for M5.1's review notes.

**What else it runs into, so the decision is made with all of it in view:**

- **H4 (no location, the stalking class of risk).** A photo posted "now" from a venue
  says *this person is there right now* to anyone who can see it. "I'm here" says that
  only to a group of three who chose each other. A public, live version is the risk H4
  exists to remove, arriving by a different door.
- **Other people's faces.** A photo of a crowded bar is mostly people who never agreed
  to be in it, shown to strangers. Nothing in Pin'd today shows a face without its
  owner's choice (H3).
- **H9 and App Review 1.2.** Public images from strangers need filtering, report and
  block on every image, and timely human response — the same reasoning that put "Add an
  event" behind Alex's approval: it is public content on a public page. Images are
  harder than text: the automated photo check judges one face for a profile, not a
  crowd scene.
- **H6 (honest counts).** A vibe rating is a number about a gathering made by a few
  people in it; read by someone deciding whether to come, it is a claim about the night
  that the product publishes. It has to be as honest as the counts, including "two
  people rated this".

**The decision Alex owes (H10), with the shapes it could take:**

1. **Keep H10 as it is, and restate its reason honestly** — "the product convenes people
   and steps back; nothing is broadcast from inside a gathering". Live photos and vibe
   are then out.
2. **Allow it inside the commitment line only** — photos and vibe visible to people
   already pinned *and* opted in there (the room's audience), never to the public or
   before a pin. H3 and H4 hold; it adds less to the pin decision, because the people it
   would persuade cannot see it yet.
3. **Allow it publicly, with guardrails** — no faces (or faces blurred), posted with a
   delay so it never says *now*, rated only in aggregate with its count, every image
   moderated. The biggest change to H10, H4 and the App Review story.

**No milestone until the decision is made.** If it is (2) or (3), it comes after the
first crowds have shown what the product is — it is how a city that already works shows
itself off, not how one starts.

### "Add an event" gets a milestone: M4.6 (Alex, 6 Oct 2026)

- **M4.6**, after M4.5, in `docs/build-plan.md` §8 and spec §6, so it is visible in the
  plan rather than only in this file. Its record is "Add an event — filed, not built"
  (above): both hard rules, the reason the approval gate inverts "automate by default",
  and the open questions. Part 5's mailto line is marked superseded, with the mailto as
  the interim until M4.6 replaces it.

### Sign out (Alex, 10 Oct 2026)

- **Why now:** there was no reachable sign-out. The three `signOut` calls were inside the
  account merge, the stale-session path and account deletion, so the only way out of an
  account was to delete it. The build's walk needs it too: native Apple sign-in, Google
  at A27 and the merge all need getting out of an account.
- **Where and how:** Settings, a card of its own above "Delete your account", with a
  confirm step; `scope: "local"`, so only this device is signed out.
- **Only with a permanent sign-in.** An anonymous person (pinned, never opted in) has
  nothing to sign back into: signing out would strand their pins for good behind a
  button that sounds harmless. Their way out stays Delete, which says what goes.
- **Refused when Pin'd cannot be reached.** Sign-out first takes this phone off the
  account's push. If that cannot be done, nothing changes and the card says so with Try
  again, because a sign-out must never leave a phone receiving someone's notifications,
  which name people and places.
- **Proved by:** P187 (your own phone's token can be deleted, nobody else's — the
  refusal shown by the row surviving, since an RLS-filtered delete is silent); S32–S34.

### M3.2b: interests, search, My Events (Alex, 10 Oct 2026)

- **Interests are separate from the tags.** Tags describe you to other people; interests
  are the list chips you chose, remembered on your account, and shape only what you see.
  Tapping "comedy" as a tag never changes the list. Settles the build plan's open
  "overlap with the Interests tag group". Stored in `person_interests`, readable and
  writable by its owner alone, not on `people` (which others can read). No account, nothing
  remembered: the chips work as they always have.
- **A remembered interest applies only when its chip is offered that week.** A chip exists
  only at three gatherings in two places, so applying one without a chip could empty the
  page — M2.2's rule. One that rests is named ("Comedy: not enough on this week");
  "Show everything" sits in the same line. Narrowing, never reordering (Q10).
- **Search looks through everything published ahead**, not the week on the page: someone
  looking for a show ten days out should find it. Recurring community rows run further
  ahead than the feed, in date order.
- **A19 is the room-era reading, with no per-gathering toggle.** Spec A19 still described
  crews and a day-of toggle per gathering; #4's switch stays the one in Settings.

### The V1–V19 leaks, closed (Alex, 10 Oct 2026)

The review of 6–7 Oct (`npm run test:review-v1`, Q01–Q43) found 8 leaks. Alex set the order;
each is a migration with a harness case, and the review's own case turns green.

1. **Q41 — 19+ in the database (H8), first: "the legal gate, and it does not work."** A
   trigger refuses a birth year certainly under 19 and sets the attestation time itself
   (P194–P195). **The limit, recorded:** the row holds a year, so the database refuses
   anyone born after (this year − 19); the boundary year is decided by the app's
   full-date check (`ageOn`).
2. **Q37 + Q07 — one cause, the whole-row read of `people` and `pins`.** "Held for review"
   means "possible minor" under our own rule, so a stranger seeing it, or searching for it,
   was a signal pointing at minors. Both tables are now read column by column without
   `photo_status` and the timestamps. The owner is told only "rejected or not"
   (`my_photo_rejected`), and the export keeps their own times (`my_record_times`)
   (P196–P198).
3. **Q17 — a new photo is always a new file.** No overwrite in place, and no upload to
   anyone's current photo path (P199). It could bypass the AI check entirely.
4. **Q40 — a photo is a file.** A person's own write of `photo_path` must name an existing
   object, and the file under a current photo cannot be deleted (P200).
5. **Q39 — a hidden person sees no one, and cannot hide anyone with a report** (both
   halves, Alex) (P201). **Q42** — `convening_of` runs as the caller, so an unreadable
   gathering answers null (P202). **Q43** — a pin on a withdrawn gathering is read and
   removed, never edited, and opting out is never refused (P203).

**The cost of Q37/Q07, recorded:** clients that still name `photo_status` (the web app
deployed before 10 Oct, builds 8–9) fail on the Profile tab, Change photo, Edit tags and
the export until the next deploy and build.

### A16's comment box: `anything_off` becomes `comment` (Alex, 14 Oct 2026; #10)

**What prompted it.** Tatiana (#10) asked for an optional free-text box beside A16's
question. Looking for where it would live turned up a column already there:
`survey_responses.anything_off`, free text. **Nobody could say what it was for.** It was
left over from the Test 0 schema (initial migration, 18 Sept, presumably T8's "anything
off?"). It appears in **no document**: not spec.md, not this file, not the build plan.
**Nothing has ever written it** (staging, 14 Oct: 0 of 5 answers). And it has been in the
**M1.1 insert grant** since 18 Sept, so any opted-in person could already write free text
into it that nobody would read. A column nobody can explain is how this became a surprise
rather than a decision. So it is recorded here, by name.

- **Renamed, not reused under its old name.** Putting "anything else you'd like to tell
  us" into a column called `anything_off` gives a field a second meaning. Nothing reads
  it, so the rename costs nothing, and a cap of **1,000 characters** goes on in the
  database.
- **(a) Deleted with the account** (Alex): the answer stays, with the person removed as
  now; the comment text goes. Free text can identify someone, and the privacy page already
  promises deletion. It is enforced in the database, at the moment the answer loses its
  person, so every way an account goes is covered.
- **(b) The admin page is enough for safety content for the first crowds** (Alex), on two
  conditions: the admin shows an **unread count** for comments, so an unread pile is a
  number and not invisible; and comments are on **M4.1's moderation rota at the same
  standard as reports**, "by 10 a.m. someone has looked" (build plan §8 M4.1). The reason:
  a comment may describe a person, and until A24's report-from-a-profile exists (M3.5) it
  is the only free-text way one can reach us from inside the app.
- **The V17 free-text rule does not apply, and why**: no other person can ever read a
  comment, only its author and the team. If that ever changes, the filter comes with it.
- **The privacy page did not mention the after-event answer at all**, so its deletion
  promise did not cover the comment. Two lines were drafted (below) and are now applied.
- **Status:** approved by Alex (14 Oct) as specified, and **built on staging**: migration
  `a16_comment_box`, harness P205–P208 (P03/P04 extended), the A16 box, the admin's
  Comments page and the unread count on every admin page (C13–C15).
- **No headcount and no names in policy copy, drafted or applied** (Alex, 14 Oct 2026).
  The page never says how many people can read comments or who they are. Who holds
  Access to the admin is recorded as a role, never a name. A comment is read in the
  admin, which is Alex's: there is no new category of reader to disclose. So the page
  says only that the field exists and how long it is kept. (A drafted sentence that
  named a headcount and two people was dropped.)
- **The privacy copy, applied** (Alex, 14 Oct; `src/public/policy.ts`, on the branch, not
  deployed): one entry in the list under "What we collect, and when", and one in "How long
  we keep things", each in the same shape as its neighbours, and nothing about readers.
  The retention line says the answer loses your name *when you delete your account*,
  because that is when the database removes it (until then the answer is linked to you,
  and is in your export). "Delete it" under "Your rights" said "Two things stay"; with the
  answer it is three, so that sentence was corrected in the same commit.
- **One condition on shipping it** (Alex, 14 Oct): **the page and the field go live in
  the same deploy.** The page first would describe a field that does not exist; the
  field first would be a promise not yet made. Nothing waits on a dashboard change: no
  one new is being given admin Access for this (Alex).

### Screen IDs reused, not renumbered (Alex, 14 Oct 2026)

- **What happened.** On 28 Sept the room design ("The room, then a small group, then
  solo") reused the crew screens' IDs for the new screens rather than retiring them:
  A10 became the room, A11 the small group, A12 its plan, A13 "I'm here" and A17 done.
  A15, the non-member view, was retired, because groups are invite-only. **Nothing said
  so.** The code and build plan §8 M3.3 used the new meanings; spec.md kept describing
  the crew design under the same headings in the present tense; and the issue form went
  on offering "A11-A13, A15, A17 - App, crew". **#6 and #8 were filed against it**: #6's
  button was on A9, and #8 is about W2's "Open in Maps" link, on the web crowd page.
- **Decided: reused, not renumbered.** Renumbering would make every past commit message,
  file header and doc reference ambiguous, for a cosmetic gain. What is fixed is the
  stale copy, not the numbering. One meaning each, from now on:
  - **A8–A9** — the crowd page (A8 before pinning, A9 after);
  - **A10** — the room;
  - **A11** — the small group;
  - **A12** — the group's plan: the spot poll, the plan, "Share spot & time with a friend";
  - **A13** — "I'm here";
  - **A14** — the group's own thread (the crew thread until 28 Sept);
  - **A17** — done;
  - **A15** — retired, not reused.
- **spec.md** now reads "A8–A9 — Crowd page", "A10–A13, A17 — Room and small group" (a
  short superseded note pointing at the design in force) and "A14 — Group thread". The
  crew vibe design and Tatiana's starting list moved here, verbatim, under "Vibe chips
  retired": spec A11 was their only copy.
- **The forms cannot drift again unnoticed.** `tests/unit/forms.test.ts` (F01–F03)
  requires both issue forms to offer exactly the spec's screen headings, **by ID and by
  title**, so a stale label cannot hide behind an ID that still exists. It went red
  against the old forms before they were fixed.

### M3.4: who can see whom in 1-on-1 (Alex, 14 Oct 2026)

Approved as proposed, all five calls as recommended. This closes the open item in Part 5,
"Future and beta features" (solo reconciled with the room).

- **A separate 1-on-1 list, not gated on the room.** Anyone at the gathering who opted in
  to 1-on-1 and passes the rule below, whether or not you have talked. The opt-in is
  two-sided, and the first message is a preset line.
  **The guardrails are what keep this from being a dating surface, and none of them is
  negotiable later without asking Alex:** no swiping, no free text, a spot from the venue's
  list and a time required, at most 3 open proposals, one proposal per pair ever.
- **The rule.** You see someone in 1-on-1 at a gathering only when all of these hold, read
  at the moment:
  - you can see each other on that gathering's people list (`can_see_at`: both opted in to
    meeting, the gathering live, neither hidden, no block either way). Solo only narrows
    this rule, never widens it;
  - both of you have turned on "Meet 1-on-1" there;
  - neither of you is out of 1-on-1 because of a report;
  - the women-only limit holds both ways: someone who chose "women only" sees, and is seen
    by, only women and nonbinary people who opted into women-only.
- **1-on-1 requires the meeting opt-in.** Switching meeting off switches 1-on-1 off too. So
  §7's "solo only, not in the room" is always 0, which is expected, not broken (noted
  in spec §7).
- **Women-only applies both ways.**
- **A reported person is out of 1-on-1, silently.** Any report on them, for any reason,
  including one filed from one of their messages (a report on them, since 16 Oct 2026), sets `hidden_from_solo` at once. They see
  an empty section, cannot propose, and are never told why: telling them would point at
  the reporter.
  **It must be reversible** (Alex: "a single bad report must not be a one-way door"). The
  admin's report queue gets a control that returns someone to 1-on-1 after review, logged
  like every moderation action. **Solo does not ship until that control exists.** It is
  deliberately separate from Unhide and Dismiss: a report can be wrong about hiding
  someone and still be a reason to keep them out of 1-on-1, so returning them is its own
  decision.
- **One proposal per pair per gathering, ever, in either direction.** A declined or
  expired proposal cannot be sent again, because a resend would reveal the decline.
- **Who reads what.** Your solo switch and your women-only choice are readable only by
  you (and the admin). Whether someone is out of 1-on-1: only the admin. A proposal is
  read only by its two people. The plan after an accept is a group of two, read only by
  its two members, under the existing group rules. The partner's Instagram handle comes
  through V17's crewmate branch.
- **A received proposal is a push: the eighth notification** (Alex). A18's rule is a ban
  on engagement bait, not a count, and someone asking to meet you is a real moment. It is
  written into spec A18 as its own numbered line, with its reason, in the same change
  that adds the database's kind (N08/N09 hold the two together).
- **Numbering.** The build plan's "P55+" predates the harness growing to P208; the solo
  cases start at P209. Review-only gatherings (V15) do not exist until M5.1. They go into
  the base rule then, so solo inherits them; until then the staging equivalent (seed
  gatherings and people, testers only) is inherited and tested.

### M3.4: the 1-on-1 lifecycle (Alex, 14 Oct 2026)

The lifecycle as proposed, with three of the five calls approved and two changed, plus an
addition. The visibility above (P209–P215) is accepted on its paired controls instead of a
case watched going red, and **flagged for the independent review** "so it gets attacked
properly rather than assumed".

- **A proposal: open → accepted, declined, withdrawn, expired, or closed.**
  - **Sending** is refused unless you can see them in 1-on-1 now, the gathering has not
    started, the spot is one of the venue's active spots, the time is in the window below,
    you have fewer than 3 open, and neither of you has ever proposed to the other there.
  - **Accept** checks the rule again, creates the plan, and silently closes every other
    open proposal to or from either person at that gathering: one 1-on-1 plan per person
    per gathering.
  - **Decline sends nothing.** To the sender a declined proposal is indistinguishable
    from an unanswered one, in every respect, until the start: it shows as sent, it counts
    toward their 3, and every rule that closes an open proposal closes a declined one the
    same way. Otherwise the difference would be the tell.
  - **Withdraw**: the sender's own, which frees a slot; the pair stays used.
  - **Closed, silently, for both**, when the rule stops holding: a block, a report that
    takes either out of 1-on-1, a hide, either switching 1-on-1 or meeting off, a pin
    removed, the gathering withdrawn.
  - **Expired** at the gathering's start. Every proposal vanishes for both then.
- **The times on offer (changed, Alex):** from 3 hours before the start **to 2 hours after
  the effective end**, in 15-minute steps, never in the past. Proposals still close at the
  start. "Rooms are keyed on before / at / after and I don't want 1-on-1 narrowed to before
  only. At a concert the obvious meet is afterwards."
  - Consequence, decided in the build: a plan that meets after the end would otherwise be
    `done` before it met. A 1-on-1 plan is therefore `done` at the later of the effective
    end and **one hour after its meeting time**. A group's is unchanged.
  - Consequence for the copy: preset lines 1, 2 and 5 are worded for meeting before ("walk
    in together", "before it starts", "then head in"). Until Tatiana's final five arrive,
    a time after the start offers only lines 3 and 4 (`soloLinesFor` in packages/shared).
    **Her five need to cover meeting afterwards.**
- **A 1-on-1 plan: spot set → live → done, or dissolved.** A group (`crews`) of
  `kind = 'solo'`, exactly two seats, created at accept in `spot_set` with the proposal's
  spot and time. It never forms, and takes no invites. Live from 3 hours before, as a
  group; the same thread, "I'm here" and A16. One group and one 1-on-1 plan per person per
  gathering: the database's "one at a time" rule is now per kind.
  - **No editing in v1** (approved). The spot and time are fixed, and one-per-pair-ever
    means a dissolved plan cannot be remade.
  - **It dissolves** when either person leaves (blocking the other leaves, as in a
    group); the other is told, "Your 1-on-1 for X is off", with no reason.
  - **Reports use H9's threshold (changed, Alex):** "A plan between two people is the
    highest-risk state in the product and can't have a weaker response than the browse
    list, but one malicious report shouldn't cancel it either." A report that trips H9's
    auto-hide dissolves the plan; one below it does not, whoever filed it. In the build,
    "trips H9" means H9 hid either person, the plan itself, or a message in its thread. An
    admin hide is a hide and counts the same way. A room message hidden by a report hides
    only that message, as before, and leaves the plan alone. *(16 Oct 2026: messages are
    no longer reported or hidden, so "a message in its thread" is gone; a safety report
    filed from the thread hides the person, which dissolves the plan — P244.)* **Both people get the
    plan-status notification, with no reason.** That includes the hidden person, which
    departs from #3's usual "never to a hidden person": otherwise they would walk to a
    spot where nobody is coming. Unhiding someone later does not bring a dissolved plan
    back.
- **Spotless gatherings (approved, with an addition).** A gathering whose venue has no
  active meeting spots has no 1-on-1: the switch is not shown and the database refuses it.
  **This must be counted, not silent.** The admin counts upcoming published gatherings
  with no active spots on the Venues page, beside the missing maps. **The risk, recorded:**
  if that number is high, 1-on-1 is absent from most of the city, and §7's groups-vs-solo
  comparison measures availability instead of preference. Read the count before reading
  that comparison.
- **The five lines are keys (approved):** the database stores 1–5, and the words live in
  packages/shared, so Tatiana's final copy needs no migration. Spec §5's drafts ship until
  hers land.
- **Notifications.** A received proposal is #8 (`solo_proposal`), to the 1-on-1 section.
  An accept tells the sender through #3. A decline sends nothing.
- **Both a group and a 1-on-1 plan at one gathering.** Allowed, and not refused for
  clashing times: a group's time is often set later, by its leader. The proposal sheet
  shows your group's spot and time. When both go live in the same run, **one day-of push
  names both**. "I'm here" is separate per plan. **A16 is one page:** everyone from both
  plans, each person once, and a tick on someone is recorded on every plan you shared with
  them. §7 counts each plan's Met in its own column.
- **Two calls made in the build, put to Alex** (answered in the next entry):
  - **Once you have a 1-on-1 plan at a gathering, you leave everyone else's 1-on-1 list
    there**, and your own section shows your plan instead of a list. This only narrows
    visibility. The alternative was to refuse a new proposal to someone already in a plan,
    which would tell the sender they have one. **Approved.**
  - **A server flag per platform** (Part 5, "Solo's user-facing name") is a row the admin
    switches, read by the app. It is not a database rule: the database cannot tell which
    platform asks. **Changed:** see the brake, below.

### M3.4: the brake and ending every plan (Alex, 14 Oct 2026)

Alex's answers to the two calls above, and to the hidden-person notification.

- **Leaving the list once you have a plan: approved.** "Dropping out of the list once you
  have a plan is right."
- **The hidden person told their plan is off: Alex's call, kept as a recorded exception**
  to #3's "never to a hidden person" (the lifecycle entry above says why).
- **The emergency brake is enforced in the database, not obeyed by the app** (changed,
  Alex): "H11, and this is the feature where it matters most." One flag, set only by the
  admin (the 1-on-1 page), logged both ways, which `can_see_solo` reads first. Pulled:
  - every 1-on-1 list is empty for every client, whatever it asks;
  - nobody can propose or accept (both go through the rule);
  - a received proposal disappears from its recipient's list. The sender's card still
    says "Sent", which is true and gives nothing away;
  - the app hides the switch and the section (`solo_available`), as presentation only.
- **Its three edges (Alex: "recommended on all three, with two clarifications"):**
  - **Plans already made stand**, with their thread and "I'm here". **Ending them is a
    separate admin action**, "End every 1-on-1 plan", its own button. Pulling the brake
    does not do it, and it does not pull the brake. "The brake is for 'this looks wrong';
    the dissolve is for 'something happened'. Same pattern as Return to 1-on-1 being its
    own decision. Log both." It tells both people in each plan "Your 1-on-1 for X is off",
    with no reason (hidden or not, as an H9 ending).
  - **Open proposals stay as they are**, so lifting the brake brings back those whose
    gathering has not started.
  - **A #8 is dropped, not deferred.** "A #8 that would have gone out while the brake was
    on is never sent, not queued for when it lifts — a late push about a proposal that
    may be about to expire is noise." Pulling the brake marks every unsent #8 sent to
    nowhere, with the reason. The delivery query picks no #8 while it is pulled. Lifting
    it drops any #8 still unsent, which can only be one a proposal racing the pull slipped
    in. P227 proves the drop at both moments, and that other notifications are untouched.
- **The per-platform switch stays, as cosmetic only, never a safety control.** Its purpose
  is the build plan's risk line (§9, "Solo mode reframes Pin'd as a dating app — in
  threads or at App Review"): App Review pulling 1-on-1 from iOS while the web keeps it. It
  hides the app's screens on one platform and nothing else. The database cannot tell
  which platform asks, so anyone holding a session can still read 1-on-1 through it. For
  safety, the brake.
- **Proofs:** P226 (the brake both ways: pulled, nothing; lifted, the same pair and the
  same proposal come back), P227 (the drop), P228 (plans stand under the brake; ending
  every plan is admin-only, tells both, and is logged). All flagged for the independent
  review (`docs/m3.4-review-brief.md`).
- **Copy, for Tatiana:** three of the current five lines (1, 2 and 5) only work for
  meeting before the event, so a proposal for afterwards has a choice of two. Her five need
  to cover both. Alex is getting the sheet, the five lines and the notification wording.

### Copy deferred to one pass (Alex, 14 Oct 2026, opening M3.7)

**The 1-on-1 sheet (A28), the five preset lines (A29) and all notification wording are
written in one copy pass later**, not milestone by milestone. Until then spec §5's drafts
stay in force as placeholders, marked PROPOSED where they live. Swapping them must need
**no migration**:
- the sheet and the five lines are already words in packages/shared, with the database
  storing only line numbers 1–5;
- notification bodies are written by database functions today, so the copy pass will move
  their words into packages/shared or a table the Worker reads. That change belongs to
  the copy pass and doesn't block it, but no new notification may hard-code wording
  anywhere a later swap would need a migration to reach.

The brief for the pass stands: three of the current five lines (1, 2 and 5) only work for
meeting before the event, so a proposal for afterwards has a choice of two. The final five
need to cover both. Alex: "Do not ask me about copy again this milestone."

**On the pass's list, by name** (so none is lost):
- the 1-on-1 sheet (A28);
- the five preset lines (A29);
- every notification's wording (A18 #1–#8);
- **a join**: someone joining your squad sends nothing today (M3.7). It is the point of
  the feature, and the creator finds out only by opening the app. A notification for it
  needs wording, and possibly a ninth kind, so it waits for the pass (Alex, 14 Oct 2026);
- squads' words (`SQUAD_COPY`: the list, the start sheet, the card, the refusals).

### M3.7: named squads, open to join (Alex, 14 Oct 2026)

**What Alex asked:** "A small group at a gathering gets a name and is open to join. 'Squad
going to the Dog & Bear beforehand': you see it, you tap join, you're in." His calls,
fixed:
- up to 8 people including whoever made it, refused at 8;
- anyone at the gathering who has opted in to meeting can join, not only people in the
  room and not only people you've posted with;
- a name, written by whoever creates it;
- it **replaces** M3.3's invite-only group: one kind of small group, not two;
- still one group per person per gathering.

**Approved as proposed** (one stop for the policy and the lifecycle, then built without
stopping), with the handles narrowing approved by name.

- **What a squad is.** A group (`crews`, kind 'crew') with a name (1–40 characters), a spot
  from the venue's active spots and a time, all fixed when it is started. A community
  gathering with no spots offers "at the gathering". The times are 1-on-1's window, 3 h
  before the start to 2 h after the effective end. Spot and time can't be edited in v1,
  because people joined on them. The name can be changed only while it hasn't passed the
  check, which is the only time nobody else can be in it. Eight seats, +1s counted
  (`least(party_total, 2)`, as `crew_members.seats` has always allowed). The database
  holds the eighth seat even against the service key.
- **Who sees and joins** (visibility.md §12m). A squad is listed to someone if all hold:
  - they're pinned there, open to meeting and not hidden;
  - its name is approved, and it isn't hidden;
  - its meeting time hasn't passed, and the gathering isn't withdrawn;
  - no member has blocked them, and they haven't blocked any member.

  Otherwise it's absent, not refused with a reason. Joining re-checks all of it at the
  tap. Every "that squad is gone" refusal (a block, full, hidden, women-only, past) is one
  sentence, so the wording never tells a block from a full squad (P231, P232). Members are
  named on a card only where the viewer could see them on the people list.
- **Women-only is inherited, not bypassed.**
  - A squad is "anyone open to meeting" or "women only", chosen at the start, and only
    by an eligible person.
  - A women-only squad doesn't exist for anyone ineligible: not listed, not joinable,
    whatever the request.
  - Someone with "women-only rooms only" makes, sees and joins only women-only squads.
    Their own squad is women only whatever they ask for, and switching the setting on
    takes them out of any mixed squad, as it takes them out of the general room.
- **Instagram handles are not shown in squads** (approved: "Open join means a stranger
  taps once and collects seven handles"). `share_crew` now counts only a 1-on-1 plan.
  Handles stay visible to a 1-on-1 partner and to connections (P234). CLAUDE.md's
  handles line is updated in the same commit.
- **States.**
  - Open (`spot_set`), from the start: listed once the name passes.
  - Live from 3 h before the start: the day-of push, combined with a 1-on-1 plan's.
  - Done at the later of the effective end and an hour after it meets (as 1-on-1).
  - Dissolved when the last person leaves. Nobody is told, because nobody is left.

  No "forming", no poll, no deadline, and a squad never dissolves for being small.
- **Two corrections to the stop as sent, made in the build:**
  - **A withdrawn gathering doesn't dissolve a squad.** It does what it does for every
    group: members are told by #3 and the group stays for them to talk it over. The squad
    leaves the list. (The stop had said "dissolved".)
  - **A hidden person leaves every squad**, silently, and unhiding doesn't put them back.
    The same goes for "women-only rooms only" switched on (mixed squads only).
- **The creator leaving changes nothing** (Q4: groups have no owner). The name, spot and
  time stay. The creator is recorded (`created_by`) only so that they alone can rename a
  name that didn't pass.
- **Joins and leaves send no notification** (no new wording this milestone). "A join" is on
  the copy pass's list by name, above.
- **The name check** (src/squad/; Alex: "Check it with AI on the same loose standard as
  photos: reject only genuinely harmful, approve everything else. Automate it; do not
  build me an approval queue").
  - **Reject** only: sexual content or propositions; slurs or hate; threats or
    encouraging violence or self-harm; targeting a private individual; selling drugs or
    the clearly illegal.
  - **Approve** everything else: crude, silly, chants, rivalry, drinking, emoji, other
    languages.
  - There's no `needs_review`: a call that can't decide is a failed attempt, retried, and
    never a verdict.
  - It runs through the photo check's machinery: a database webhook (the same Vault URL
    with the squad path, and the same secret, so there's nothing new to configure), the
    app's own call as the net, and the hourly sweep. It's streamed, aborted at four
    minutes, retried at most once, pinned to the US, and counted in the daily cap.
  - The name goes in fenced as data, so text inside it is read as a name, not an
    instruction.
  - **Counted, not silent:** the admin's Squads page shows names never checked, names
    whose checks keep failing, how long the oldest has waited, and recent refusals with
    the reason. One action, "approve anyway", is logged. That isn't a queue: nothing
    waits on it.
  - The harness's squads never go to the AI (P235).
- **Reports.** Anyone a squad is listed to, and its members, can report it. H9's
  threshold hides it: off the list and closed to joining, while its members keep it
  (P236).
- **What happened to the groups on staging** (all test data):
  - forming groups were dissolved silently, and open invites withdrawn;
  - set, live and done groups run on, unnamed, never listed and never joinable
    (`crews.legacy`);
  - `start_group`, `invite_more`, `respond_to_invite` and `my_invites` are revoked from
    sessions (P237).

  The room's once-only card at 3 now points at squads.

### M3.7: A15 reused for squads (14 Oct 2026)

A15 was retired on 28 Sept because invite-only groups had no non-member view and nothing
to request ("Screen IDs reused, not renumbered", above). Open join is exactly a non-member
view, so A15 is reused rather than given a new number: **A15 is squads on the pinned crowd
page** (the list, Join, "Start a squad"). A11 is your squad, and A12 its plan (no poll).
spec.md's heading is now "A10–A13, A15, A17 — Room and squads", and **both issue forms say
the same in the same commit** (Alex: "We fixed this exact drift this morning and it
misfiled two of Tatiana's issues"). F02 fails if they part.

### The thread pass: on iOS, Return always sends (Alex, 16 Oct 2026)

The room (A10), a squad (A11) and a 1-on-1 plan (A29) share one box, `Composer`. On the web
and with a hardware keyboard on a computer, **Enter sends and Shift+Enter makes a new line**.
**In the iOS app, Return always sends** — from the on-screen keyboard (whose return key
reads "Send") and from a hardware keyboard alike — **so a line break cannot be typed in the
app.** A long message wraps instead.

- **Why:** React Native's iOS text input reports no modifier keys, so the app cannot tell
  Shift+Enter from Enter. The only ways to tell them apart are a native module (none beyond
  the M2.0 list without a decision) or a return key that makes new lines and a Send key
  somewhere else — which is the behaviour Alex asked to change.
- **Deliberate, not a bug.** Nobody should file "can't add a line break on iPhone": this is
  the trade, chosen. Revisit only together with a native-module decision.
- The Send button stays for everyone; Return and the button are the same act (S29, S39).

### Reports are on people, not messages (Alex, 16 Oct 2026)

"I don't want people reporting individual messages. We report people, not messages. Keep the
chat clean."

- **Long-press anyone's message → "Report <name>" → a reason.** It files a report on the
  **person** who wrote it, in the room (A10), a squad (A11) and a 1-on-1 plan (A29) alike —
  the group threads had no report before. Your own room message still offers Delete.
- **H9 is kept, and its meaning stated:** "two taps from any person, crew or message" — from
  a message, report means **report its author**. Why not drop "message" from H9: removing
  message reports outright would have left the app with no report at all until A24 ships
  (reporting from a profile, M3.5), and H9's own reason is Apple 1.2 — a report mechanism
  wherever user content appears. Reporting the author from the message keeps the taps where
  the content is, while only people are ever reported.
- **The report records where and when, never what.** It carries the room or the thread and
  the message's own time, so the admin can go and look; it keeps no message text. The
  privacy page says so. The database checks the place and time name a real message by that
  person that the reporter can read — the context cannot be forged.
- **Who may report from a message** is exactly who could report the message before —
  anyone who can read it — so the room's read-only days still work: the people list
  closes 24 hours after the effective end, the room stays readable for 30 days (Q11), and
  the plain person report (which follows the list) would refuse there (P245). Never yourself, never across a block, never while hidden (Q39).
- **What the old rules became:** a safety reason hides the PERSON at once (no message is
  hidden any more); any report still takes them out of 1-on-1; a 1-on-1 plan is called off
  when the person in it is hidden — which a safety report from its thread does — and no
  longer by a hidden thread message (P244); a squad's H9 hide was always driven by reports
  on the squad itself and does not change.
- **The table:** the message-report permission is dropped now. The message columns
  (`target_message_id`, `target_room_message_id`, `reported_content_snapshot`) and the
  `'message'` kind stay, read-only, so the admin's history stays readable, and go in a
  later migration once nothing reads them. The message reports still open — 59 on staging,
  never shown by the admin, which lists person reports only — were closed as dismissed,
  each logged (P247). People they had already taken out of 1-on-1 stay out until "Return
  to 1-on-1": dismissing a report never returns someone, as before.
- **The admin's queue** shows, under each report, where it came from: the room (its number,
  women-only or not) or the squad or 1-on-1 plan's thread, linked to its gathering, the
  message's time, and the room or thread id. A report from a profile says so.

### Removal is on a faster path than everything else in a thread (Alex, 16 Oct 2026)

In the room and the group threads (the thread pass, 16 Oct 2026), new messages arrive over
Realtime, arrivals and "I'm here" come with the shell's refresh (60 s in the room, 30 s in a
group's card), and a cheap "since" poll is the net (60 s while Realtime is healthy, 10 s
while it is down). **Removal is checked every 15 seconds**, on its own: one ids-only read of
the newest 50 messages, dropping whatever is no longer readable.

- **Why removal gets its own faster path:** nothing that removes a message from someone's
  view is ever broadcast. A deletion is a removal nobody else receives (L9); a person
  hidden by a report, blocked, or gone leaves the room's read rule with no event at all.
  The urgent one is the person **hidden for a safety reason**: everyone with the room open
  must stop seeing their messages promptly, and a minute was too long. It was 15 s before
  the thread pass (by accident, inside the full reload every 15 s); it is 15 s now on
  purpose, for one cheap query rather than the reload.
- **Why everything else can wait longer:** an arrival or an "I'm here" a little late harms
  nobody, and they cost a full shell read.
- **If message-level hiding ever came back**, this needs revisiting with it: a message
  hidden by a report would be a removal too, and would want the same path or a faster one.

### The app feels alive: one way to press, quick motion, haptics (Alex, 16 Oct 2026)

Polish only, no navigation changes.

- **expo-haptics is approved** (57.0.3, Expo SDK 57's own version) — the only new
  dependency, and a native module, so it reaches the phone with the next build. **No
  Reanimated:** the bundle already takes ~15 s to open on the mobile profile, so motion is
  React Native's own Animated.
- **One pressable, `Tap`** (app/src/components/Tap.tsx), the same pattern as AppScreen and
  the composer; every Pressable in the app was swapped to it, and S45 fails if anything
  draws a raw one (proved by running it on the old code). It scales down a touch and springs
  back; on the web a card lifts and grows a touch under a pointer and a button brightens.
- **Haptics:** a light tap on the primary acts — pin, send, join, propose, accept; the
  selection tick on chips, radios, checkboxes and tabs; nothing on passive taps or
  scrolling. **Never on the web**: expo-haptics would vibrate an Android phone, or work
  around iOS Safari, from a page that never asked to.
- **Motion:** lists and cards fade and rise in, a little staggered; tabs crossfade (150 ms);
  a new message slides in from its own side; pinning lands with a small spring and the
  success haptic. Nothing over ~250 ms — a staggered list lands within 260 ms.
- **Reduce Motion** (iOS, or the browser's prefers-reduced-motion): scales, rises and fades
  go instant, and the tabs cut; **haptics stay** — they are not motion (S46).
- **The Worker's pages:** plain CSS only — hover colours ease in over 150 ms and a card
  lifts a pixel, only with a pointer and only without reduced motion.
- **Auto-submit for TestFlight is the `--auto-submit` flag, not an eas.json key.** The
  requested `"autoSubmit": true` in `app/eas.json`'s internal profile was checked with
  eas-cli 24.7.0's own validator first: it allows no unknown keys, and the line made the
  whole file invalid — every profile, production included (`"build.internal.autoSubmit" is
  not allowed`). So `app/eas.json` is unchanged, and CLAUDE.md's internal build command
  carries `--auto-submit` (which uses `submit.internal`) and the `cd app` that keeps EAS from
  writing a junk `eas.json` at the root (now gitignored there).

### My Events as each event's home (Alex, 16 Oct 2026 — recorded, not scheduled)

My Events becoming a WhatsApp-style home for each event: the main room at the top (working
name **"Everyone going"**), then the squads I've joined, then the squads open to me that I
haven't joined. A candidate for before the first crowds, because getting back to your squad
on the night is currently 3–4 taps deep. Recorded in spec §6, "Recorded, not scheduled";
not built. *(Built the same day — "A19: My Events is the home for your chats", below; it
has left the "Recorded, not scheduled" list.)*

### A19: My Events is the home for your chats (Alex, 16 Oct 2026)

"On the night, standing outside a venue, nobody can find their group. Every chat I belong to
has to be one tap from this tab."

- **The screen** is spec A19's "In force since 16 Oct 2026": each pinned event a section,
  tonight's on top; under it "Everyone going" (the room), your squad, your 1-on-1 plan, then
  the squads you could join (a tap offers to join, never opens a thread); past events folded
  below; a dot on the tab when anything is unread. A main screen now (CLAUDE.md).
- **One call: `my_chats`**, SECURITY INVOKER — read as the person under the rules already in
  force, so it adds no rule about who sees whom (P248, P251 prove it reads as you). **Measured**
  (measure:thread, same data, real Chrome): opening the tab is **1 request and 599 ms** to the
  event on screen, against **4 requests and 640 ms** for the M3.2b list (which also made one more
  per past event, and showed no chats). The call itself: 116 ms median, against 174 ms for the
  old list's reads. The tab's dot shares the same query, refreshed once a minute.
- **It was slow first, and the plan said why.** The first my_chats took ~650 ms a call: the
  unread count put every message in the room through the room's read rule (~2 ms each under
  RLS) before comparing times. EXPLAIN ANALYZE as the person showed the time bound in the
  Filter, behind the read rule; written as a scalar subquery it became an index condition and
  the body went from 549 ms to 25 ms (20261016195609). The count also stops at 100 (the badge
  says 99+). Lesson kept: **under RLS, a bound on a non-leakproof function call is applied
  after the policy, not before — make it a parameter, and read the plan as the person.**
- **Unread needs a seen time; groups had none.** Squads and 1-on-1 plans get the room's:
  `crew_members.last_seen_at`, marked as a thread comes into view, at most once a minute while
  it is, and as you leave it. **Sealed like the room's since L11**: no column grant, so nobody
  reads it through the API, the person included — a seen time other members can read is a read
  receipt. The count reaches only the caller's own through two owner-only helpers. The export
  (`my_record_times`) now carries both seen times, the room's too — it had left the room's out.
  The A23 export's read of your groups names its columns: its `select("*")` would have been
  refused once the column was sealed, and its `Promise.all` would have dropped your groups from
  the export silently.
- **Pinned but not open to meeting:** the event with a line saying how chats appear, and the
  way to A27. Not an empty section.
- **Past chats** open read-only (the group thread now says so, as the room did) until 30 days
  after the read-only day begins (Q11), then the event stays with no chat.
- **Found while building this, then fixed (Alex, 16 Oct 2026):** nothing deleted squad or 1-on-1
  messages — the 30-day purge covered room messages only, though Q11 and the privacy page say
  threads go at 30 days. `admin_delete_expired_crew_messages` now deletes them on the room's rule
  and schedule (effective end + 24 h + 30 days, daily at 09:15 UTC; 20261016211217, P254).
- **The crowd page (A9) is unchanged** — another way into the same chats.

### #14: the copy says what the product does — the room at 2, going together at 3 (Alex, 29 Oct 2026)

Tatiana (#14) read "crews form at 5" while a room had opened with two of them in it. The
product was right (the room opens at 2, `my_rooms`; "enough to go together" at 3; the mix at
5, Q3); six public lines still described the crew design retired on 28 Sept. Alex: "draft
all four lines yourself. Don't wait on me. Flag which one is the App Review line."

- **Rewritten, PROPOSED (Tatiana's to reword):** W2's rule line (`THRESHOLD_EXPLANATION`);
  the count's next step (`countLine`: "1 more and the room opens" at 1 open, "1 more and
  there's enough to go together" at 2, nothing from 3 — it said "N more and crews form" at
  3–4); W1's card ("people meeting up" on the same 5+ signal, was "crews forming"); the
  About page's two paragraphs (crews, and "there are no direct messages").
- **`ROOM_OPENS_AT = 2` and `GO_TOGETHER_AT = 3`** in `packages/shared`; C16 reads the 2
  back out of `my_rooms`, so the copy and the database cannot part. `THRESHOLD` (5) stays
  for what 5 still means: the mix, and the room's cards folding.
- **The App Review line is load-bearing, not copy** (`CREWS_MEET`, under the house rules
  on every crowd surface and on the terms page): now "Squads and 1-on-1s meet at the event
  itself or at a public spot near it, chosen from a short list — never at a private
  address." — H5 as amended, which the database enforces. **"Before doors" was dropped
  because nothing enforces it:** squad and 1-on-1 times run from 3 h before the start to
  2 h after the end (`solo_time_ok`, M3.4, approved 14 Oct). Spec §5 said the line tells App
  Review meetings happen "before the event" (H10). **Settled (Alex, 29 Oct): keep the times
  and the line as rewritten.** "We widened it deliberately on 14 Oct, and changing the
  product so an older sentence stays true is the wrong way round. The guardrail that matters
  is 'a curated public spot, never a private address', and that holds at any hour." Recorded
  against M4.1 rather than acted on: meeting a stranger after a late event is a different
  risk from meeting before doors, and that is what the 14 Oct change introduced.
- **Not changed, Alex's (legal text):** the terms page still says "Once 5 people who would
  like to meet have pinned in, small crews can form" (`src/public/policy.ts`). Proposed:
  "Once two people who would like to meet have pinned in, they can talk in the event's room,
  and go together in a squad or 1-on-1, at the event or at a public spot near it."

### main is what is running (Alex, 29 Oct 2026)

**main moves when work is deployed, harness-green and browser-checked**, as M3.3 did on 6
Oct. **The phone walk gates closing a milestone, not merging.** main was fast-forwarded the
same day (`fa14dee..d541e57`), so it now matches pind.social. CLAUDE.md, "main is what is
running", carries the rule.

Why: main sat 75 commits and 34 migrations behind the live site, because the merge waited on
a phone walk, which waited on a whole-loop walk, which waited on everything being built. A
main that cannot reproduce the live site is the broken repo CLAUDE.md warns about; "a gate
that produces the exact state it exists to prevent is the wrong gate." It also meant no
"Fixes #N" ever fired, since GitHub closes issues only from the default branch, so issues
were closed by hand on 29 Oct. A merge waits on neither the phone walk nor the independent
reviews: what it merges is already live.

### #17: 1-on-1 "Let's meet up!" — answers before the rule is written (Alex, 29 Oct 2026)

The lifecycle: an invite with no spot or time ("Let's meet up!"), under today's proposal
rules → accepted, it is a **pair**, not a plan (a `solo` group in `forming`, with no spot and
no time) → either suggests a curated spot and a time, the other confirms → **the plan**
(`spot_set` → live → done, or dissolved, as today). **A spot must be chosen before it is a
plan; reordering when it is picked is fine, removing it is not** (Alex: meetings happen only
at curated public spots — the safety guardrail and the App Review answer).

- (a) **A pair can chat before a spot is chosen** — that casualness is the point. It is a new
  visibility surface: the plain-English rule comes first and waits for Alex's OK, then the
  harness cases and an independent review, like anything else.
- (b) A pair that never picks a spot **expires at the gathering's start**, as a proposal does
  today. No new concept.
- (c) **Instagram handles only once it is a plan** (V17), never in a pair.
- (d) **No new notifications.** "We went from five to seven without a decision and a ticket is
  not going to take it to nine." If "plan made" must reach someone, it folds into #3, plan
  status, which already covers formed and spot set.
- (e) **A pair counts as your one 1-on-1** at that gathering.

### #18: an ended event says so — and its last 24 hours stay writable (Alex, 29 Oct 2026)

Approved: A9 for an ended event says "This event has ended", with the date, venue and
address, and offers no pin, share, notification prompt, "Start a squad" or 1-on-1 list. It
never says "You're the first here" (that card ignored the end). Each chat it had (room,
squad, 1-on-1) shows by phase: **the last day** (writable until 24 h after the effective
end), **read-only** for 30 days after that (Q11), then **cleared**, with a line and no
button. A group of 3+ keeps "Who did you meet?" → A16 for its 7 days. **The last 24 hours
stay writable:** "That's when people say it was good to meet you, which is the only moment
this product exists for."

### #16 on hold; the terms page is Alex's (29 Oct 2026)

#16 (squads as request-to-join, sections) stays `ready` and untouched until Alex has talked
to Tatiana: not built, not redesigned. The terms page's crew sentence is Alex's to rewrite
(legal text); the #14 entry above holds a proposal.

### M4.2: the review fixes — 1-on-1 and squads (Alex, 29 Oct 2026)

The two independent reviews (`docs/m3.4-review-findings.md`, `docs/m3.7-review-findings.md`)
found 14 faults; every one was re-run and reproduced before anything was changed, and a
probe found two more (F3 in the women-only room; a block racing a squad join). Alex approved
the rules as one batch. Migrations `20261029140204` – `20261029141837`; plain English in
`docs/visibility.md`, "Since 29 Oct 2026"; cases in `review-m3.4`, `review-m3.7` and
`m4-2-fixes` (P255–P263), all now in `test:policies`.

- **R1** — "women only" in 1-on-1 only for the eligible; losing eligibility turns 1-on-1 off
  there. "Silently making someone visible to more people than they chose must never happen by
  default."
- **R6, F4, the D1 race** — one person, one thing at a time: join, start, accept, block, hide,
  the women-only switch and an eligibility change take that person's lock before reading.
  Race cases count that the race was actually exercised, and fail if it was not.
- **F1, F2** — a hidden person's words go from squad and 1-on-1 chats as from the room, and a
  hide takes them out of every group in any state.
- **F3** — losing eligibility leaves every women-only room and squad; earlier messages stay
  ("they were eligible when they wrote them, and deleting them would punish someone
  retroactively").
- **Rule 5, silence** — no departure is announced anywhere, and none stores a reason. The
  women-only room had no Leave, so leaving it while staying in the general room could only
  mean an eligibility change; **Alex chose to add an ordinary Leave** (option a). Leaving is
  remembered so placement does not undo it; choosing "women-only rooms only" again clears it.
- **R2** — at the start a declined request expires as an unanswered one does; the recipient's
  answer is kept for their export and the metrics only.
- **R5** — a request's push is checked at delivery: request open, sender not hidden, no block.
  "A hide that doesn't stop his last message" was the part that mattered.
- **F5, F6** — a +1 takes a seat; a full squad refuses it in words, on both A26s.
- **F7, F8** — a refused name cannot be resubmitted (case and spacing ignored); 3 renames per
  squad a day; **one squad at a time (still the per-kind index), and 3 starts per person per
  gathering** — the start, leave, start loop; one AI call per name (a 10-minute claim).
- **D1, D2** — accepted as designed; D1 only because blocks and hides were proved to win
  (D1-a/b/c held; the race was fixed).
- **D3, option (b)** — a squad is never delisted by one report: hidden from the reporter, to
  the admin queue, delisted at two reports from different people or by the admin
  (`admin_set_squad_listed`, which can also list it again). Members cannot report their own
  squad. H9 for people is unchanged.
- **Found, not fixed (outside the batch):** a block takes the blocker out of a shared squad
  only while it is forming, set or live — so after the night, blocker and blocked can share a
  finished squad's chat for its last 24 hours. For Alex.

### A block holds in every state and costs the blocker nothing (Alex, 29 Oct 2026)

Found while fixing the reviews: a block took the blocker out of a shared group only while it
was forming, set or live, so for the 24 hours after the night blocker and blocked shared a
finished squad's chat — "the window where it matters most — that's when someone blocks after
actually meeting a person". Now a block removes the blocker from every group they share with
the blocked person, in any state except already dissolved, silently: squads, 1-on-1 plans and
older groups.

**V23 changes (option b):** leaving a finished group by blocking keeps your ticks with
everyone else in it; never with the person blocked, both ways. Alex, for the record: "a block
is the only safety tool the person being harmed operates themselves, so it must cost them
nothing. If blocking one person in a squad of five also erases the connections you made with
the other three, blocking has a price, and the people most likely to need it are the ones most
likely to decide it isn't worth paying. A hide is different and should keep working as it
does — that's moderation removing someone for their own behaviour, so the loss is theirs."
Migration `20261029143155`; P264, P265.

Rule 9, confirmed: one squad per person per gathering at a time (the per-kind index); the cap
of 3 counts sequential starts. No contradiction with M3.3's one-group rule.

**Settled (Alex, 29 Oct):** a block during the night (the group live) keeps the blocker's ticks
with everyone else too — "same principle: a block must never cost the person who uses it"
(`20261029150502`, P266). A block before the night keeps nothing: nobody has met yet.
- **Follow-up, same day:** the morning-after push (#5) now asks "Did you meet up?" of anyone
  who keeps "Who did you meet?", a blocker kept by V23 included (`20261029145956`). The full
  harness caught it (P174): Ann blocked Ben in a finished group (P172) and was then sent the
  no-group question about a night she had a group for.

### M4.4: community sources — the City feed, top-ups and the Community caps (Alex, 29 Oct 2026)

From the community pipeline diagnosis (the tab was 28 hand-entered series, nothing new since
16 Oct, nine places in the next 30 days, Barbara Hall Park 13 of 47). Alex chose:

1. **The City of Toronto's Festivals & Events open data feed is a source** (`source = 'city'`),
   imported nightly at 07:30 UTC and published by the same publisher as everything else —
   score floor and caps, never around them. Open Government Licence – Toronto; the licence
   line appears wherever a City listing does (W1, search, W2, the app's crowd page). Not the
   share image. **Held** (`cities.city_feed_publishing = false`) until Alex has seen the
   City listings' score spread; while held they import, are scored, and each is logged
   `city_feed_held`.
   - Categories: a listing is left out only when *every* category is Theatre, Live
     Performances, Music, Comedy, Dance, Film, Nightlife, Virtual/Online or Camp.
   - One gathering per day for a run of four days or fewer; longer runs skipped except a
     weekly repeat, which takes each listed day.
   - Chips: Farmers' Market → markets, Run/Walk → running, Trivia → games, Environmental and
     Tour → outdoors; the rest none.
   - Organiser: "presented by", or failing that the contact **address** (not its domain — a
     domain would make every City-run programme one organiser, capped at two a week).
   - Skipped as the Ticketmaster import skips: no time (the feed writes midnight), and no
     single address with coordinates.
2. **Top-up:** a series the liveness check calls *confirmed* with fewer than 21 days of
   dates gets drafts to `community_weeks` (8) ahead, its pattern read off its own dates
   (weekly, fortnightly, the nth or last weekday of the month, one local time). Dates that
   fit no one pattern add nothing and are named in the run's counts. Still no recurrence
   in the database.
3. **Community has its own fill** (Alex chose this when the build found the 50-a-week target
   counted Community rows and was already full, so unscored top-ups would never publish).
   The 50 is the Events tab's. Community: **2 per venue and 2 per organiser per week**,
   hand-entered series included; **hand-entered series are not scored and need no score —
   caps only**; City and Ticketmaster-on-Community rows need the floor. When a cap bites:
   score, then the earlier date. The old "community slot" is gone: it tested
   `source = 'community'`, a value the enum never had, so it never fired.
4. **Ticketmaster's Miscellaneous / Fairs & Festivals, Food & Drink, Hobby/Special Interest
   Expos and Community/Civic go to Community** (`gatherings.tab`, set from the source and,
   for Ticketmaster, from `public.tab_for_classification`, only while never public). The
   rest of Miscellaneous stays Events: its genre-less rows are club nights and parties.
5. **Multi-day festivals as one gathering a day** — done for the City feed. **Not done for
   Ticketmaster:** its multi-day listings carry no end date, and the only three in Toronto
   on 29 Oct were two season-ticket packages and a two-day pass. Asked, not invented.
6. **The excess already published was withdrawn once, as Alex's decision** — 14 dates
   (Frontrunners' Saturday run, and Snakes & Lattes' third and fourth of a week), keeping
   pins first, then the score, then the earlier date (`scripts/community-cap-withdraw.mjs`).

Organisers for the 28 series: Frontrunners Toronto (3), Snakes & Lattes (7), Toronto
Bicycling Network (5), Toronto Ornithological Club (2), libraries by branch (Port Union 3,
Kennedy/Eglinton 1), Pub Chess Toronto; the rest their own. Migrations `20261030010647`,
`20261030010649`; P276, P277; CF01–CF12, CY01–CY15, TU01–TU08.

#### M4.4, after the first score spread (Alex, 30 Oct 2026)

The 30 Oct 08:00 run scored the City feed by the Events rubric: **0 of 184 events reached the
floor of 60** (148 under 20; the best a music night at 55; every farmers' market 8–15 for "no
pre-event meetup culture"). The rubric was measuring the wrong thing, not finding weak
listings. Alex decided:

1. **The City feed has its own Community rubric** (`COMMUNITY_SCORING_SYSTEM`, `rubricFor`):
   social by design 30, easy to come alone 20, aged 19–35 20, a set start at one place 10,
   recurring 10, free 10; capped at 10 for under-19 audiences, at 35 for talks, exhibitions
   and shows you watch. It is the wording of "Community gatherings are first-class" above.
   Only the City feed uses it: Ticketmaster rows on Community keep the Events rubric. The
   City drafts were re-scored with it (`scripts/rescore.ts --source city`), and **the feed
   stays held until Alex has seen that spread too**.
2. **Ticketmaster multi-day listings stay skipped.** They carry no end date, and the ones
   seen are season tickets and passes, not festivals. Item 5 above ("one gathering a day")
   is the City feed's rule only.
3. **A weekly repeat over four days is admitted only when it is on one day of the week**
   (the listing's ticked `repeat_weekdays`; none readable counts as several). Exhibitions the
   feed marks "Weekly" because they open most days are skipped as `weekly_several_days` —
   33 of the 41 long weekly events on 30 Oct, 797 of 1,048 drafts. A weekend market ticked
   Saturday and Sunday is skipped too (Downsview Park Merchants Market). CY08, CY16.
4. **The seven series the top-up cannot read stay as they are** — the four TBN rides, Blood
   on the Clocktower (Annex), Accessible Birding at Downsview Park and the Ornithological
   Club's Woodbine Park walk. No pattern set by hand; the run keeps naming them.

The Community rubric's first spread (249 drafts, 149 events): 3 events cleared 60; farmers'
markets 42–50; one weekly tour 45 on six Sundays and 60 on two. Alex decided, the same day:

5. **The City feed's floor is 45** (`cities.city_score_floor`, in the admin's settings and
   saved through `admin_save_publish_settings`). Everything else, Ticketmaster on Community
   included, keeps `score_floor` (60): the two rubrics are different scales. CF09, CF13.
6. **A City event is scored once and every date carries that score** (`shareScores`,
   `cityEventKey`): a weekly event is on every week or not at all, and a new date of an
   event already scored costs no call. A12, A13, CY19.
7. **A listing named only by its place and a time takes its programme's name** — the City's
   Play Mobile sessions ("Falstaff Park - 11 a.m. to 1 p.m." → "Play Mobile"), from the
   feed's `calendar_name`. Only when everything after " - " is a time and the part before
   it is the listing's own place: `calendar_name` is usually a department's calendar
   ("Tourism"). Drafts already imported were renamed once. CY17, CY18.
8. **The hold stays on until Alex switches it from the admin**, after seeing the exact list
   (`scripts/city-preview.ts`, which plans from tonight's inputs and writes nothing).
9. **"A market you browse" is 15-20 of the 30 social points** (was 10-15, which held every
   Saturday farmers' market at 27-32), and the City markets were re-scored with it.
10. **Two City listings at one venue within 90 minutes are one gathering** — the duplicate rule
    the import already applied against other sources, now between City listings too. The
    lower event key keeps it; the other copy is not seen, so its drafts are dismissed (Toronto
    Sunday Market was listed twice). CY20.
11. **Play Mobile is left out**: its drafts are marked "never".
12. **The hold came off on 30 Oct 2026** (Alex: "switch it on yourself, run the publisher").

### UI pass 1: the screen review and what it decided (Alex, 30 Oct 2026)

The design pack is `docs/design/ui-pass-1/` (README.md is the spec; it wins over a mockup).
Group 1, look and copy, was built section by section on `ui/pass-1` and checked in Chrome
against each mockup. Alex accepted every departure from the mockups listed when it shipped
(no "message them" on Connections, "N people in the room" not "here right now", no Report
or Block on the person sheet yet, Skip kept on "Where", the dropdown sheet for the date of
birth, no count on the women-only card). The calls on the rest:

1. **H5 stands.** "Add a place" (squads and 1-on-1) picks from the venue's nearby curated
   spots or "at the event itself". **No free-text addresses.** The time may be free text.
   The App Review line (`CREWS_MEET`) stays true and stays on the terms page; the crowd
   surfaces no longer carry it (UI pass 1, rule 3).
2. **Keep in touch is a request and an accept, like 1-on-1.** It replaces Q6's invisible
   mutual ticks. One person asks; the other sees "X wants to keep in touch" in Connections
   and accepts or says "Not now". **"Not now" is silent to the sender.** The 7-day window
   after the effective end is kept. Q6 is marked superseded.
3. **Bio: no.** "A bio is a V17 bypass" (M3.1) stands.
4. **"I'm here" keeps Q7's required one-line description**; the night's switch asks for it.
5. **"How was it?"** (Great / Okay / Not for me, optional, no text box) is a new column on
   `survey_responses`.
6. **A16's person cards and Settings' "Open to 1-on-1 chats"** are built with the
   keep-in-touch and 1-on-1 changes, not before.
7. **Group 2 approved:** 1-on-1 (opt in by switch, request from the profile, requests in
   Connections, accept opens a chat, place from the curated list and time optional, no
   confirmation step) and keep in touch, with the calls above. Their policies and
   lifecycles are explained in plain English and approved before they are built, as
   always.

Also from the review: a squad stays capped (a full squad says "This squad is full."), and
"Not now" on any request never tells the sender.

### UI pass 1, group 2: how it was built (30 Oct 2026)

Built and harness-proved on `ui/pass-1` (P278–P297, `tests/policies/ui-pass-1.test.ts`);
**flagged for the independent review before real users see it** (`docs/ui-pass-1-review-brief.md`).
What the build added to the calls above, so nobody has to rediscover it:

- **E** "How was it?": a new column; the insert grant narrowed so the old questions and the
  comment can no longer be written; past rows untouched.
- **D** "I'm here" on the night: its own table (`arrivals`, no grants), read only through
  `here_now`; one switch also marks the squad's arrival (A13 now goes through it). "N here
  now" is a count for anyone pinned there; who and their line only for someone sharing a room
  or a squad with them.
- **C** a squad's words: **the whole card is the name check's text** (`squad_card_text`), so
  details and time are listed only once that exact text has passed, and an edit goes back to
  the check. A filter refuses handles, links, emails and phone numbers first. A squad's
  `meet_at` is now the gathering's start (its time is words).
- **A** 1-on-1 (**superseded 31 Oct by round 3, item 10: per event again**): the account switch is read in one place (`solo_choice`); **the old pin flag is
  kept only as a narrower, per-gathering override** for app builds already installed, cleared
  everywhere by the migration and by switching the account off. A request no longer needs the
  venue to have spots (a place is optional).
- **B** keep in touch: its own table (`keep_requests`, no grants). A room counts as crossing
  paths only when both spoke in it (call d). The badge counts an accepted keep-in-touch, and
  keeps one earned by a matched "we met".
- **Two instruments moved with the rules**: `solo_people` and the admin's 1-on-1 metrics read
  the pin flag and would have listed or counted nobody on the account switch; both now ask
  `solo_choice` (`20261030174802`).
- **Checks rewritten to walk the new flows**: `check:pair` (two sessions, a silent "Not
  now"), `check:after` (a request accepted by the other person as themselves), plus
  `scripts/ui-shots*.mjs` for the mockup comparisons.

### UI pass 1, round 2: shared rules, not per-screen fixes (Alex, 30 Oct 2026)

Alex's round-2 list after walking build 19's screens. Each fault had been met on one screen,
and each is now a rule in shared code with a test that fails when a screen goes its own way.

- **Every screen and every step opens at the top.** "Where in the city?" and "A few things to
  say" opened at their foot. Not a scroll fault of either page: a step is drawn inside the
  same frame as the one before, so it kept that step's scroll, which had ended at Next.
  AppScreen now takes the route's `step` and scrolls to the top when it changes, and a
  component with steps of its own calls `useStepTop(step)` (WhereStep, IdentityStep's code).
  S56 finds every file that changes step and fails one that does neither; S57 fails any
  other code that scrolls a page.
- **Wherever you type, the frame makes room for the keyboard.** The squad form was a Modal of
  its own that knew nothing of the keyboard; the chats relied on KeyboardAvoidingView, which
  measures the keyboard against its own frame and gets it wrong when anything sits above it.
  Now `components/keyboard.ts` measures what the keyboard covers (its own frame on iOS, the
  visual viewport on the web), and the two frames that hold every field, AppScreen and
  SheetFrame, give up exactly that, then keep the focused field and room for its button in
  view. Every sheet is SheetFrame. S52 fails a screen that measures the keyboard itself, S53
  a Modal of its own, S54 a frame that stops making room, S55 a field in a scroll of its own.
  Checked in Chrome with a stand-in for iOS Safari's keyboard (`KEYBOARD=1
  scripts/ui-shots-room.mjs`): in the room and a squad the newest message stays over the
  box, and the box on the keyboard, before and after typing; both ends of the squad form stay
  above it. The iOS build walks the real one.
- **In the room is not at the venue.** "Here" meant both. The room's words now say "in the
  room" ("You're the first in the room", "4 in the room"); "I'm here" is "I've arrived", with
  its own count ("2 have arrived") on its own row, below the Meeting Room and the squads, and
  only on the night (3 hours before to the end). Same switch, Q7's line, same visibility.
  S58 fails room copy that says "here"; S59 fails the crowd page out of that order.
- **The ninth notification: a keep-in-touch request** (spec A18 #9), the same as a 1-on-1
  request: push, email without a device token, its own switch, read again at every attempt
  (a request taken back, answered, or from someone since hidden or blocked is not sent), and
  never to a test person. P298-P299.
- **A missing 1-on-1 button always says why.** Alex opened Tati's sheet on The Wrecks and
  there was no button. Diagnosed from the data, not guessed: Alex's switch was on, his pin
  open, the event hours away, no earlier request and no 1-on-1; Tati was the only other
  person open to meeting there, and **her account switch was off**. It defaults to off, and
  the 20261030174015 backfill carried only people who had the old per-pin switch on at an
  upcoming gathering, which she never had. Not a code fault; the fault was the silence. The
  sheet now always holds the button or one line where it would be (`oneOnOneState`, shared):
  "Requests close when the event starts", "Turn on 1-on-1 chats to send requests" with the
  switch itself, "You already have a 1-on-1 at this event", "1-on-1 chats are paused right
  now", "Request sent ✓", and for every reason on the other person's side, one line: "Tati
  isn't taking 1-on-1 requests". It never says which (their switch, who they take requests
  from, a 1-on-1 they already have), and every fact it reads is the viewer's own or
  solo_people's existing answer, so it shows nothing the missing button did not. A full
  profile (A22), outside any gathering, says requests are sent from an event's page and links
  the next one you share. O01-O04.
- **The chat leads.** The squad page carried a card, Share, an "I'm here" form and Leave above
  its thread. Now every chat is the header, one optional line, then the conversation: the
  place and time ride in the header, the night's "I've arrived" is one slim row with "Later"
  (put away for that squad, on that device), and details, sharing the event, Edit, Leave or
  Call off and "Get the app" are in the header's ••• sheet. The room's row of faces moved
  into its info sheet; "three of you, go together" is one line. S60-S61.
- **Not done: the staging app's Apple ID** for `submit.internal.ascAppId` (item 7). The
  number did not come through in the message, and Alex chose to build without auto-submit
  rather than wait.

### UI pass 1, round 3 (Alex, 30 Oct 2026)

- **1-on-1 is per event again, switched on from the crowd page** (item 10; reverses call a).
  The account switch lived in Settings, where Tati had it off without knowing; that is the
  failure. Now one switch per event, "Open to 1-on-1 chats at this event", with who can see you
  for 1-on-1 as its second line, on the existing pin flag. It sits under "Open to meeting",
  after one line, "Tap anyone to say hi or ask for a 1-on-1."; the "How do you want to meet?"
  sheet, A27's last step and the person sheet's "Turn on 1-on-1 chats" set the same switch for
  that event. Settings has no 1-on-1 switch. Who sees what, approved in plain English before
  it was built: exactly can_see_solo as before, but solo_choice reads only your pin at that
  event, so being on at X shows nothing at Y and the old account flag opens nothing. It only
  narrows. Switching on needs you open to meeting there (`set_event_one_on_one` refuses
  otherwise; leaving "Open to meeting" turns it off); off at X closes the requests waiting at
  X and nowhere else. **The move**: anyone with the account switch on was switched on, with
  their audience (women only only where they still qualify), at every upcoming published event
  they were already open to meeting at; nothing turns on for an event they open to later. On
  staging that was one person at one event. The account column is cleared and read by nothing.
  **Build 20's Settings switch** (Alex): until the next build removes it, `set_one_on_one`
  turns the per-event switch on or off at every upcoming event where you're open to meeting,
  and `my_one_on_one` reads those. Harness P300-P304 both ways (on at one event only; the
  old flag alone; refused where not open or not pinned; off closes only that event's
  requests; build 20's switch), P288-P292 now per event. S63-S64.

- **My Events says what kind of chat each row is** (item 11). The event is a heading (date
  badge, name, Live) and its chats sit under it, each told apart by a picture and a small tag,
  never by colour alone: the Pin'd Meeting Room first under every event, every time (the
  purple room icon, "Everyone going"); the women-only room (the pink room icon, "Women
  only"); a squad (its members' circles, its name, "Squad · 3 of you", counted in seats as
  squads() counts them; "Squad · just you" alone); a 1-on-1 (the other person's photo, their
  first name, "1-on-1"). The All / Unread / Squads chips stay; under a filter an event shows
  only when one of its chats does. my_chats gained each squad's size and up to three of the
  others' faces, read as the person under RLS like the chat itself; a face is still only a
  signed URL after can_see_photo. Who sees what is unchanged. M30, S62.
- **The tab bar** (item 13, Option A on the design canvas), drawn once in
  `components/TabBar.tsx` and handed to Tabs, so iOS and the web export draw the same bar: an
  icon over each label (Crowds the map pin, My Events the chat bubble, Connections the
  handshake, Profile the person), line icons with the active one filled, sitting in a soft
  purple pill (`tabPill`, the accent at low strength) with a bold label; inactive tabs grey.
  The handshake is open strokes with nothing to fill, so active it is the same lines, heavier.
  My Events wears its unread count and Connections a dot when a request waits, both from the
  queries the tabs layout already held. Switching gives a light haptic (expo-haptics' light
  impact, Tap's "action"); the open tab gives none. The pill grows in over 200 ms on
  Animated and is simply there under Reduce Motion. Every tab is a Tap, 52 pt tall. S65-S66,
  I20.
- **Where the tab bar shows is one rule in the layout** (item 14): exactly the routes inside
  `(tabs)`, which are the four tabs, a city's list and, since this item, the crowd page
  (A8/A9, moved in with `href: null`; its URL is unchanged, a group is not part of the path).
  Every chat, sign-in and profile setup, A27, Settings and its pages stay outside the group,
  stacked over it, so the bar is not there; a sheet is a modal over everything. On a crowd page
  or a city's list, Crowds is the lit tab. Screens inside take the bottom edge from the bar
  (`InTabs`, read by AppScreen), so no screen decides that either. S67 fails if a route joins
  or leaves the group.
- **The launch intro** (item 15): on iOS, after the native splash, the same logo where the
  splash drew it, then ONE_LINER (W1's line, from packages/shared) fades in beneath it, then the
  app, which loads underneath: 2 seconds in all, Animated only. Only on a cold start (module
  state, so coming back from the background never replays it). Under Reduce Motion nothing
  fades: both are there at once and it cuts to the app at the same moment. Not on the web,
  which has no native splash and where a visitor from a Reddit tab gets the page at once. S68.
- **check:after's night is three days back** (31 Oct): "two days ago at 23:00 UTC" is only about
  26 hours back just after midnight UTC, so the chats were still in their last day and the
  read-only step failed by the clock: a fixture, not the product.
- **The Apple ID is dropped** (item 12): Alex submits builds by hand, so no `ascAppId` and no
  `--auto-submit`.

### Build 23: the 1-on-1 rebuild (Alex, 16 Nov 2026)

The 1-on-1 has to work end to end with no confusion. Explained to Alex in plain English and
decided by him before it was built (who sees what, the states, what was removed). Migrations
`20261116185711_a28_a20_one_on_one_connections_and_pair_chat` and
`20261116190324_a29_pair_goes_live_at_the_start`.

- **One question per event, as soon as you've pinned in** (A9): "Open to meeting people
  1-on-1 at this event?", a switch. Not open to meeting yet: turning it on takes you there
  first — A27 when you have no profile, which lands back on the crowd page with it on
  (`?oneOnOne=1`); otherwise one tap. No account-wide setting anywhere.
- **"Open to 1-on-1 here"** is its own section once it's on: everyone else at the event the
  database lets you see for 1-on-1 (`can_see_solo`, unchanged), photo, first name, area.
  Reciprocal (H3): with it off you see one line, "Turn this on to see who's open to 1-on-1".
- **Request to chat** from their sheet; "Request sent". They get #8, and the request in
  Connections → Requests and on that event's crowd page. **Requests run to the effective end**
  (they used to close at the start). Accept opens the chat for both (#3 to the sender, "said
  yes. Say hi."); "Not now" stays silent.
- **An accept makes the two of you connections at once** (it used to take keep-in-touch after
  the night). Connections see each other's profile, photo and Instagram handle (V17 through the
  connection) until the connection ends. Visibility widened: flagged for the independent review.
- **One chat per pair** (`connection_messages`): the 1-on-1's chat, and the one "Message" opens
  for any connection, a keep-in-touch one included. Only its two read or write it, while
  neither has blocked the other and neither is hidden. Mutual both ways, so not a cold DM (H2).
  It lasts as long as the connection — **Q11 is amended**: it now governs event chats only.
  A20 is no longer "deliberately not an inbox": its rows show each chat's last line, and a
  person's profile (A22) has "Message" for a connection.
- **Ending it is silent and ends both**: either can remove the connection; calling off the
  1-on-1 ends the chat and the connection; a block does the same; so does a report on the
  person. Nobody is told. H9's moderation hides and the brake still end a 1-on-1 and tell both,
  and leave the connection (a moderation stop is not either person's choice to part).
- **A report by the partner ends it, silently** (Alex, 16 Nov 2026, settling R4c; not in the
  five answers): your report on the person you have a 1-on-1 with ends the 1-on-1 and the
  connection at once, exactly like calling it off, and the reported person is told nothing.
  The report still takes them out of 1-on-1 lists, and H9's thresholds still apply. A
  stranger's non-safety report below H9 still leaves someone else's plan standing (P221).
- **No place or time is ever required.** Removed: the "no meeting spots" refusal of the switch
  (`pins_solo_needs_spots`); the spot suggest/confirm (`suggest_solo_spot`,
  `confirm_solo_spot`, `solo_spot_suggestions`, `PairSpot`, `SoloSection`, never rendered since
  UI pass 1); the five preset lines and the proposal sheet's copy; "Say hi, and pick a spot
  together". A pair now goes live 3 h before the start and done at the end with or without a
  place (its time is the start when none was set), so "I've arrived", the day-of push ("your
  1-on-1 is on") and A16 reach every pair. The chat keeps its optional "Add a place or time";
  nothing depends on it. `propose_solo` still accepts a spot and time from an older build;
  that goes once build 23 has replaced them.
- **Block and report on every profile** (A22), not behind A24: report with the four reasons
  (a report on the person), block with "They aren't told". `SAFETY_TODAY.app` says so.
- **Not built, said plainly:** a new chat message sends no notification (as squads and 1-on-1s
  never did; only rooms have #6). A tenth kind would change A18's list: Alex's call.
- **#19 (black screen after "back", iOS)**: not reproduced on the web. The leading explanation,
  unverified, is the tab crossfade leaving a hidden route (`city/[slug]`, `crowd/[slug]`) at
  opacity 0 on the native side. Those two no longer fade (S69); the four tabs still do. Walked
  on build 23.
- Harness: P267–P275 rewritten, P308–P312 new (a28-pairs.test.ts). Browser: `check:pair`
  rewritten — two real browsers, one per person, end to end.

### A18 #10, A24 and the ban (Alex, 16 Nov 2026)

Explained to Alex in plain English and approved before it was built (what a block hides and
from whom, what unblocking restores, what a report does automatically). Migrations
`20261116214453_a18_chat_message_kind`, `20261116214458_a18_a24_message_push_report_block_ban`.

- **A18 #10, a new message** (`chat_message`), the tenth kind: in your 1-on-1 chat (any
  connection's) or a squad you're in. Never the words — "Bea sent you a message"; in a squad,
  "Bea in Section 314". Never the author, never someone who looked at that chat in the last 2
  minutes, never across a block, never from or to someone hidden; at most one per chat per 5
  minutes while unread; its own switch, "Messages". Harness and seed people are handed no
  device and no address (P316, as P162).
- **A24 ships.** "⋯" on the profile (A24_EXISTS), the person sheet, the 1-on-1 chat's header,
  each Connections card, a squad's people (in its ••• sheet) and a squad's card (a squad is
  reported from outside it). The sheet: the four reasons, and Block. The confirmation says a
  person reviews every report within 24 hours. Long-press in the room, a squad and a 1-on-1
  chat offers Block beside Report. In the 1-on-1 chat the one "⋯" carries the chat's own
  options above Report, so a report is still two taps (H9). `SAFETY_TODAY` is retired for
  `SAFETY_COPY`, which says it as strongly as it is now true (SC01).
- **A block** hides each from the other everywhere (lists, profiles, photos, room messages,
  requests), ends the connection and chat, calls off a 1-on-1, takes the blocker out of a squad
  they share, withdraws what was waiting; it keeps the blocker's after-the-night ticks; it is
  never told. **Unblocking** (Settings → Blocked people) gives back seeing each other at events
  both are still going to, each other's room messages, and asking again; it does not give back
  the chat or connection, a squad left, a called-off 1-on-1 or withdrawn requests, and the
  screen says so before it is done.
- **A report** takes the person out of 1-on-1 lists, ends the reporter's connection and chat
  with them, hides them at once for "uncomfortable" or "under 19" (at two reports from
  different people otherwise; a squad is delisted at two), and **emails ADMIN_EMAILS within a
  minute**: a database webhook to `/hooks/report` (the photo check's URL and secret, reused),
  with the reason and a link to the person's card in `/admin/reports`. Never when a harness or
  seed person is in it (`report_alert_wanted`, P318 both ways).
- **Ban** (admin): hide plus a sign-in lock on the account (Auth's `ban_duration`), logged
  `ban`; **unban** lifts both, logged `unban`. A banned person signing in reads "This account
  is suspended", never a generic failure (signInSays, errors.ts; R04).

### Before the reset: the App Store setup, /support and small live errors (Alex, 18 Dec 2026)

- **iOS permission wording** (app/app.config.ts): photos, "pin'd uses your photos so you can add
  a profile photo of your face."; camera, "pin'd uses your camera so you can take a profile
  photo." **No microphone permission**: expo-image-picker adds one by default, and
  `microphonePermission: false` removes it. In the next build, not before.
- **Our own privacy manifest** (`ios.privacyManifests`): no tracking; what is collected, as
  `/privacy` says it. PostHog and Sentry data is declared as not linked to the person, because
  neither is given a name, an email or an account id. The App Store label must say the same.
- **`/support`** is the App Store's support URL: a Worker page with a short FAQ and
  privacy@pind.social. Linked from `/privacy` and `/terms` as "help".
- **Settings**: the "Coming with the rest" card is gone (A24 shipped), and the Monday digest has
  no switch while nothing sends it (`NOT_SENT_YET`, packages/shared/src/notify.ts). N10 fails
  when a digest sender exists and the switch is still hidden.
- **Profile**: the Instagram preview says only connections see a handle; "squads" counts squads,
  not 1-on-1s.
