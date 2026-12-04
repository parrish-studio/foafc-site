# Plan — December 21 launch

**Target: Sunday, December 21, 2026.** DNS cutover of
friendsofafiercechase.org from Wix to this site.

Committed to John Chase by email on 2026-12-03. There is no contractual
pressure — Wix is prepaid through March 2028 — but the date is now a promise to
the board, and a board that has been sending content since September deserves
to see it land.

Source material for everything below:
`docs/source/john-chase-website-requests-2026-11.md`.

## Status — end of 2026-12-03

**Stage 1 is done and on `main`.** Four commits, pushed:

| | |
|---|---|
| `b1a7b70` | Stop tracking the local dev launcher |
| `c4c0d90` | Capture John's November content and plan the December launch |
| `fccf3da` | Put the board's content on the site and rework the Donate page |
| `d5ab7bb` | Keep the skier's head in frame at every viewport width |

Jeneve sent John an update that evening (thread "website info", 2026-12-03).
**Read that email before starting the next session** — it is what the board
has been promised, and it differs from this plan in three ways:

1. **A mobile polish pass was promised** that this plan did not contain:
   "I'll also do a pass to make it look great on mobile." Add it to the list
   below.
2. **No weekend deadline was given.** The draft said "this weekend"; the sent
   version says "coming soon". There is more room than the plan assumed.
3. **A short-term Bonfire link was offered** — see the open item below, which
   contradicts ADR 0007.

The contact-address question was dropped from the email, so it remains
unasked as well as unresolved. The sauna was dropped from the local-services
list.

### Asked of John, 2026-12-03, awaiting reply

- The list of events held during 2026.
- "Bill Koch" rather than "Billy Koch"?
- Is Eileen McKinnon content to be named publicly in the 2018 entry?
- Monson Free Library hours and directions; which businesses to list for
  food, lodging and fuel.
- Whether to point the trail-sign money at the bridge match rather than the
  UTV, given the Maine Community Foundation's $25,000 already covers the UTV.

### Settled during the session

- **The hero photograph's softness stays.** It is a scanned 1990s print and
  reads as period-appropriate under the green overlay. No rescan needed; do
  not "fix" it.
- Three contrast failures remain on the home page: gold on forest green at
  3.98:1, under the 4.5:1 AA floor. It affects the active nav link and the
  `.eyebrow` labels. **Untouched on purpose** — the gold comes from the Canva
  prototype, so changing it is a brand decision. The clean fix is a
  `--color-action-on-dark` token used only on dark surfaces.

### Bonfire — resolved 2026-12-04, blocked on Megan

The board chose to link the Christmas campaign rather than wait for a
permanent store, **on the condition that the link removes itself when the
campaign closes**. ADR 0007 is amended accordingly; the mechanism is built and
enforced by `verify.mjs`.

**Nothing is linked yet, and it cannot be.** Two things are needed from
whoever runs the Bonfire account (Megan Anderson):

1. The new campaign's **URL**.
2. Its **closing date**.

Neither is discoverable. The public org page only offers to start a fundraiser,
and the old URL `bonfire.com/friends-of-fierce-chase-merch` is a *different*
campaign that ended 15 January 2026 and still says so — do not reuse it as a
stand-in. The org page does show $294 raised against the $269 recorded in
ADR 0007, so the new drop exists; it is just not public from there.

When both arrive it is a two-field edit in `apps/foafc/src/data/merch.ts`.
`MERCH_CAMPAIGN` stays `null` until then and no link renders.

**This has not been asked yet.** The 2026-12-03 email told John the question
would go to Megan but did not ask her. Send it.

### Three bugs worth remembering

All three were invisible to the type checker and to a passing build, and all
three are now caught by `scripts/verify.mjs`:

1. **`--space-5` does not exist.** The scale skips it. CSS treats an undefined
   custom property as invalid at computed-value time and falls back to the
   initial value, so five margins silently became `0` — including one reported
   as fixed.
2. **Two `.hero__image` rules both set `object-position`.** The later won; two
   separate attempts to fix the hero crop edited dead code.
3. **`margin: 0` on `.teasers` and `.giving`** outranked `.stack > * + *` and
   collapsed the gaps above them to nothing.

