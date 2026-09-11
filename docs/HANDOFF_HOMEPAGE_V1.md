# PolitíCat Homepage & Features Handoff — v1 (FOR APPROVAL)

Status: **DRAFT — no product code changes until the operator approves this document.**
Prepared 2026-08-19 by the implementation side (this repo), reconciling the Aug 18 homepage mockup
(`mockup_homepage-dark.png`), the Aug 19 counter-review, the whitepaper canons, and the
Civic Substrate decision register (D-001–D-006, `CIVIC_EXPLORER_BLUEPRINT_v1.md`).

Verified against the repo at `8f125c1`: the old homepage heading is still live, the 2.3 MB logo is
still the site icon, the Pulse follow buttons are styled but unwired, and the PolitíCat spelling is
already consistent site-wide (no unaccented instances in visible copy).

---

## 0. Register corrections to the counter-review (canonical vocabulary)

Two items in the Aug 19 review drifted from the decision register and are **corrected here**;
the register wins unless the operator amends it explicitly.

1. **CONTESTED is not a story-lifecycle stage.** Per D-001 (as amended, substrate `c83ba67`):
   lifecycle = `UPCOMING / ACTIVE / COMPLETED / UNRESOLVED`; **contest is a separate overlay**
   (`NONE FOUND / CONTESTED / RESOLVED / UNKNOWN`). Disagreement in the world never changes what
   the record shows. The trail.html legend already renders this correctly.
2. **`CLAIMED` is not an evidence state.** Evidence = `VERIFIED / DEGRADED / UNKNOWN / REFUSED`
   (D-001). "Claimed" is a *lane* in the water-dossier five-lane model
   (claimed → in agreements → filed → observed → unknown), not a chip. `UNKNOWN` stays.
3. The five label families that may appear in UI (all already live on trail.html):
   - **Claim type:** RECORD / READING / PROJECTION / POSITION
   - **Evidence:** VERIFIED / DEGRADED / UNKNOWN / REFUSED
   - **Story lifecycle:** UPCOMING / ACTIVE / COMPLETED / UNRESOLVED
   - **Contest overlay:** NONE FOUND / CONTESTED / RESOLVED / UNKNOWN
   - **Coverage:** LIVE / WATCHING / PLANNED / PAUSED / GAP  ·  **Activity:** NEW DOCUMENT / STORY UPDATED / SOURCE ALERT

---

## 1. Route map

| Route | Job | Status |
|---|---|---|
| `/` (index.html) | Civic front door: previews + routes, holds nothing itself | REBUILD per §2 |
| `/map` (map.html) | Full 33-county workspace, layers | LIVE |
| `/ask` (ask.html) | Full Don Gato conversation | LIVE (canned answers) |
| `/pulse` (pulse.html) | Complete feed + future custom alerts | LIVE (preview) |
| `/learn`, `/trail`, `/elections`, `/ballot`, `/community`, `/about`, `/civic-explorer` | as today | LIVE |
| `/my-nm` (my-nm.html) | Private browser-first civic home | BUILD (§6) |
| `/bills` (bills.html) | Bill tracker + **Session Ledger** (one home for both) | BUILD (§7, §10) — *route name needs approval* |
| `/meetings` (meetings.html) | Meetings pilot (legislative calendars only at first) | BUILD (§8) — *route name needs approval* |

Homepage cards route: Map preview→`/map` · Quick Ask→`/ask` · 3 Pulse stories→`/pulse` ·
Track a bill→`/bills` · Attend a meeting→`/meetings` · Set up my civic home→`/my-nm`.

## 2. Homepage rebuild (design target: `mockup_homepage-dark.png`)

Order of sections, approved wording:

1. **Nav:** C-glyph + PolitíCat NM wordmark · existing nav items · theme toggle (§4) · `Ask Don Gato` CTA.
2. **Hero (dark):** chip `NEW MEXICO'S CIVIC FRONT DOOR` · H1 `Ask questions. Find the trail.` ·
   `Curiosity > Politics` · sub `Find your county. Understand what changed. Know what you can do next.` ·
   CTAs `Set up my civic home` (→ /my-nm) + `Explore all 33 counties` (→ /map).
