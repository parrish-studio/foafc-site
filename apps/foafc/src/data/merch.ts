/**
 * Merch — a single outbound link to Bonfire, with an expiry date.
 *
 * ## Why this carries a date
 *
 * ADR 0007 says to link only to an on-demand Bonfire *store*, never a
 * time-boxed *campaign*, because a campaign ends and the nav link goes dead on
 * a date nobody remembers.
 *
 * The board decided on 2026-12-04 to link the Christmas campaign anyway,
 * rather than wait for a permanent store. That is fine, but only on one
 * condition: the link has to remove itself when the campaign closes. So a
 * campaign cannot be configured here without saying when it ends — see the
 * amendment at the end of ADR 0007.
 *
 * ## Filling this in
 *
 * Both fields have to come from whoever runs the Bonfire account (Megan
 * Anderson, as of December 2026). They are NOT guessable:
 *
 *   - `href` — the new campaign's URL. The old one,
 *     bonfire.com/friends-of-fierce-chase-merch, is a different campaign that
 *     ended on 15 January 2026 and still says so. Do not reuse it.
 *   - `endsOn` — the campaign's own closing date, as Bonfire shows it. Not an
 *     estimate, and not "about two weeks".
 *
 * Until both are known this stays `null` and no link renders anywhere. A link
 * that might be dead is worse than no link, which is the whole point of
 * ADR 0007.
 */

export interface MerchCampaign {
  /** Nav label. */
  label: string;
  href: string;
  /**
   * The last day the campaign is live, inclusive, as `YYYY-MM-DD` in the
   * trails' own time zone. The link stops rendering after this date.
   *
   * OPTIONAL ONLY BECAUSE IT HAD TO BE. See the note on MERCH_CAMPAIGN: the
   * board chose to ship the link before anyone had read the closing date off
   * the Bonfire dashboard. Fill this in the moment it is known and the link
   * protects itself again.
   */
  endsOn?: string;
}

/**
 * The live campaign.
 *
 * ## `endsOn` IS MISSING, AND THAT IS A KNOWN HOLE
 *
 * ADR 0007 allows a campaign link only if it expires by itself, because a
 * campaign ends and the link then points at a page reading "this campaign has
 * ended". The second amendment, 2026-12-16, relaxes that: the board chose to
 * ship the link for the launch rather than wait.
 *
 * Bonfire does not publish the closing date on the public campaign page — it
 * was checked — so the date has to be read off the dashboard by whoever runs
 * the account. Until it is here:
 *
 *   - nothing removes this link, in the browser or at build time;
 *   - `verify` reports it as an unguarded link rather than failing, so the
 *     hole is visible on every run instead of being forgotten;
 *   - **this is a Christmas drop.** Print-on-demand drops close well before
 *     the 25th to make delivery, so it may well close within days of launch.
 *
 * Adding the date is a one-line change and needs no code.
 */
export const MERCH_CAMPAIGN: MerchCampaign | null = {
  label: 'Shop',
  href: 'https://www.bonfire.com/friends-of-a-fierce-chase/',
  // endsOn: 'YYYY-MM-DD',  <- the moment the board supplies it.
};

/** `YYYY-MM-DD` for a moment, in the trails' time zone rather than UTC. */
function isoDateInTrailTimeZone(when: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(when);
}

/**
 * The campaign if it is still open, otherwise null.
 *
 * Evaluated at BUILD time, so on its own this only removes the link the next
 * time the site is built. The layout also writes `data-expires` onto the link
 * and a few lines of script remove it in the browser, so a stale build cannot
 * leave a dead link on the page. Both halves are needed; neither is enough.
 */
export function activeMerchCampaign(now: Date = new Date()): MerchCampaign | null {
  if (!MERCH_CAMPAIGN) return null;
  // No date means nothing can judge it stale, so it renders. That is the hole.
  if (!MERCH_CAMPAIGN.endsOn) return MERCH_CAMPAIGN;
  return MERCH_CAMPAIGN.endsOn >= isoDateInTrailTimeZone(now) ? MERCH_CAMPAIGN : null;
}
