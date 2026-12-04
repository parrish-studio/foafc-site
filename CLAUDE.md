# CLAUDE.md — foafc-site

Standing brief for Claude Code sessions in this repo. Read this first, then `docs/project-brief.md` for full context.

## What this is

The website for **Friends of A Fierce Chase** (FOAFC), a 501(c)(3) cross-country ski trails nonprofit in Monson, Maine — friendsofafiercechase.org. It replaces the current Wix site (paid through March 2028, so there is no deadline pressure).

It is also the **first build of a reusable platform** for small-business sites and apps (Parrish Studio). Every structural decision should serve both goals: ship FOAFC, and keep the packages extractable.

Owner and maintainer: Jeneve Parrish (board member, webmaster, only technical person on the board).

## Repo structure

pnpm workspaces monorepo.

```
apps/foafc/            the FOAFC site — content, pages, config. Keep it thin.
packages/tokens/       design tokens as CSS custom properties. Zero dependencies.
packages/module-*/     self-contained feature modules (trails, events, publishing, …)
docs/                  brief, source material, decisions (ADRs)
```

### Boundary rules (non-negotiable)

1. **Apps import packages. Packages never import apps**, and never contain FOAFC-specific content or copy. FOAFC data lives in `apps/foafc` (or is passed in); a package's own `data/` folder holds only seed/example data.
2. **Each module = framework-agnostic core + thin UI layer.** Schemas, types, data access and CMS/API adapters must not depend on the UI framework. This keeps "swap Trails for Scheduling" real and hedges the framework choice.
3. **Packages talk to external services through an interface** (adapter pattern), so a CMS or Facebook integration can be swapped without touching UI.
4. Packages will eventually be extracted to their own repo and published (likely open source, MIT). Write them as if that has already happened: own README, own `package.json`, no relative imports reaching outside the package.

## Styling

- **Plain CSS with custom properties. No MUI, no Tailwind, no CSS-in-JS.** Stability and easy client reskinning are the point.
- All color, type, spacing and radius values come from `packages/tokens`. Components never hard-code a hex value.
- A client reskin should be a token-file swap and nothing else.

### Source of truth

- **The published Canva Code prototype is canonical for brand design** — colour, type,
  spacing, margin and padding. Read values from it rather than from any summary in these
  docs. Where an earlier note here disagrees with the prototype, the prototype wins and
  the note should be corrected.
- **Copy, site organisation and content are NOT final.** The prototype's wording is a
  draft; treat page structure, section order and text as open until the board signs off.
  Do not treat prototype copy as a specification the way you would its design values.
- How to read the prototype — **two sources, and you need both**:
  - **Values**: `curl` the published URL in `docs/project-brief.md`. Its HTML embeds a
    content dictionary as JSON — every string, colour, font and font size. Do not strip
    `<script>` tags; that is where it lives. No Canva export is needed, and the Canva
    connector's `read-design` returns empty for Code designs.
  - **Structure**: that dictionary has **no layout, no section order and no page
    grouping**, so it cannot tell you how a page is built. Open the prototype in the
    agent browser instead and look. It loads fine — an early refusal in this project was
    a site-permission prompt, not a block. The body is a cross-origin iframe, so
    `getComputedStyle` and the accessibility tree do not reach it; screenshots do.
  - **`docs/source/prototype-structure.md` already records what every page contains.**
    Read that before re-deriving anything.
- Values recorded in these docs before 2026-10-11 as "confirmed from Canva brand docs"
  (amber `#d4922a`, cream `#f5f0e8`, Archivo Black, Source Sans 3) came from a session
  that does not appear to have actually read the prototype. They are superseded.

## Stack — decided vs. open

Decided: GitHub, static site + light headless CMS, free-tier hosting, DNS cutover from Wix at launch.

- **Astro** for `apps/foafc`, static output by default (ADR 0002).
- **React** for interactive islands and for every module's UI layer, so module components also work in Next.js for future clients. No `.astro` components inside `packages/`.
- **Keystatic in GitHub mode** as the CMS (ADR 0003). Content lives in the repo; editors sign in at `/keystatic` with GitHub accounts; saves commit to `main`. Public pages stay static; only Keystatic's routes need a server adapter. Keystatic schemas belong in `apps/foafc`; reusable field definitions can come from module cores.

- **Vercel, Hobby plan** (ADR 0004). Account owned by friendsofafiercechase@gmail.com; the repo is public (required for Hobby to deploy from the org), so never commit secrets or private board material. Hobby is non-commercial: nothing on the site may sell goods or services directly.