3. **Map preview (center):** simplified interactive county outline (REAL geometry from `tools/nm-map`,
   not decorative); county tap → mini-popup (Officials / Elections / Public meetings links) → `Open full map →`.
4. **Ask Don Gato card (right):** portrait, `AI CIVIC GUIDE`, one input → submits to /ask.
   No fake "ONLINE" badge unless the live pipeline exists — label `PREVIEW` until then.
5. **Civic Pulse bar:** exactly three items, real ones only, each with its true source line.
   Approved sources wording: **“Sources: New Mexico Secretary of State · NMVote.org.”**
   **Never** "BallotReady" (the mock invented it; we have never used it).
6. **Parchment section:** `START HERE — What do you need today?` Six cards:
   - Find my officials → /map (county → officials) — LIVE
   - Prepare to vote → /elections — LIVE
   - Track a bill → /bills — **PLANNED chip** until §7 ships
   - Attend a meeting → /meetings — **PLANNED chip** until §8 ships
   - (plus Ask + My NM entries as design dictates)
   PLANNED state (design-target canon, whitepaper §3): visible, styled, honest —
   chip text `PLANNED — in build`, card links to the whitepaper roadmap anchor, never a dead click.
7. Retire the heading **“A Civic Platform, Not a Landing Page”** and its section (currently live on index).

## 3. Brand system install

