#!/usr/bin/env node
/*
 * Repo invariants — the checks that were being run by hand, one grep at a time.
 *
 * Each of these has already caught a real bug in this project at least once.
 * `tsc` and `astro check` cover types; this covers the rules that live in
 * CLAUDE.md and in the shape of the repo, which no type checker can see.
 *
 * Run it with `pnpm verify`. It needs a build on disk for the rendered-text
 * check; that one is skipped with a notice if `dist/` is absent.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/*
 * Fail with a sentence rather than a stack trace when the wrong Node is on
 * PATH. There are fourteen of them in this machine's nvm directory and a new
 * shell can land on v14, where this script dies inside node:fs with a
 * TypeError that says nothing about the real problem. Same trap as the stale
 * pnpm shim documented in apps/foafc/README.md.
 */
const REQUIRED_NODE_MAJOR = 22;
const nodeMajor = Number(process.versions.node.split('.')[0]);
if (nodeMajor < REQUIRED_NODE_MAJOR) {
  console.error(
    `verify: needs Node ${REQUIRED_NODE_MAJOR} or newer, found ${process.versions.node} ` +
      `(${process.execPath}).\n` +
      '  nvm use --lts, or run it through corepack, then try again.',
  );
  process.exit(1);
}

const failures = [];
const notes = [];

function fail(check, file, line, message) {
  failures.push({ check, where: line ? `${file}:${line}` : file, message });
}

function gitList(...args) {
  return execFileSync('git', [...args, '-z'], { cwd: root, encoding: 'utf8' })
    .split('\0')
    .filter(Boolean);
}

/** Every file git tracks, so build output and node_modules stay out of scope. */
const tracked = gitList('ls-files');

/*
 * Tracked files plus anything untracked that is not ignored — the set that
 * could reach a commit. Only the secret scan uses this: a key in a file you
 * have not added yet is still one `git add .` away from a public repo.
 */
const committable = [...tracked, ...gitList('ls-files', '--others', '--exclude-standard')];

const TEXT_EXTENSIONS = new Set([
  '.ts', '.tsx', '.js', '.mjs', '.cjs', '.astro', '.css', '.json',
  '.md', '.mdoc', '.mdx', '.html', '.yml', '.yaml', '.txt',
]);

const textFiles = tracked.filter((f) => TEXT_EXTENSIONS.has(path.extname(f)));

/** Read a tracked file, or null if it is binary or unreadable. */
function read(relative) {
  try {
    return readFileSync(path.join(root, relative), 'utf8');
  } catch {
    return null;
  }
}

function eachLine(relative, fn) {
  const text = read(relative);
  if (text === null) return;
  text.split('\n').forEach((line, i) => fn(line, i + 1));
}

// ---------------------------------------------------------------------------
// 1. "A Fierce Chase" — capital A, always.
//
// The A is an initial, not an article. It reads like a typo, so it keeps
// getting "corrected" — by people and by autocorrect alike.
// Docs are exempt: they quote the prototype and the logo guide, both of which
// get this wrong, and quoting them accurately is the point.
// ---------------------------------------------------------------------------
{
  const inScope = (f) => f.startsWith('apps/') || f.startsWith('packages/');
  const lowercaseA = /\ba fierce chase\b/i;

  for (const file of textFiles.filter(inScope)) {
    eachLine(file, (line, n) => {
      const match = line.match(lowercaseA);
      if (match && match[0][0] === 'a') {
        fail('capital-A', file, n, `"${match[0]}" — the A is an initial, capitalise it`);
      }
    });
  }
}