The common thread is CSS failing silently rather than erroring. When a spacing
or layout change "does not seem to take", check for an override before
adjusting the value.

### Tooling added this session

`~/.claude/tools/browser-agent` — outside the repo, so no project dependency.
Drives the installed Chrome headlessly via `playwright-core`.

- `shot.mjs` — screenshots, element clips, and `--measure` for computed box
  metrics. This is what found every layout bug above.
- `text.mjs` — rendered `innerText`. Needed because `curl | sed` cannot tell
  page copy from the contents of a `<style>` block, and reported British
  spellings that only existed in CSS comments.
- `contrast.mjs` — WCAG AA audit of every text node against its effective
  background.
- `qr.mjs` — decodes QR images.

---

## Decisions taken 2026-12-03

| Question | Decision |
|---|---|
| Scope for Dec 21 | **Content first.** Everything the board has given us becomes real content. Photo galleries, the Summer/Winter photos section, the rental tab and local-services links move to a January pass. |
| Trail signs fundraiser | **Feature on site, transact off site.** The signs and the bridge match get a real section on the Donate page; the actual sale happens by email or Messenger. Keeps Vercel Hobby compliance (ADR 0004) and the suggested-donation framing. |
| Events before the Facebook pull | **A hand-maintained data file**, documented as temporary. The Facebook pull is a **fast follow** — Jeneve now has Facebook admin access, which she did not have in September. |

The events decision is a deliberate, time-boxed exception to ADR 0005, not a
reversal of it. Events still originate on Meta. ADR 0005 gets an amendment
recording the exception and the condition for removing it.

---

## Stage 1 — Content that is now unblocked — DONE 2026-12-03

_Kept for the reasoning behind each decision. All of it shipped in `fccf3da`
and `d5ab7bb`; nothing here is outstanding._

All of this is data and copy. No new routes, no new components.

### 1.1 Pricing — `apps/foafc/src/data/org.ts`

Add the Family pass at **$350** to `SUGGESTED_DONATIONS`. Delete the comment
explaining why it is absent; it has been answered.

Update `CLAUDE.md` ("Known data issues") and `docs/project-brief.md` (open
question 8) — the Family pass is no longer the one open pricing question.

### 1.2 Trail history — `apps/foafc/src/data/board.ts`

Replace `TRAIL_HISTORY` with John's thirteen real entries, plus the 501(c)(3)
determination of **March 20, 2024**, which John's list omits and which is
documented in the Drive.

Delete the placeholder warning comment above it. Update the `CLAUDE.md` note
that says the timeline is invented and that 1999 needs confirming — it is
confirmed, in John's own words.

Thirteen-plus entries is long for the current `.timeline` list. Check it reads
well on a phone; if it does not, that is a CSS problem, not a reason to cut
history.

### 1.3 Projects & impact — `apps/foafc/src/data/board.ts`

Replace `PROJECTS` with John's seven categories. Drop the placeholder comment.

John asked for clickable photos on each. **Photos are January.** The categories
land now as text, which is still a large improvement over four invented ones.

### 1.4 Board bios — `apps/foafc/src/data/board.ts`

**Sue's bio has been in the inbox since 2026-09-27 and was never added.** Her
words, verbatim:

> Susan Fierce Chase: A Fierce Chase Cross Country Ski Trails (1999–present),
> Ohio State University alum, Maine Air National Guard veteran, retired special
> education teacher, textile artist and small business owner. I find my 'fierce'
> in the peacefulness of the woods.

Drop the leading "Susan Fierce Chase:" — the card already shows her name — and
keep the rest exactly as written. Her photo is attached to the same email;
download it to `apps/foafc/src/assets/board/`.

That takes the board from two filled bios to three. Six remain placeholders.

### 1.5 Supporters — trails page

In `packages/module-trails/data/trails.json`, add **Recreation Trail Program**
to `system.funders`.

In `apps/foafc/src/pages/trails.astro`, change the `<dt>` from "Funded by" to
**"Supported by"**, and add John's volunteers-and-donors line beneath, lightly
copy-edited:

> Donors fund our operation; volunteers make the magic happen. Please support
> our mission by volunteering, or give to help support our operation.

