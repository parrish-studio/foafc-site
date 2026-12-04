/**
 * The current fundraising appeal.
 *
 * Separate from `SUGGESTED_DONATIONS`, which are the standing pass amounts.
 * This is the specific thing being raised for right now, and it has an end:
 * once the match is raised, this comes off the page.
 *
 * ## Where the figures come from
 *
 * All from John Chase's emails to the board, transcribed in
 * `docs/source/john-chase-website-requests-2026-11.md`:
 *
 *   - 2026-08-06: the grant application covered the **Eagle Pass and Bat
 *     Hollow** bridges.
 *   - 2026-11-19: awarded **$49,800** from the Maine Trails Bond for two
 *     bridges over Monson Stream.
 *   - 2026-12-03: **"We need to raise $5,000 to secure the $50,000 grant."**
 *
 * The award is $49,800, not $50,000 — John was rounding in conversation. The
 * precise figure is used here because it is a public grant and a donor can
 * look it up.
 *
 * ## No progress bar
 *
 * `raised` is deliberately absent. A thermometer needs somebody to update it,
 * and one stuck at $0 for a month does more harm than no thermometer at all.
 * Add it only if someone commits to maintaining it.
 */

export interface Appeal {
  /** Short name, used as the section heading. */
  title: string;
  /** What the grant pays for. */
  grantAmount: string;
  grantSource: string;
  /** What the organisation has to raise to unlock it. */
  matchAmount: string;
  /** The two bridges, named. */
  bridges: readonly string[];
}

export const BRIDGE_APPEAL: Appeal = {
  title: 'The Monson Stream bridges',
  grantAmount: '$49,800',
  grantSource: 'the Maine Trails Bond',
  matchAmount: '$5,000',
  bridges: ['Eagle Pass', 'Bat Hollow'],
};

/**
 * The vintage trail signs.
 *
 * John removed these from the trails in November 2026 and wants to sell them
 * to raise money (2026-11-18). They are twenty-seven years old, which dates
 * them to the trails opening in 1999 — that is the story, and it is why they
 * are worth something to somebody.
 *
 * ## Why there is no price and no button
 *
 * The site is on Vercel's Hobby plan, which forbids commercial use but
 * permits asking for donations (ADR 0004). Selling goods here would be
 * commercial use. So the signs are shown and described, and the transaction
 * happens by email — which is also simply how you sell six unique second-hand
 * objects.
 *
 * ## Open
 *
 * Where the proceeds go has NOT been confirmed. John's original plan was a new
 * ATV or UTV for grooming, but the Maine Community Foundation's $25,000
 * (2026-11-20) already covers that, so Jeneve proposed pointing the sign money
 * at the bridge match instead and asked John on 2026-12-03. No reply yet.
 *
 * Until he answers, the copy says the signs support the trails and does not
 * name a destination. Do not guess — a donor told the money is for bridges
 * when it bought a UTV has been misled.
 *
 * ## Photographs
 *
 * John sent five, which are in the organisation's Drive. They are not in the
 * repo yet; see `docs/plans/december-launch.md` for the photo pipeline.
 */
export interface SignSale {
  ageYears: number;
  /** The year they went up, which is also the year the trails opened. */
  installedYear: number;
}

export const TRAIL_SIGNS: SignSale = {
  ageYears: 27,
  installedYear: 1999,
};
