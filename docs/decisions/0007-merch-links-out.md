# ADR 0007 — Merch links out to a Bonfire-branded store

Date: 2026-11-01
Status: Accepted, blocked on a board action

## Context

FOAFC sells merchandise through Bonfire, print-on-demand. The June 2026
website audit listed "connect the real Bonfire store" as Phase 1 work and left
"link out or embed" open. Open question 9 in `docs/project-brief.md` asks
whether a Shop link belongs in the nav at all.

What is actually there, checked 2026-11-01:

- A **campaign** at `bonfire.com/friends-of-fierce-chase-merch` that **ended on
  15 January 2026**. It sold 10 shirts against a goal of 20 and raised $146 on
  a $27.99 tee. Nothing is buyable.
- A **verified nonprofit org page** at
  `bonfire.com/org/friends-of-a-fierce-chase-cross-country-ski-trails-991538734`
  showing $269 raised to date. It sells nothing — it invites visitors to start
  a fundraiser on FOAFC's behalf.

Bonfire distinguishes a **campaign**, which is time-boxed and ends, from an
**on-demand merch store**, which stays open. FOAFC has only ever run the first.
A website link needs the second, or it goes dead on a date nobody remembers.

## Decision

**A single nav link out to a Bonfire store, styled on Bonfire's side to look
like us. No shop page, no product listings, no prices on this domain.**

Bonfire stores support a logo, colours and a banner. That is where the
branding work goes. Our side is one link.

Blocked until the board relaunches the campaign as an on-demand store, which
is a Bonfire action, not a website one. Until then there is nothing to link to
and the nav stays as it is.

## Why not a shop page on our site

A `/shop/` page carrying product photos, names and prices — with a "Buy on
Bonfire" button per item — would look better and would be the obvious thing to
build. Two reasons not to.

**It goes stale.** Product data would be hand-maintained. Bonfire has no feed
we could pull, so every design added or retired on Bonfire is a code change
here. The failure mode is a site advertising a shirt nobody can buy, which is
exactly the situation this ADR exists to get out of.

**It is the one version that is plainly commercial.** Vercel's fair use
guidelines list "advertising the sale of a product or service" as commercial
usage, which the Hobby plan does not allow. A page with product photography
and prices is that, whoever takes the payment. A nav link to the
organisation's own Bonfire page is much harder to call advertising a sale —
it is the same shape as the Facebook and Instagram links already in the
footer. See "On the hosting question" below; the point of this decision is
that it does not depend on resolving that.

## Why not the Bonfire Pro embed

Bonfire Pro collections offer an "Embed on another website" option. Three
problems: it is Bonfire's styling inside our page, so less seamless than
"embed" sounds; it is a third-party frame setting third-party cookies, like
the Maps iframe; and the help centre does not say what Pro costs a nonprofit.
Revisit only if the board ends up on Bonfire Pro for other reasons.

## On the hosting question

An earlier draft of this treated Vercel's non-commercial clause as a blocker
for merch of any kind. That was an over-reading and it is worth writing down
why, because the question will come back.

The guidelines say, in these words:

- *"Asking for Donations **does not** fall under commercial usage."*
- *"Advertising the sale of a product or service"* **is** commercial usage.

The enumerated examples around that second line — processing payment,
affiliate linking as the primary purpose, AdSense — describe sites whose
purpose or revenue model is commerce. An informational nonprofit site with a
link to its own merch page is not that, and the footer already links to
Facebook, a commercial company, without anyone thinking it advertises a sale.

So **the decision above is defensible on Hobby as written**: a link, no
prices, no product photography, copy that describes the organisation's store
rather than urging a purchase. A `/shop/` page would not be.

The enforcement risk was also overstated. Vercel is not scanning nonprofit
sites for merch links; action follows abuse reports and usage outliers. But
the penalty is a paused deployment — the whole site, not the page — so the
asymmetry is bad enough to stay on the conservative side of a line that costs
us nothing to stay on.

**If the board ever wants the shop page**, that is a hosting move, not a
design argument. Cloudflare Pages and Netlify both have free tiers with no
non-commercial clause. It would mean revisiting ADR 0004 and re-pointing the
Keystatic GitHub App callback URL.

## Merch proceeds are not donations

Worth stating because it comes up and because it changes how the page may be
worded.

On the one campaign we have numbers for: a $27.99 tee, 10 sold, $146 raised.
About $14.60 per shirt reached FOAFC; the rest paid for the shirt. The buyer
received goods of roughly the remaining value.