- Assets (masters in the operator's art folder): `logo_c-glyph.png` (light), `logo_c-glyph-dark.png`,
  badge v2, wordmarks. Produce: favicon set (16/32/180/512 + .ico), og/twitter preview images
  (light + dark), optimized header/footer marks (SVG if traceable, else ≤40 KB PNGs).
- Replace `politicat-logo.png` (2.3 MB) everywhere; keep the old file until all references move.
- **Zia audit (blocking):** the badge-v2 bolo medallion and the red/tan cap in
  `character_serval-suits.png` still carry Zia-style suns. **Regenerate before these assets enter
  the repo.** Audit every art master for the symbol before install; record the audit result here.
- Spelling: verified consistent (PolitíCat) — keep the accent in all new copy.

## 4. Theme toggle — DECISION NEEDED

Recommendation (both threads agree): **one site-wide toggle**, not homepage-only.
Scope: dark = homepage default; light = Learn/Trail/reading pages default; toggle persists in
localStorage; both palettes ship in `styles.css` as token sets. This is a real system-work item
(every component gets both skins) — sequenced with the homepage rebuild, shipped page-by-page.

## 5. Receipt system (no VERIFIED without a receipt)

- **Receipt object:** `{id, claim, evidence_state, source_name, source_url, retrieved_date,
  coverage_date, artifact:{bytes, sha256}, limitations}` — aligns with the substrate ClaimObject
  (`CIVIC_EXPLORER_BLUEPRINT_v1.md`); PolitíCat consumes approved publication objects only (D-004).
- **Shared resolver:** one JS module (app.js) renders every chip from a receipt id; a chip with no
  receipt id cannot render `VERIFIED` (build-time rule + runtime guard).
- **Receipt drawer:** clicking any chip opens the receipt: claim, state, source link, dates,
  SHA-256, limitations. Existing hard-coded receipts (trail.html, civic-explorer.html) migrate
  into one `receipts.json` consumed by the resolver.

## 6. `/my-nm` v1 — private, browser-first

Stores in localStorage only: county/district, followed issues, watched bills, followed bodies,
chosen alert events. Explicit copy: “Saved only in this browser. Nothing is uploaded.”
Wire the existing Pulse follow buttons to these preferences (they currently do nothing).
**Voter-roll matching is explicitly out of scope** — any future matching requires separate consent,
stated purpose, retention/deletion rules, access controls, and legal review (member-data firewall,
whitepaper §3). Not part of v1 in any form.

## 7. Bill tracker minimum (`/bills`)

Per session: bill list; bill page with stage + timeline; sponsors & committees; scheduled hearings;
amendments/versions; recorded committee & floor votes; governor action; sources + receipts on every
fact; `WATCH` control (v1: writes the subscription into /my-nm local prefs; delivery comes with §9).
Three distinct events, never conflated: **passed one chamber ≠ passed the Legislature ≠ became law.**
Data source: nmlegis captures via scheduled substrate collection (prerequisite). Roll-call *names*
require capturing the roll-call documents — a named substrate collection target (tallies alone are
already in the HB 9 capture: House 40–29, Senate 24–15, verified).

## 8. Meetings pilot (`/meetings`)

One honest collection first: **NM legislative committee + floor calendars.** Fields: body, date/time,
location/remote link, agenda, related bills, changes/cancellations, source + last-checked.
Coverage statement on the page: legislative only; municipal/county/school meetings are **not**
collected yet (coverage chips, not implication).

## 9. PolitíCat Watch v1

Follow: bill / issue / county / district / committee / official / agency. Triggers: the 12-event
taxonomy (whitepaper roadmap). Delivery **v1 = Discord roles + opt-in email together** (operator's
Aug 19 preference; amends the earlier Discord-only-first line — approval confirms the amendment);
SMS only after consent + STOP handling. Immediate or digest. Dedup by (target, event, artifact hash).
Alert contract: what changed · when · why you received it · what happens next · source + receipt links.
Email requires the data-minimalism decision doc in the register **before** the first address is stored.

## 10. Session Ledger (lives at `/bills`)

Session-first organization (60-day odd years, 30-day even years, specials separate; 2026: Jan 20–Feb 19),
quarters secondary. Buckets: introduced / heard / passed House / passed Senate / passed both /
signed & chaptered / vetoed or pocket-vetoed / defeated by recorded vote / **no final action** —
rendered exactly: “No final vote occurred before the session ended. Individual floor-vote positions
are unavailable.” Votes show: yes/no/absent/excused by name, party at time of vote, breakdown,
threshold, exact bill version, roll-call document. Visuals: session funnel · outcome chart ·
weekly activity timeline · side-by-side party bars (never a pie) · “How my lawmakers voted” first ·
Watch button on everything.

## 11. Honesty fixes (immediate, ship with homepage)

- Pulse ticker: label every sample item `(sample)` inline, not just the banner.
- Pulse follow buttons: wire to /my-nm prefs (§6) or carry `PLANNED` until wired.
- HB 9 locked facts, applied everywhere with their evidence states:
  signed Feb 5 2026 (VERIFIED, capture on file) · complaint filed May 8 2026, case 1:26-cv-01471
  (**date not yet in custody → render DEGRADED until the docket is captured**) · reported effective
  May 20 2026 (DEGRADED until captured) · the May 13 “stipulated arrangement” stays dead.

## 12. Secondary backlog (after the order below)

Name + register the serval before Community · party explainer (plain language) · 10–12-question
educational alignment exercise · Community redesign around real activity · custom header art from
accurate state/county geometry · stable merch/QR destination (`politicatnm.org/data` is printed on
the hoodie QR patches — that route must exist before any merch ships).

## 13. Explicitly excluded from product (parking lot)

DNOX/DYNOX/terminal naming · signature-ring terminal logo · Floyd's storytelling belt ·
jewelry & charm collection · NFT funding collection. These live in a future brand/funding concept
doc only; nothing in navigation, nothing promised publicly.

## 14. Build order (as recommended and agreed)

**Homepage + branding → receipt-backed states → /my-nm → bill tracker → meetings pilot →
Watch alerts → Session Ledger analytics.** Substrate prerequisite running underneath: scheduled
collection (everything event-driven is a diff between two captures).

## 15. Approvals needed from the operator before code

- [ ] This document as the homepage/feature contract
- [ ] Route names: `/bills` (tracker + ledger together) and `/meetings`
- [ ] Theme toggle: site-wide (recommended) vs homepage-only
- [ ] Watch v1 channels: Discord + email together (amends Discord-first roadmap line)
- [ ] Vocabulary: confirm register stands (no `CLAIMED` state; CONTESTED stays an overlay)
- [ ] Serval character: name + role
- [ ] Regenerated Zia-free badge + cap art (blocking brand install)

---

# Reconciliation of the Aug 24 master recap (register-keeper pass)

Checked against the working tree and the Civic Substrate captures. The recap is accurate on
brand direction, vocabulary, privacy boundaries, phasing, and the perf findings. Four corrections:

## C-1. HB 9 "locked corrections" are not all in our custody — do not publish them as settled
Searched `data/raw/nm_legislation/hb9_2026/nmlegis_hb9_2026_20260817T162816.html`:

| Fact | In our capture? | State it must ship as |
|---|---|---|
| Signed, Chapter 5 (Feb 5, 2026) | YES | RECORD · VERIFIED |
| House passed 40–29 | YES | RECORD · VERIFIED |
| Senate passed 24–15 | YES | RECORD · VERIFIED |
| Complaint filed May 8, 2026 | **NO** | RECORD · DEGRADED |
| Case no. 1:26-cv-01471 | **NO** | RECORD · DEGRADED |
| Effective May 20, 2026 | **NO** | RECORD · DEGRADED |
| "Stipulated arrangement" May 13 | **NO** | stays deleted |

Calling the bottom three "locked corrections" invites them onto the page as fact. They are
reported, not captured. trail.html already labels them DEGRADED — keep it that way until the
federal docket is captured with a receipt.

## C-2. The 2028 DNC primary-calendar claim is UNKNOWN to us
Nothing in custody supports "New Mexico placed fourth." The recap's framing (party action ≠ state
law) is correct and worth teaching — but the underlying fact needs a capture before publication.
Until then it is a candidate story, not a story.

