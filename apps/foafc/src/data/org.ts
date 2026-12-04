/**
 * Organisation facts, from `docs/source/donate-copy.md`.
 *
 * These are published figures (EIN, charity status, mailing address) rather
 * than personal data. Keep them here so a page never hard-codes them and they
 * only have to be corrected once.
 */

export const ORG = {
  legalName: 'Friends of A Fierce Chase Cross Country Ski Trails',
  shortName: 'Friends of A Fierce Chase',
  ein: '99-1538734',
  charityStatus: '501(c)(3) public charity — IRC Section 509(a)(2)',
  effectiveDate: 'March 20, 2024',
  /*
   * "Elliotsville" with one t, as the organisation's own records spell it.
   * The road is "Elliottsville" everywhere else on the site, which is how
   * Google Maps and OpenStreetMap name it. A mailing address should match the
   * paperwork rather than the map, so the two differ on purpose.
   *
   * Corroborated 2026-12-03: the organisation's own Google Maps listing gives
   * its address as "246 Elliotsville Rd" — one t — on a map whose road label
   * two centimetres away reads "Elliottsville Rd". Google holds both spellings
   * at once, so neither is going to settle it. Leave this alone.
   */
  mailingAddress: ['C/O John Chase', '246 Elliotsville Road', 'Monson, ME 04464'],
} as const;

/**
 * The trailhead, for the map and for weather.
 *
 * **This is the organisation's own Google Maps place**, not a street address:
 *
 *   Friends of A Fierce Chase Cross Country Ski Trails
 *   45.3074855, -69.5088364
 *   Google feature id 0x4cb06b006a65fe79:0x5e26a82a78f1db75
 *
 * Confirmed 2026-12-03 from Google Maps itself.
 *
 * ## Two earlier notes here were wrong, and both are now corrected
 *
 * 1. "The trail system is not in OpenStreetMap or Google Maps as a place."
 *    It is. It has a listing under its own name, with its own feature id, and
 *    that listing is what a visitor searching for us will find.
 *
 * 2. The coordinates were derived from the road rather than the trailhead and
 *    were **about 2.1 km out**. These are the place's own.
 *
 * ## Why `query` is a name and not "246 Elliotsville Rd"
 *
 * Because the address pin is in a stream. 246 Elliotsville Rd is a distinct
 * Google feature (0x4cb06bd3e3bb4b77:…) and, like most rural addresses, it is
 * interpolated along the road rather than surveyed — it lands west of
 * Elliottsville Rd in the water, a few hundred metres from anywhere anyone can
 * park. The named place is surveyed, carries our name on the map, and is where
 * people should actually drive.
 *
 * Keep the postal address for post (see `ORG.mailingAddress`) and the place
 * for navigation. They are not the same thing and should not be made to agree.
 */
export const TRAILHEAD = {
  latitude: 45.3074855,
  longitude: -69.5088364,
  /** What to call it on the page. */
  label: 'Monson, Maine',
  /**
   * What Google Maps is asked to find. The organisation's listed place name —
   * Google resolves it to the listing above. Do not replace this with a street
   * address; see the note above for what happens.
   */
  query: 'Friends of A Fierce Chase Cross Country Ski Trails, Monson, ME',
  timeZone: 'America/New_York',
} as const;

/**
 * Where the organisation posts. Facebook is the source of truth for events and
 * trail conditions — the site mirrors it, and no flow should ever ask anyone to
 * post twice.
 */
export const SOCIAL = [
  { label: 'Facebook', href: 'https://www.facebook.com/friendsofafiercechase' },
] as const;

/**
 * Suggested donation levels.
 *
 * Framed as suggested donations, never as purchases: the site is hosted on
 * Vercel's Hobby plan, which forbids commercial use but explicitly permits
 * asking for donations (ADR 0004). Wording here must not imply a sale.
 *
 * Amounts: Day $20 and Season $150 confirmed by the board 2026-11-01; Family
 * $350 by John Chase 2026-11-16.
 *
 * Names are the board's own, from `docs/source/donate-copy.md`. Each tier used
 * to carry a one-line description ("A day on the trails", and so on) — those
 * were written here, not by the board, and were removed on 2026-12-03 along
 * with the rest of the invented copy on this page. If the board wants
 * descriptions, they can supply them and `note` is waiting.
 */
export interface SuggestedDonation {
  /** The board's own name for the tier. */
  label: string;
  amount: string;
  /** A one-line description, if the board ever supplies one. */
  note?: string;
}

export const SUGGESTED_DONATIONS: readonly SuggestedDonation[] = [
  { label: 'Day Pass', amount: '$20' },
  { label: 'Season Pass', amount: '$150' },
  { label: 'Family Pass', amount: '$350' },
];