The field is called `funders` in the module. Renaming it to `supporters` is the
honest fix, but it is a module-level change for a label. **Rename it** — the
module is meant to be extractable and "funders" will be wrong for the next
client too. It is a small, contained change.

### 1.6 The Legend — About page

Publish John's 2018 story. He has asked twice.

Give it its own section on About, below the timeline, attributed and dated
("First posted to Facebook, November 4, 2018"). It is a folk tale, not a
history, and the dateline is what keeps a reader from reading "fifteen
kilometers" as a current fact.

Copy goes in `apps/foafc/src/content/` or inline in `about.astro` — not in a
package. It is FOAFC content and the licence boundary matters.

### 1.7 Hero photo — `apps/foafc/src/pages/index.astro`

John: *"The current photo of Sue pulling the pulk sled cuts off her head, so
please replace it."*

Replace `apps/foafc/src/assets/photos/pulk-sled-winter.jpg` with another winter
shot from the Drive. The rotating carousel he also asked for is January; the
crop is a direct complaint about a real person's photograph and is fixed now.

### 1.8 Events — new data file plus `events.astro`

Create `apps/foafc/src/data/events.ts` in the shape of `board.ts`: a typed
array, heavily commented as a **temporary stopgap pending the Facebook pull**,
with a pointer to ADR 0005 and to this plan.

Three upcoming events:

| Date | Event |
|---|---|
| 2026-12-13 | Skowhegan Outdoors Learn to Ski Program |
| 2027-01-02 | Bill Koch Middle School Age 5k Cross Country Ski Race |
| 2027-02-20 | Monson Snowroller Day with a 10km Cross Country Ski Race |

Render upcoming events, and let past ones fall off automatically by comparing
to build date — a stale "upcoming" event is worse than an empty page. Keep the
Facebook link in the empty state for when the list runs dry.

**Note the December 13 event is eight days before launch and will already be
past.** It should go in the past-events list, not upcoming — which is exactly
why John's request for the 2026 events list matters. Chase him for it.

**"Billy Koch" is almost certainly "Bill Koch"** — the Bill Koch Youth Ski
League. Confirm with John; do not publish "Billy".

### 1.9 Amend ADR 0005

Add a dated amendment: Events may be served from a hand-maintained file in
`apps/foafc` until the Facebook pull is live. `News` remains reserved. No
Keystatic collection for either. Record the removal condition.

---

## Stage 2 — Fundraising

### 2.1 The bridge match — Donate page

The live need, and a genuinely good story:

- Awarded **$49,800** from the Maine Trails Bond for two bridges over Monson
  Stream (Eagle Pass and Bat Hollow).
- The grant requires a **$5,000 match** from the organisation.
- Separately, **$25,000** from the Maine Community Foundation for a new
  snowmobile and UTV.

A section on `donate.astro`: what the grant is, what the match is, what the
bridges are, and the existing PayPal/Venmo/cheque methods beneath it.

**No live progress bar.** It needs a number somebody updates, and a fundraising
thermometer stuck at $0 for a month does more harm than no thermometer.

### 2.2 Vintage trail signs

Twenty-seven-year-old signs from the original 1999 build, which is a better
story than "old signs".

Photos and the story on the Donate page, under the bridge match. **The
transaction happens off site** — "email us" or "message us on Facebook". No
cart, no price table, no checkout. This keeps the site inside Vercel Hobby's
non-commercial terms (ADR 0004).

Redirect the proceeds narrative at the **bridge match**, not the UTV: the
Maine Community Foundation's $25,000 already covers the UTV. Confirm with John
before writing the copy.

This probably wants a short ADR, since it is the first time the site has
handled anything sale-shaped.

---

## Stage 3 — Launch mechanics

Do not leave these to December 20.

1. ~~Confirm the registrar and who can change DNS.~~ **Answered 2026-12-04 by
   WHOIS.** The registrar is Tucows, resold through Wix, and the nameservers
   are Wix's — so there is no separate registrar account to hunt for, and the
   Wix login is the domain login. Full detail in `HANDOFF.md`.

   **What remains is one question, for the board: who holds the Wix
   account?** That is the only credential the cutover needs.

   The cutover is to point DNS records at Vercel from inside Wix. **Do not
   transfer the domain** before launch: it is unnecessary, and it would add an
   auth code, a five-day window and two registry locks to a promised date.
