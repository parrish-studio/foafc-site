/**
 * Where to borrow skis and snowshoes.
 *
 * John Chase asked for this on 2026-11-16 ("a tab for Ski and Snowshoe Rental
 * ... including a link to the Monson Free Library with hours and directions")
 * and sent the library's hours and contact details on 2026-12-06.
 *
 * ## Two corrections to the original request
 *
 *   - It is the **Monson Public Library**, not the Monson Free Library.
 *   - Nothing is rented. The library runs an **Outdoor Gear Library** and
 *     lends the equipment free to patrons. Calling it a rental on our site
 *     would send people expecting to pay, and would misdescribe someone
 *     else's service.
 *
 * ## What is deliberately not claimed
 *
 * No sizes, no stock, no borrowing period, no deposit. None of that was
 * supplied, and the gear belongs to the library rather than to us — if we
 * state terms and they change, visitors are misled by our page about another
 * organisation's lending. Hours, address and contact details are facts the
 * library publishes itself; everything else is a phone call.
 *
 * Sources: hours and contact from photographs John sent on 2026-12-06; the
 * gear library confirmed on the library's own site, linked below.
 */

export interface GearLender {
  name: string;
  /** What they lend, in their words where possible. */
  summary: string;
  website: string;
  /** The gear library's own page, if it has one. */
  gearPage?: string;
  phone: string;
  email: string;
  address: readonly string[];
  /** What Google Maps is asked to find, for directions. */
  mapQuery: string;
  /** Opening hours, with the season they apply to. */
  hoursLabel: string;
  hours: readonly { day: string; time: string }[];
}

export const GEAR_LENDER: GearLender = {
  name: 'Monson Public Library',
  summary:
    'The library runs an outdoor gear library: cross-country skis, snowshoes and hiking poles, free for library patrons to borrow.',
  website: 'https://sites.google.com/site/monsontownlibrary',
  gearPage: 'https://sites.google.com/site/monsontownlibrary/local-resources',
  phone: '(207) 997-3476',
  email: 'monsonmelibrary@gmail.com',
  address: ['35 Greenville Road, Suite 10', 'Monson, ME 04464'],
  mapQuery: '35 Greenville Road, Monson, ME 04464',
  /*
   * The library's own sign says "Winter Hours (September – May)", so the
   * season is stated rather than implied. There are summer hours too; nobody
   * has sent them, and publishing winter hours unlabelled would be wrong from
   * June onwards.
   */
  hoursLabel: 'Winter hours, September to May',
  hours: [
    { day: 'Tuesday', time: '12:30 – 4:30' },
    { day: 'Thursday', time: '2:30 – 6:30' },
    { day: 'Saturday', time: '10:00 – 2:00' },
  ],
};
