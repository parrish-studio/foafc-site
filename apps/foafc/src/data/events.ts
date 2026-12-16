/**
 * Events — TEMPORARY, and meant to be deleted.
 *
 * ## Why this file exists at all
 *
 * ADR 0005 is explicit: events originate on Meta and are pulled in, and
 * `Events` must never become a Keystatic collection. That decision stands.
 * This file is not a reversal of it — it is a stopgap with a deadline.
 *
 * At the December 2026 launch the Facebook pull was not built, so the Events
 * page had nothing on it while John Chase had already sent three dated events
 * by email. Shipping a launch with an empty Events page, holding content we
 * had been given, was the worse of the two options.
 *
 * ## The condition for deleting this file
 *
 * When the Facebook pull is live, delete `events.ts`, delete its import in
 * `pages/events.astro`, and render the pulled feed instead. Nothing else
 * should come to depend on this module. See `docs/plans/december-launch.md`
 * and the amendment at the end of ADR 0005.
 *
 * ## Editing it
 *
 * This is a code file, which means only the webmaster can change it — that is
 * a cost, not a feature, and it is the main reason this arrangement is
 * temporary. Keep entries in date order; `upcomingEvents()` handles the rest.
 */

export interface FoafcEvent {
  /** ISO date, `YYYY-MM-DD`. Local to the trails (America/New_York). */
  date: string;
  name: string;
  /** One line on what it is, where that is not obvious from the name. */
  description?: string;
  /** Who runs it, when that is not FOAFC. */
  host?: string;
}

/**
 * Everything the board has given us, past and future, in date order.
 *
 * Source: John Chase, email of 2026-11-16, transcribed in
 * `docs/source/john-chase-website-requests-2026-11.md`.
 *
 * John also asked that the events held during 2026 be listed. He has not sent
 * that list yet, so the past section is thin — it holds only the one event we
 * were given a date for. Chase him for the rest.
 */
export const EVENTS: readonly FoafcEvent[] = [
  {
    date: '2026-12-13',
    name: 'Learn to Ski Day',
    description: 'An introduction to cross-country skiing on the trails, with instruction.',
    host: 'Skowhegan Outdoors',
  },
  {
    date: '2027-01-02',
    name: 'Bill Koch League Race',
    // Confirmed by John Chase, 2026-12-06: it is the Bill Koch League, not
    // "Billy", and it runs under NENSA for kindergarten through 8th grade —
    // wider than the "middle school" the first listing implied.
    description: 'A cross-country ski race for skiers in kindergarten through 8th grade.',
    host: 'New England Nordic Ski Association (NENSA)',
  },
  {
    date: '2027-02-20',
    name: 'Monson Snowroller Day',
    description: 'A community day on the trails, with a 10km cross-country ski race.',
  },
];

/** `YYYY-MM-DD` for a date, in the trails' own time zone rather than UTC. */
function isoDateInTrailTimeZone(when: Date): string {
  // `en-CA` formats as YYYY-MM-DD, which is what we want to compare against.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(when);
}

/**
 * Events today or later, soonest first.
 *
 * Compared as date strings in the trails' time zone, so an event does not
 * disappear at 7pm the evening before because the build host runs in UTC.
 *
 * NOTE: this is evaluated at BUILD time, not in the browser. A static site
 * that has not been rebuilt for a month will happily show a fortnight-old
 * event as upcoming. Until the Facebook pull replaces this, a scheduled
 * rebuild — or simply publishing something — is what keeps it honest.
 */
export function upcomingEvents(now: Date = new Date()): readonly FoafcEvent[] {
  const today = isoDateInTrailTimeZone(now);
  return EVENTS.filter((event) => event.date >= today).sort((a, b) =>
    a.date.localeCompare(b.date),
  );
}

/** Events already held, most recent first. */
export function pastEvents(now: Date = new Date()): readonly FoafcEvent[] {
  const today = isoDateInTrailTimeZone(now);
  return EVENTS.filter((event) => event.date < today).sort((a, b) => b.date.localeCompare(a.date));
}

/** "Saturday, 13 December 2026" — for display. */
export function formatEventDate(date: string): string {
  // Parsed as UTC noon so the date can never slip a day either way.
  const parsed = new Date(`${date}T12:00:00Z`);
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}