// ---------------------------------------------------------------------------
// 2. Package boundaries (CLAUDE.md, non-negotiable rules 1 and 2).
//
// Packages are written as if they had already been extracted to their own
// repo. A reference to the app is the one mistake that makes that untrue, and
// it compiles fine right up until the day someone tries the extraction.
// ---------------------------------------------------------------------------
{
  const packageFiles = tracked.filter((f) => f.startsWith('packages/'));

  for (const file of packageFiles) {
    if (path.extname(file) === '.astro') {
      fail('boundary', file, null, 'no .astro inside packages — UI layers are React');
    }
  }

  const reachesOut = /from\s+['"](\.\.\/)*apps\/|from\s+['"]@foafc\/|require\(['"]@foafc\//;
  for (const file of packageFiles.filter((f) => TEXT_EXTENSIONS.has(path.extname(f)))) {
    eachLine(file, (line, n) => {
      const code = line.replace(/\/\/.*$/, '').replace(/\/\*.*?\*\//g, '');
      if (reachesOut.test(code)) {
        fail('boundary', file, n, 'packages must not import from apps');
      }
    });
  }
}

// ---------------------------------------------------------------------------
// 3. No hard-coded colours outside packages/tokens.
//
// A client reskin is meant to be a token-file swap and nothing else. One
// stray hex in a component is all it takes for that to stop being true.
// ---------------------------------------------------------------------------
{
  const inScope = (f) =>
    (f.startsWith('apps/') || f.startsWith('packages/')) &&
    !f.startsWith('packages/tokens/') &&
    ['.css', '.astro', '.tsx', '.ts'].includes(path.extname(f));

  const hex = /#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/;

  for (const file of textFiles.filter(inScope)) {
    eachLine(file, (line, n) => {
      // Comments explain the tokens; they are not what ships to the browser.
      const code = line.replace(/\/\/.*$/, '').replace(/\/\*.*?\*\//g, '');
      const match = code.match(hex);
      if (match) {
        fail('tokens', file, n, `hard-coded colour ${match[0]} — use a token`);
      }
    });
  }
}

// ---------------------------------------------------------------------------
// 4. Secrets. The repo is public because Vercel's Hobby plan requires it.
// ---------------------------------------------------------------------------
{
  const patterns = [
    [/\bghp_[A-Za-z0-9]{20,}/, 'GitHub personal access token'],
    [/\bgithub_pat_[A-Za-z0-9_]{20,}/, 'GitHub fine-grained token'],
    [/\bsk_live_[A-Za-z0-9]{10,}/, 'Stripe live key'],
    [/\bAKIA[0-9A-Z]{16}\b/, 'AWS access key id'],
    [/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, 'private key'],
  ];

  const scannable = committable.filter((f) => TEXT_EXTENSIONS.has(path.extname(f)));
  for (const file of scannable) {
    if (file === 'scripts/verify.mjs') continue; // the patterns live here
    eachLine(file, (line, n) => {
      for (const [pattern, what] of patterns) {
        if (pattern.test(line)) fail('secrets', file, n, `looks like a ${what}`);
      }
    });
  }

  for (const file of committable) {
    const name = path.basename(file);
    if (name === '.env' || (name.startsWith('.env.') && !name.endsWith('.example'))) {
      fail('secrets', file, null, 'environment file is tracked — it should not be');
    }
  }
}

// ---------------------------------------------------------------------------
// 5. Trail data parses.
//
// The parser is the gate between the data file and the pages. Running it here
// means a bad edit fails fast and with a path, rather than at build time.
// ---------------------------------------------------------------------------
{
  try {
    const { parseTrailSystem } = await import('../packages/module-trails/src/core/parse.ts');
    parseTrailSystem(JSON.parse(read('packages/module-trails/data/trails.json')));
  } catch (error) {
    if (error?.code === 'ERR_UNKNOWN_FILE_EXTENSION' || error?.code === 'ERR_MODULE_NOT_FOUND') {
      notes.push('trail data: skipped — this Node cannot import TypeScript directly');
    } else {
      fail('trail-data', 'packages/module-trails/data/trails.json', null, String(error.message ?? error));
    }
  }
}

// ---------------------------------------------------------------------------
// 5c. No selector sets the same property twice outside a media query.
//
// Two rules for one selector both setting `object-position` is legal CSS: the
// later wins and the earlier is dead. Nothing warns. The hero image carried
// exactly that for weeks, so two separate attempts to fix the crop edited a
// rule that had no effect, and the page looked fixed at the width it was
// checked at and broken at every other.
//
// Rules inside @media are skipped: redeclaring a property per breakpoint is
// the entire point of a media query. So are grouped selectors — writing
// `.a, .b { gap: 1rem }` and then `.b { gap: 2rem }` is a base style with a
// deliberate override, not a mistake. Only a selector that appears ALONE in
// two rules, both setting the same property, is counted.
// ---------------------------------------------------------------------------
{
  const files = tracked.filter((f) => f.endsWith('.css') && !f.startsWith('packages/tokens/'));
  for (const file of files) {
    let css = (read(file) ?? '').replace(/\/\*[\s\S]*?\*\//g, '');

    // Drop at-rule blocks (@media, @supports) along with their contents.
    let out = '';
    for (let i = 0; i < css.length; i++) {
      if (css[i] === '@') {
        const brace = css.indexOf('{', i);
        if (brace === -1) break;
        let depth = 0;
        let j = brace;
        for (; j < css.length; j++) {
          if (css[j] === '{') depth++;
          else if (css[j] === '}' && --depth === 0) break;
        }
        i = j;
        continue;
      }
      out += css[i];
    }

    const seen = new Map(); // "selector|property" -> true
    for (const match of out.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const selectors = match[1].split(',').map((x) => x.trim().replace(/\s+/g, ' ')).filter(Boolean);
      const props = [
        ...new Set(
          [...match[2].matchAll(/(^|;)\s*([a-z-]+)\s*:/g)].map(([, , name]) => name),
        ),
      ].filter((name) => !name.startsWith('--'));

      // A grouped rule is a base style; specialising one of its selectors
      // afterwards is intended. Only single-selector rules are tracked.
      if (selectors.length !== 1) continue;

      for (const selector of selectors) {
        for (const prop of props) {
          const key = `${selector}|${prop}`;
          if (seen.has(key)) {
            const line = out.slice(0, match.index).split('\n').length;
            fail(
              'css-duplicate',
              file,
              line,
              `"${selector}" sets ${prop} in more than one rule — the later wins and the earlier is dead code`,
            );
          }
          seen.set(key, true);
        }
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 5d. A merch campaign cannot be published without a closing date.
//
// ADR 0007 forbids linking a time-boxed Bonfire campaign, because the link
// dies on a date nobody remembers. The board overrode that on 2026-12-04 on
// one condition: the link removes itself when the campaign closes.
//
// That condition is only real if the date is actually there. This fails the
// build on a campaign with a missing, malformed or already-past `endsOn`,
// because each of those ships exactly the dead link the ADR was written to
// prevent.
// ---------------------------------------------------------------------------
{
  const merch = read('apps/foafc/src/data/merch.ts');
  if (merch) {
    const assignment = merch.match(
      /export const MERCH_CAMPAIGN[^=]*=\s*([\s\S]*?);\n/,
    )?.[1]?.trim();

    if (assignment && assignment !== 'null') {
      /*
       * Strip comments first. A commented-out `// endsOn: 'YYYY-MM-DD'`
       * placeholder is exactly the shape of a real value, and reading it as
       * one reports a malformed date that nobody wrote.
       */
      const live = assignment
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/(^|\s)\/\/[^\n]*/g, '$1');
      const endsOn = live.match(/endsOn:\s*'([^']*)'/)?.[1];
      const href = live.match(/href:\s*'([^']*)'/)?.[1];
      const where = 'apps/foafc/src/data/merch.ts';

      if (!href) {
        fail('merch', where, null, 'a campaign is configured with no href');
      }
      if (!endsOn) {
        // A note, not a failure: the board shipped without the date on
        // 2026-12-16 (ADR 0007, second amendment). Keep it loud on every run
        // so it is not quietly forgotten, but do not block the build.
        notes.push(
          'merch: the Bonfire link has no endsOn, so nothing removes it when the campaign closes — add the date from the Bonfire dashboard',
        );
      } else if (!/^\d{4}-\d{2}-\d{2}$/.test(endsOn)) {
        fail('merch', where, null, `endsOn must be YYYY-MM-DD, got "${endsOn}"`);
      } else {
        const today = new Intl.DateTimeFormat('en-CA', {
          timeZone: 'America/New_York',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        }).format(new Date());
        if (endsOn < today) {
          fail(
            'merch',
            where,
            null,
            `the campaign closed on ${endsOn} — remove it rather than shipping a dead link`,
          );
        }
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 5a. Every custom property referenced actually exists.
//
// `margin-top: var(--space-5)` is not an error. CSS treats an undefined
// custom property as an invalid value at computed-value time and quietly falls
// back to the initial value — 0 for a margin. Nothing warns, the build passes,
// and the gap is simply gone. That exact mistake shipped five collapsed
// margins to this stylesheet before anyone looked at the page.
//
// The spacing scale deliberately skips steps (1,2,3,4,6,8,12,16), which makes
// inventing `--space-5` an easy and completely silent error.
//
// A reference is allowed if the token package defines it, or the same file
// does, or the `var()` supplies a fallback.
// ---------------------------------------------------------------------------
{
  const tokenFiles = tracked.filter((f) => f.startsWith('packages/tokens/') && f.endsWith('.css'));
  const defined = new Set();
  for (const file of tokenFiles) {
    for (const [, name] of (read(file) ?? '').matchAll(/(--[A-Za-z0-9-]+)\s*:/g)) defined.add(name);
  }

  const consumers = tracked.filter(
    (f) => f.endsWith('.css') && !f.startsWith('packages/tokens/'),
  );
  for (const file of consumers) {
    const css = read(file) ?? '';
    const local = new Set(
      [...css.matchAll(/(--[A-Za-z0-9-]+)\s*:/g)].map(([, name]) => name),
    );
    const seen = new Set();
    for (const match of css.matchAll(/var\(\s*(--[A-Za-z0-9-]+)\s*([,)])/g)) {
      const [, name, next] = match;
      if (next === ',') continue; // has a fallback
      if (defined.has(name) || local.has(name) || seen.has(name)) continue;
      seen.add(name);
      const line = css.slice(0, match.index).split('\n').length;
      fail('tokens', file, line, `var(${name}) is not defined — it will silently compute to the initial value`);
    }
  }
}

// ---------------------------------------------------------------------------
// 6. Rendered text, for the whitespace Astro eats.
//
// Astro drops the newline between a line of text and an expression on the next
// line, so `the\n{ORG.shortName}` renders as "theA Fierce Chase". It is
// invisible in the source and obvious on the page. This looks for the symptom
// in the built HTML instead: a word running straight into a capital, a digit
// or punctuation-then-letter — and, since it happened, a NUMBER running
// straight into a word ("27years old"), which the first pattern missed
// because it requires letters before the join.
//
// Three or more letters after the digit, so that real units survive: "10km",
// "5k" and "2026" are fine, "27years" is not.
// ---------------------------------------------------------------------------
const dist = path.join(root, 'apps/foafc/dist/client');
const builtPages = existsSync(dist)
  ? (await import('node:fs')).globSync('**/*.html', { cwd: dist })
  : null;

if (builtPages === null) {
  notes.push('built pages: skipped — no build found, run `pnpm build` first');
} else {
  // Words that legitimately run letters together. Keep this short: every
  // entry here is a check that no longer runs.
  const allowed = [/PayPal/g, /GitHub/g, /YouTube/g, /OpenStreetMap/g, /JavaScript/g, /CanAm/g];
  const suspicious = /[a-z]{2,}(?:[A-Z][a-z]|\d|[:;,.][A-Za-z])|\d[a-z]{3,}/g;

  for (const file of builtPages) {
    const where = `apps/foafc/dist/client/${file}`;
    const html = readFileSync(path.join(dist, file), 'utf8');
    const body = html.slice(html.indexOf('<body'));

    let text = html
      .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&[a-z]+;|&#\d+;/gi, ' ');
    for (const word of allowed) text = text.replace(word, ' ');

    for (const match of text.matchAll(suspicious)) {
      fail('rendered-text', where, null,
        `"${match[0]}" — missing space, probably swallowed by an Astro expression`);
    }

    // -----------------------------------------------------------------------
    // 7. Accessibility basics (CLAUDE.md: baseline, not polish).
    //
    // Only the parts a machine can be certain about. A missing alt or an
    // unnamed link is a defect by definition; whether an alt is any *good* is
    // not something to check here.
    // -----------------------------------------------------------------------
    const headings = [...body.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)]
      .map((m) => ({ level: Number(m[1]), text: m[2].replace(/<[^>]+>/g, ' ').trim() }));

    const h1s = headings.filter((h) => h.level === 1);
    if (h1s.length !== 1) {
      fail('a11y', where, null,
        `${h1s.length} <h1> elements — a page needs exactly one`);
    }

    headings.reduce((previous, heading) => {
      if (previous && heading.level > previous + 1) {
        fail('a11y', where, null,
          `heading jumps h${previous} to h${heading.level} ("${heading.text.slice(0, 40)}") — ` +
          'screen reader users navigate by this outline');
      }
      return heading.level;
    }, 0);

    for (const match of body.matchAll(/<img\b[^>]*>/gi)) {
      // Astro minifies alt="" to a bare `alt`, which is the same thing.
      if (!/\balt\b/.test(match[0])) {
        fail('a11y', where, null, `<img> with no alt: ${match[0].slice(0, 70)}…`);
      }
    }

    for (const match of body.matchAll(/<iframe\b[^>]*>/gi)) {
      if (!/\btitle=/.test(match[0])) {
        fail('a11y', where, null, '<iframe> with no title attribute');
      }
    }

    for (const match of body.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
      const label = match[2].replace(/<[^>]+>/g, ' ').trim();
      const hasAlt = /\balt="[^"]+"/.test(match[2]);
      if (!label && !hasAlt && !/aria-label=/.test(match[1])) {
        fail('a11y', where, null, `link with no accessible name: ${match[0].slice(0, 70)}…`);
      }
    }
  }
}

// ---------------------------------------------------------------------------

for (const note of notes) console.log(`  · ${note}`);

if (failures.length === 0) {
  console.log(`verify: ${tracked.length} tracked files, no problems found.`);
  process.exit(0);
}

const byCheck = new Map();
for (const failure of failures) {
  if (!byCheck.has(failure.check)) byCheck.set(failure.check, []);
  byCheck.get(failure.check).push(failure);
}

for (const [check, list] of byCheck) {
  console.error(`\n${check}:`);
  for (const { where, message } of list) console.error(`  ${where}\n    ${message}`);
}
console.error(`\nverify: ${failures.length} problem(s).`);
process.exit(1);