## C-3. RETRACTED — the recap was right, my test was wrong
I measured `.page-banner` (the artwork banner) and reported it as the shared header. Re-checked:
**every page carries the shared `<header class="nav">` — 14 of 14**, as the recap said. The uniform
footer is also 14 of 14. Ten pages carry an artwork banner; About, Ballot and Civic Explorer have
none *by design*, which is a separate question from header sharing. Correction withdrawn.

## C-4. "No gold/orange piping" is a decision taken, not a change made
The nav still carries its orange underline; no replacement was chosen. Recommendation: coral drawn
from the logo's inlay (ties the chrome to the jewelry) with oxidized silver as the alternate.

## Sequencing amendment — deploy before the banners, not after
The recap puts "regenerate the four Zia banners" ahead of "deploy" in Phase 0. Flip it.
**The live site today still carries the Zia in the logo on every page.** Shipping now strictly
reduces Zia exposure (from the mark on 14 pages down to artwork on 4 inner pages) and replaces the
version the operator calls embarrassing. Swap the banners the day the art lands.

## Watch item — architecture sprawl
NightSign enters as a fourth system while the first product (/bills) has not shipped, and its
current home is `PROJECT_SPRAWL_QUARANTINE`. Keep the *concept* (publication receipts) named in the
architecture; do not stand up a fourth codebase during Phases 0–1. Also note Coracle's role drifted
between threads: change-detection engine (Aug 19) vs. relationships/patterns (Aug 24). Pick one.


## C-1 addendum (operator correction, Aug 24)
The CONTESTED overlay belongs to the **HB 9 story**, not to the case-number claim — and only after
the lawsuit itself is verified from a captured record. An unverified challenge cannot justify an
overlay. Table corrected above.

## Deployment path — superseded by the operator's cleaner option
Do not deploy four known Zia banners. Temporarily replace Learn, Explore, Trail and County's banners
with plain black / C-glyph art, deploy at **zero known Zia**, and swap in the finished 2400×800
artwork when it lands. Better than both earlier proposals.

## Architecture division — LOCKED (operator, Aug 24)
- **Civic Substrate** — collection, custody, normalization, change detection.
- **Coracle** — relationships and pattern analysis.
- **PolitíCat** — public explanations, directories, maps, alerts.
- **NightSign** — later publication receipts; NOT an active codebase during this release.

---

# Reconciliation of the Aug 28 rundown (Phase 0, register-keeper pass)

Checked against the working tree on branch `obey`. The rundown is sound on architecture,
boundaries, vocabulary, and phasing. Corrections below.

## The headline the rundown is missing
**Phase 1 is largely already built — and entirely undeployed.** 42 files are uncommitted.
Live is `d12e66d` (Aug 21). The rundown plans as unbuilt several things that exist locally:

| Phase 1 item | Actual state |
|---|---|
| Homepage rebuilt, "What do you need today?" | BUILT (local) |
| "A Civic Platform, Not a Landing Page" retired | BUILT |
| Real 33-county geometry in the map preview | BUILT (42 county paths) |
| Exactly 3 real CivicPulse items | BUILT |
| Ask labeled preview | BUILT |
| SOS/NMVote attribution, no BallotReady | BUILT |
| Approved branding (C-glyph, 2.3 MB logo gone) | BUILT **and deployed** Aug 21 |
| Uniform header + footer | BUILT (14/14 pages) |
| **Receipt resolver + receipt drawer** | **NOT BUILT — real remaining work** |
| **Pulse follow buttons wired** | **NOT BUILT — still styled-but-dead** |

