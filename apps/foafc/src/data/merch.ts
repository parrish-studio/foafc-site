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
   */
  endsOn: string;
}

/**
 * The live campaign, or null when there is nothing to link to.
 *
 * NULL ON PURPOSE. Awaiting the URL and closing date for the Christmas drop
 * Megan Anderson opened on 2026-11-27. Asked 2026-12-03; see
 * `docs/plans/december-launch.md`.
 */
export const MERCH_CAMPAIGN: MerchCampaign | null = null;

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
  return MERCH_CAMPAIGN.endsOn >= isoDateInTrailTimeZone(now) ? MERCH_CAMPAIGN : null;
}