2. Add the domain in Vercel, set DNS, verify.
3. Flip the production host so `isProductionHost` is true and indexing is
   allowed — `apps/foafc/src/site.ts` already handles this from one variable.
4. Check `robots.txt` and canonicals serve correctly from the real domain.
5. Submit to Google Search Console; check the Google Business Profile points at
   the new site.
6. Watch the Wix site stay up until DNS has propagated, then retire it. Wix is
   prepaid to March 2028 — there is no rush to cancel, and it is a safety net.
7. Run `pnpm check` and `pnpm build` before cutover. CI is the only gate that
   sees a Keystatic edit.

---

## Fast follows (late December / January)

In rough priority order:

1. **A mobile polish pass.** Promised to John by email on 2026-12-03. Nothing
   specific is broken — the pages were checked at 390px during the session —
   but it was offered, so it needs a deliberate pass rather than an assumption.
2. **The bridge match and the vintage trail signs on the Donate page.**
   Stage 2 below. John asked directly and the grant match is time-sensitive;
   this is the most valuable remaining item, not the photos.
3. **Facebook pull for events and news.** Jeneve now has admin access, which
   unblocks ADR 0005's intended design. This retires `events.ts`.
4. **Trail status banner.** See `docs/plans/trail-status.md` — the direction is
   still under review there.
5. **Per-trail photos.** Needs trail detail routes. John has already sorted the
   Drive into per-trail folders: Craig's Trail Loop, Raven Tag, Bobcat Blaze,
   Coyote Connector, Snake, Arthur's, plus Winter Grooming, Summer trails,
   Volunteer maintenance, RTP culverts, Trail Fairies, Dogs on trails.
4. **Photos section** with a Summer/Winter toggle.
5. **Clickable photos on Projects & Impact** — the Drive folders map almost
   one-to-one onto John's seven categories, which is not a coincidence.
6. **Home hero carousel.**
7. **Ski and snowshoe rental** — Monson Free Library, with hours and
   directions. Needs the hours from John.
8. **Local services** — food, lodging, general services, fuel and charging,
   sauna. Needs a list from John.
9. **PayPal nonprofit Donate button** instead of the No-Code Checkout link —
   see `docs/plans/giving.md`.

---

## Accounts and security

### Rotate the Bonfire password

On 2026-11-27 Megan Anderson emailed the Bonfire login **and password** in
plaintext to the board. It is now sitting in nine inboxes, unencrypted, and at
least one is a school address on someone else's mail system.

- Change the password.
- Put the new one in a password manager, not an email.
- Record **where it is kept** in `HANDOFF.md`, never the value (the file already
  says this; follow it).

This also answers `HANDOFF.md`'s "Bonfire — login holder unknown": it is
**Megan Anderson**. Update that row.

### Bonfire is still a campaign, not a store

Megan's Christmas drop is time-boxed and will end, which is precisely the
failure mode ADR 0007 was written to avoid — a nav link that goes dead on a
date nobody remembers.

Before linking anything: confirm whether it can be an on-demand store. If it
cannot, ADR 0007's decision holds and **no nav link ships on Dec 21**.

### Facebook admin

Jeneve has admin access as of December 2026. Update the `HANDOFF.md` row, which
still reads "_confirm_".

### The contact address

Still unresolved from the November 1 email. `friendsofafiercechase@gmail.com`
is John's personal inbox serving as the organisation's front door. John was
asked to choose between forwarding, delegation, or a group address and has not
answered.

Not launch-blocking. Worth one more ask before the site starts generating mail.

---

## Open, and honestly open

- **Six board members still have no bio.** John asked them all on September 19.
  Only Sue replied. The page handles it gracefully; it is not a blocker, but
  one more nudge before launch is reasonable.
- **The 2026 events list** has not arrived.
- **Eileen McKinnon** is named as a donor in the 2018 timeline entry. Confirm
  she is happy to be named publicly before it goes live.
- **"93 days"** from the September board brief is still unexplained.
- **Wolf Chase Loop's km figure** still looks wrong —
  `packages/module-trails/data/trails.json`.
- **The trailhead coordinates** are still approximate; `data/org.ts` explains
  why. Someone standing at the trailhead with a phone fixes it in a minute.