**Open:**
1. Live data source for trail status ("All trails open — 6 miles groomed") and the weather widget
2. Pulling Facebook events/posts in automatically
3. Donation processor (existing: PayPal, Venmo; options: Stripe, Zeffy, Givebutter)

Record each decision as an ADR in `docs/decisions/`.

## Product principles

- **Nobody posts twice.** Direction is decided per content type and each item has
  exactly one origin (ADR 0005): **blog posts originate here** and are pushed to
  Meta; **news, events and trail conditions originate on Meta** and are pulled in.
  John Chase posts conditions via Facebook Live — never design a flow that moves
  that into a CMS. `News` and `Events` are reserved for Meta-sourced content and
  must not become Keystatic collections.
- **Board continuity.** Board members are not technical. Admin tools must be usable without touching code. Keep `HANDOFF.md` current whenever a service, account or secret is added.
- **Transferability.** This repo will be transferred to a future webmaster. No secrets in the repo; all external accounts owned by the org (friendsofafiercechase@gmail.com) where possible.
- **Accessibility and SEO are baseline**, not polish: semantic HTML, alt text, page descriptions, keyboard navigation, sufficient contrast.
- Board priorities, in order: (1) trail information, (2) events and community engagement, (3) donations and supporter growth.

## Known data issues

- **It is always "A Fierce Chase" — capital A. Never lowercase it.** The "A" is an
  initial: the trails are named for John and Sue Chase's son, **Aquila Fierce
  Chase**, so the organisation is "Friends of A Fierce Chase" and the trail
  system is "A Fierce Chase". It reads like a typo and will keep getting
  "corrected"; it is not one.
  **John's own 2018 account names the son** — "The Legend of A Fierce Chase",
  now published on the About page and transcribed in
  `docs/source/john-chase-website-requests-2026-11.md`. That is the first
  source that explains *why* the A is capital rather than merely asserting it.
  **The logo artwork agrees**: the circular badge reads "A FIERCE CHASE". It is the
  Canva prototype's text and the logo usage guide's prose that lowercase it, and those
  two are wrong on this point — do not use them as authority for the casing.

- ~~Pricing~~ — **resolved.** Day **$20** and season **$150** confirmed by the
  board 2026-11-01; **Family $350** confirmed by John Chase, 2026-11-16. The
  prototype's $10 day pass is wrong. All three are in
  `apps/foafc/src/data/org.ts`. Present every pass as a **suggested donation**,
  never a purchase (ADR 0004).
- ~~The trail history timeline is invented~~ — **resolved 2026-12-03.** John
  Chase supplied the real history by email on 2026-11-16: fourteen entries from
  the 1999 opening to the 2026 trail maps, now in
  `apps/foafc/src/data/board.ts`. Two things to know: the 501(c)(3) entry
  (March 20, 2024) was added by us because John's list omits it, and the 2018
  entry names **Eileen McKinnon** as a donor — a private individual on a public
  page, so confirm she is content to be named.
- Wolf Chase Loop km figure in the source looks wrong; see `packages/module-trails/data/trails.json`.
- ~~Heading typeface~~ — **resolved 2026-10-11.** The prototype uses **Fraunces** bold
  (serif) for headings and **Libre Franklin** for body, not Archivo Black / Source Sans 3.
  Read directly from the published prototype's embedded design data. Both are self-hosted
  via `@fontsource`.

## Licensing

Code is MIT (`LICENSE`). FOAFC content and branding are excluded and belong to the organization. Keep FOAFC content in `apps/foafc` (e.g. `src/content`) so the line between licensed code and excluded content stays clear; packages must contain no FOAFC content beyond seed data.

## Conventions

- Package manager: pnpm. Node LTS.
- `pnpm check` runs types, Astro diagnostics and `pnpm verify`. `verify`
  (`scripts/verify.mjs`) enforces the rules a type checker cannot see: the
  capital A, the package boundaries, no hard-coded colours outside
  `packages/tokens`, no secrets in committable files, trail data that parses,
  rendered text with no spaces swallowed by an Astro expression, and the
  accessibility basics a machine can be certain about (one `h1` per page, no
  skipped heading levels, every image with an alt, every link and iframe with
  a name). Add to it rather than re-running greps.
- CI runs `check`, `build` and `verify` on every push and PR; a weekly workflow
  runs `pnpm audit` (failing on high and critical only, for reasons recorded in
  `HANDOFF.md`); Dependabot opens one grouped PR a week. Keystatic commits
  straight to `main` via the GitHub API, so CI is the only check that sees a
  board member's content edit — no git hook can.
- Commit messages: short imperative subject; explain *why* in the body when not obvious.