So Phase 1's genuine remainder is two items, not a phase.

## §9 "current technical truth" — corrections
- **Stale:** "existing documentation-only handoff commit 6c68d2c" — HEAD is now `d12e66d`
  (Zia retired, C-glyph installed, shipped Aug 21).
- **Stale:** "the existing 2.3 MB logo needed replacement" — done and live; deleted from the repo,
  nav now loads a 32 KB jewel glyph, favicon 307 KB → 6 KB.
- **Still true, confirmed:** no public HTTP data API; Ask is canned; Pulse follows are dead
  controls; boundary layers, geocoding, spatial queries and recurring change detection are absent;
  county snapshot delivery is partial.

## New finding — the PLANNED states regressed into pixels
The six pre-footer task cards now carry their titles *and* their `PLANNED · IN BUILD` chips
**baked into the artwork**, because the cards were carved from a single composed mock. Only two
live PLANNED labels remain in HTML (both in the hero). This violates the rundown's own asset rule
("no words baked into production artwork; the code controls the text") and means the honesty state
cannot be removed when /bills and /meetings ship without regenerating art. Fix is available now:
the operator's Aug 22 batch contains individual transparent card illustrations
(`card_*_cutout.png`) intended for exactly this.

## Conflict needing an explicit decision (§11.3)
The rundown asks to confirm **one site-wide theme toggle**. Standing recommendation from the
implementation side is **dark-only for launch**: the light palette is complete on the homepage and
nowhere else, so a visible toggle currently produces half-skinned pages on every other route.
Keep the toggle code, hide the control until light is finished. Either answer is workable — but it
must be chosen, not inherited.

## Status of the §11 approval list
- Route names `/bills` + `/meetings` — recommended and unopposed; awaiting the operator's word.
- Canonical label register (§6) — matches the decision register exactly. No conflict.
- Watch v1 delivery — Discord + opt-in email together (operator's Aug 24 preference) supersedes
  the earlier Discord-first roadmap line; needs a one-line confirmation.
- Serval name/role — still unnamed; blocks its use anywhere public.
- Zia-free badge/cap art — still outstanding. Site itself is at **zero known Zia** via placeholders.
- Explorer shell timing — recommend after /my-nm, bills and meetings, per §12.


---

# Decisions recorded 2026-08-28 (contract: POLITICAT_CURRENT_BUILD_RUNDOWN_2026-08-28.md)

The rundown is the current build contract. Its repo-side status section matches the working tree.

## Settled
- **Theme: dark-only at launch.** APPLIED locally — `.theme-pill{display:none}`, the saved
  `pc-theme` preference is ignored, and a `THEME_TOGGLE_ENABLED` flag in the head re-enables the
  whole thing in one line once every page has a complete light skin. Light CSS and toggle JS are
  untouched, exactly as decided.
- **Routes:** `/bills` (tracker + Session Ledger) and `/meetings` — approved.
- **Watch v1 delivery: Discord roles FIRST; opt-in email follows** once address-storage rules and
  the delivery system exist. ⚠️ This supersedes the Aug 24 line ("Discord + email together") recorded
  in §9 of this doc and still printed in the rundown §5; both should be corrected. The
  whitepaper roadmap already reads "Discord roles first ... then opt-in email, then SMS" and
  needs no change — verified 2026-08-28.
- **Serval: postponed.** Does not block launch; stays unnamed and unused publicly.
- **Zia-free badge/cap art: does not block deployment.** The site is already at zero known Zia via
  black/C-glyph placeholders; the remaining Zia lives only in uninstalled masters.
- **Order:** receipts → Pulse follows → /my-nm → card-asset separation → bills → meetings → Watch
  → Session Ledger. Explorer shell comes after, not before.

## Still open
- Explicit deployment instruction for the 42-file front-door checkpoint. Nothing has been
  committed or pushed; HEAD remains `d12e66d`.