That is a purchase with a margin donated, not a donation. It is why Bonfire
says "raised" rather than "donated", and why the Donate page's language —
passes as *suggested donations*, nothing received in return (ADR 0004) —
works there and must not be copied onto merch. Telling a buyer their t-shirt
is tax-deductible would be wrong, and for a 501(c)(3) it is the kind of wrong
that matters.

## Consequences

- One nav or footer link when the store exists. No `/shop/` route, no product
  data in the repo, nothing to keep in sync.
- Branding lives on Bonfire, so the board can change it without a developer —
  which is the `HANDOFF.md` "routine tasks" test, and it passes.
- Someone needs the Bonfire admin login. Nobody has recorded who holds it; it
  is now in the accounts table as an open item alongside the
  friendsofafiercechase@gmail.com password.
- Whoever relaunches the store should fix the capital A: the campaign page
  reads "Friends of a Fierce Chase".

---

## Amendment, 2026-12-04 — a campaign link is allowed, if it expires

**The decision above is overridden for the Christmas campaign, on one
condition.**

The board wants the merch link live for the holidays rather than waiting for
Bonfire to be switched to a permanent store. Megan Anderson opened a Christmas
drop on 2026-11-27, and a campaign is what exists.

### What changes

A **time-boxed campaign may be linked**, where the original decision allowed
only an on-demand store.

### The condition

**The link must remove itself when the campaign closes.** The objection in the
original decision was never to campaigns as such — it was to a nav item that
goes dead on a date nobody remembers. A link that disappears on a date the
code knows answers that objection rather than ignoring it.

So a campaign cannot be configured without its closing date, and this is
enforced in two places:

1. `apps/foafc/src/data/merch.ts` requires `endsOn`, and the link is not
   rendered past it.
2. `scripts/verify.mjs` fails the build on a campaign with a missing,
   malformed or already-past `endsOn`.

Build-time removal alone is not enough on a static site: a page built before
the campaign closed and not rebuilt since would still carry the link. The
layout therefore also writes `data-merch-expires` onto the link and removes it
in the browser. Both halves are required.

### Still blocked

Nothing is linked yet. The new campaign's **URL and closing date** are both
unknown and have to come from whoever runs the Bonfire account. The old
campaign at `bonfire.com/friends-of-fierce-chase-merch` is a different
campaign that ended on 15 January 2026 and still says so on the page — it must
not be reused as a stand-in.

`MERCH_CAMPAIGN` stays `null` until both are known, and no link renders.

### What has not changed

A permanent on-demand store is still the better answer, and still the thing to
ask Bonfire for. This amendment buys one season, not a policy.

---

## Second amendment, 2026-12-16 — shipped without the expiry date

The first amendment allowed a campaign link **on condition it removes itself
when the campaign closes**. That condition is not met, and the link shipped
anyway. Recording it plainly so nobody later reads the first amendment and
assumes the guard is in place.

### What happened

John Chase supplied the campaign URL on 5 December:
`bonfire.com/friends-of-a-fierce-chase/`. It is live, and it is described on
Bonfire as a "Christmas merchandise drop".

**Bonfire does not publish the closing date on the public campaign page.** It
was checked: there is no countdown, no `<time>` element, and nothing in the
page's structured data. The date exists only in the Bonfire dashboard, which
needs the account login.

With launch on 21 December, the board chose to ship the link rather than hold
it until someone read the date off the dashboard.

### The exposure, stated once

Nothing removes this link. When the drop closes, the Shop item in the nav will
point at a page saying the campaign has ended — the precise failure the
original decision was written to prevent. A Christmas drop closes early enough
to print and post before the 25th, so **this may happen within days of
launch**, possibly before it.

### What holds the line instead

- `endsOn` is optional in `data/merch.ts`, with the hole documented at the
  point of use rather than only here.
- `scripts/verify.mjs` prints a note on **every** run naming the missing date.
  It does not fail the build — that was the board's call — but the absence is
  visible each time anyone runs the checks.
- The expiry machinery is built and tested. Supplying the date is a one-line
  change in `data/merch.ts` and needs no code.

### How this closes

Someone with the Bonfire login reads the campaign's end date and adds it. On
the board's email list as of 2026-12-16. Failing that, remove the link when the
drop closes.

A permanent on-demand store remains the right answer and is still unbuilt.
