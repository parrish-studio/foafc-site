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
  /**
   * Last day, for an event that runs over several. Inclusive. Omit it for a
   * single day. An event is "upcoming" until its last day has passed, so a
   * weekend does not vanish from the page on the Sunday morning.
   */
  endDate?: string;
  name: string;
  /** One line on what it is, where that is not obvious from the name. */
  description?: string;
  /** Who runs it, when that is not FOAFC. */
  host?: string;
  /**
   * Replaces the generated date text, for a run of dates that is neither one
   * day nor an unbroken range — the five amphibian survey nights, say. Set it
   * and `date`/`endDate` are still what the page sorts and filters on, so keep
   * them honest: first night and last night.
   */
  dateLabel?: string;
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
    date: '2026-01-10',
    name: 'Cross Country Ski Clinic',
    description:
      'A learn-to-ski day with instruction on ski technique, equipment and trail etiquette. Trail use, equipment, instruction and transportation were included.',
    host: 'Skowhegan Outdoors',
  },
  {
    date: '2026-02-21',
    name: 'Fifth Annual COVID Classic 10km Ski Race',
    description:
      'A self-timed 10km classic-style cross-country ski race, held in conjunction with the Monson Snowroller Day celebration.',
  },
  {
    date: '2026-02-28',
    name: 'Cross Country Ski Clinic',
    description:
      'A learn-to-ski day with instruction on ski technique, equipment and trail etiquette. Trail use, equipment, instruction and transportation were included.',
    host: 'Skowhegan Outdoors',
  },
  {
    date: '2026-03-05',
    name: 'Artist Meet and Greet',
    description:
      "A welcome to winter for Monson Arts' newest residents, on skis, snowshoes or fat bikes, with hot chocolate and a bonfire.",
  },
  {
    date: '2026-04-10',
    endDate: '2026-05-14',
    dateLabel: '10 and 30 April, 6, 13 and 14 May 2026',
    name: 'Maine Big Night Amphibian Count',
    description:
      'Amphibians were counted on the section of Elliotsville Road beside the trails, to measure population size and diversity and to identify road crossing problems for migrating amphibians.',
  },
  {
    date: '2026-10-10',
    endDate: '2026-10-11',
    name: 'Trail Clearing Weekend',
    description:
      'Rock picking on the Meandering Moose Loop, Coyote Connector and T-Rex trails.',
  },
  {
    date: '2026-10-24',
    endDate: '2026-10-25',
    name: 'Trail Clearing Weekend',
    description:
      'Clearing encroaching trees from the sides of the Fierce Fisher Loop and Bobcat Blaze Trail.',
  },
  {
    date: '2026-11-12',
    name: 'Moosehead Outdoor Recreational Summit',
    description:
      'A presentation alongside other area recreational service providers on programs, events, volunteer opportunities and new developments.',
  },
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
  return EVENTS.filter((event) => (event.endDate ?? event.date) >= today).sort((a, b) =>
    a.date.localeCompare(b.date),
  );
}

/** Events already held, most recent first. */
export function pastEvents(now: Date = new Date()): readonly FoafcEvent[] {
  const today = isoDateInTrailTimeZone(now);
  return EVENTS.filter((event) => (event.endDate ?? event.date) < today).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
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

/** Parsed as UTC noon so the date can never slip a day either way. */
function atUtcNoon(date: string): Date {
  return new Date(`${date}T12:00:00Z`);
}

const DAY = new Intl.DateTimeFormat('en-GB', { day: 'numeric', timeZone: 'UTC' });
const MONTH = new Intl.DateTimeFormat('en-GB', { month: 'long', timeZone: 'UTC' });
const YEAR = new Intl.DateTimeFormat('en-GB', { year: 'numeric', timeZone: 'UTC' });

/**
 * "24–25 October 2026", collapsing whatever the two ends share — the month and
 * the year when they fall in one month, the year alone when they do not.
 */
function formatDateRange(from: string, to: string): string {
  const start = atUtcNoon(from);
  const end = atUtcNoon(to);
  const startDay = `${DAY.format(start)} ${MONTH.format(start)}`;
  const endDay = `${DAY.format(end)} ${MONTH.format(end)}`;

  if (YEAR.format(start) !== YEAR.format(end)) {
    return `${startDay} ${YEAR.format(start)} – ${endDay} ${YEAR.format(end)}`;
  }
  if (MONTH.format(start) !== MONTH.format(end)) {
    return `${startDay} – ${endDay} ${YEAR.format(end)}`;
  }
  return `${DAY.format(start)}–${DAY.format(end)} ${MONTH.format(end)} ${YEAR.format(end)}`;
}

/**
 * The date as a visitor reads it. A single day carries its weekday, because
 * "Saturday" is the useful half of a date for something you might turn up to;
 * a range or a scattered set of nights does not, because six weekdays in one
 * line is noise.
 */
export function eventDateText(event: FoafcEvent): string {
  if (event.dateLabel) {
    return event.dateLabel;
  }
  if (event.endDate) {
    return formatDateRange(event.date, event.endDate);
  }
  return formatEventDate(event.date);
}

/**
 * Whether one `datetime` attribute can honestly stand for the whole event.
 * It cannot for a range or a scattered set, so the page drops the `<time>`
 * element rather than publish a machine-readable date that is not the event.
 */
export function isSingleDay(event: FoafcEvent): boolean {
  return event.endDate === undefined && event.dateLabel === undefined;
}
