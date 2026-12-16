import type { ImageMetadata } from 'astro';
import jeneveParrishPhoto from '../assets/board/jeneve-parrish.jpg';
import johnChasePhoto from '../assets/board/john-chase.webp';
import susanChasePhoto from '../assets/board/susan-chase.jpg';

/**
 * Board of directors.
 *
 * The three officers carry their titles — John Chase, Susan Chase and Megan
 * Anderson — and everyone else is listed as "Member" (Jeneve Parrish,
 * 2026-12-03), where they were previously "Director". That is a presentation
 * choice, not a governance record: the organisation's filings may still name
 * Directors, and this list is not the place to go looking for them.
 *
 * Names and board roles only, plus whatever each member has chosen to add. The
 * source document (a governance record in the org's Drive) also lists each
 * member's occupation and HOME ADDRESS. The addresses are deliberately not
 * reproduced here — this repository is public and the site is public. Do not
 * add them.
 *
 * Occupations were left out too; they are personal details the board has not
 * agreed to publish. A member who wants their work mentioned can say so in
 * their own bio, as two have.
 */

export interface BoardMember {
  name: string;
  role: string;
  /**
   * A sentence or two, in the member's own words where they have supplied
   * them. Everyone else carries PLACEHOLDER_BIO until they do.
   */
  bio: string;
  /**
   * Optional portrait. Members who have not supplied one fall back to the
   * logo mark; see `people__portrait` in global.css, which styles the two
   * cases differently — a photo fills the circle, the mark sits inside it.
   */
  photo?: ImageMetadata;
  /**
   * Where the face sits in the photo, as a CSS `object-position` value, for
   * the circular crop on the About page. Omit it for a square or
   * already-centred photo. Every portrait frames differently, so this belongs
   * with the person rather than in a stylesheet.
   */
  photoPosition?: string;
}

/**
 * Deliberately terse. It renders eight times, so anything longer stops being a
 * quiet placeholder and becomes the loudest thing on the page.
 */
export const PLACEHOLDER_BIO = 'Bio coming soon.';

export const BOARD: readonly BoardMember[] = [
  {
    name: 'John Chase',
    role: 'Chief Executive Officer',
    bio: 'A Fierce Chase cross-country ski trails (1999–present). Northern Light Mayo Hospital Med/Surg RN (2006–present). US National Biathlon Team (1984). I am passionate about sharing a high-quality cross-country skiing experience with the public.',
    photo: johnChasePhoto,
  },
  {
    name: 'Susan Chase',
    role: 'Treasurer',
    // Her own words, from her email of 2026-09-27. The leading "Susan Fierce
    // Chase:" is dropped because the card already carries her name.
    bio: 'A Fierce Chase Cross Country Ski Trails (1999–present), Ohio State University alum, Maine Air National Guard veteran, retired special education teacher, textile artist and small business owner. I find my \'fierce\' in the peacefulness of the woods.',
    photo: susanChasePhoto,
  },
  { name: 'Megan Anderson', role: 'Secretary', bio: PLACEHOLDER_BIO },
  { name: 'Justin Easter', role: 'Member', bio: PLACEHOLDER_BIO },
  { name: 'Wayne Hardy', role: 'Member', bio: PLACEHOLDER_BIO },
  { name: 'Joseph Hennessey', role: 'Member', bio: PLACEHOLDER_BIO },
  { name: 'Elisa Schine', role: 'Member', bio: PLACEHOLDER_BIO },
  { name: 'Pam Hall', role: 'Member', bio: PLACEHOLDER_BIO },
  {
    name: 'Jeneve Parrish',
    role: 'Member',
    bio: 'A Maine-based engineer, maker and mom whose work centers on craft, community and a deep sense of place. She co-founded Rest Day Sauna, a hand-built, wood-fired sauna serving Monson and the Appalachian Trail community, built around rest, ritual and connection. A lifelong maker, cook and hacker, she brings a hands-on, design-driven approach to everything. She is a staff engineer at a San Francisco tech company.',
    photo: jeneveParrishPhoto,
    // Tall frame with a lot of hat; the face sits below centre.
    photoPosition: 'center 70%',
  },
  { name: 'James Pullen', role: 'Member', bio: PLACEHOLDER_BIO },
];

/**
 * Trail history.
 *
 * John Chase's own account, supplied by email on 2026-11-16 and transcribed in
 * `docs/source/john-chase-website-requests-2026-11.md`. It replaces a timeline
 * that was invented to give the page a shape.
 *
 * Two editorial decisions worth knowing about:
 *
 *   - The 501(c)(3) determination (March 20, 2024) is NOT in John's list but
 *     is real and documented, so it has been added in date order.
 *   - 2018 names Eileen McKinnon as the donor of the first grooming kit.
 *     Confirmed for publication by John Chase on 2026-12-06: she was his late
 *     mother, and he is content for her to be named. Leave the entry as it is
 *     unless the family asks otherwise.
 *
 * The 2004 figure (8.32 miles) independently matches
 * `packages/module-trails/data/trails.json`, which is a useful cross-check on
 * the rest.
 */
export const TRAIL_HISTORY = [
  {
    year: '1999',
    entry:
      'A Fierce Chase Cross Country Ski Trails opens to the public with 4 miles of groomed trails.',
  },
  {
    year: '2001',
    entry:
      'Meandering Moose Loop and T-Rex Trail are added, bringing the system to 5.36 miles.',
  },
  {
    year: '2002',
    entry: 'A warming hut opens, with equipment rentals and sales, lessons and food service.',
  },
  {
    year: '2003',
    entry:
      'The Cross Country Ski Area Association of North America gives the trails its Ecoactive Award for environmental trail design, operation and programming.',
  },
  {
    year: '2004',
    entry:
      "Craig's Trail, Craig's Orchard Loop and Snake Trail are added, bringing the system to 8.32 miles.",
  },
  {
    year: '2008',
    entry: 'The warming hut, rentals, sales, lessons and food service are suspended.',
  },
  { year: '2009–2016', entry: 'The trails stay open to the public, ungroomed.' },
  {
    year: '2017',
    entry:
      'A community of friends imagines a nonprofit model for keeping the trails going, under the name Friends of A Fierce Chase Cross Country Ski Trails. Volunteers clear brush and blowdowns.',
  },
  {
    year: '2018',
    entry:
      'Eileen McKinnon donates a Yamaha VK snowmobile and a Snow Groomer Trail Master drag and track setter. All 8.32 miles reopen to the public by donation.',
  },
  { year: '2020', entry: 'A Yamaha Viking Professional 2 snowmobile is bought for grooming.' },
  { year: '2023', entry: 'A 6.5-foot roller joins the grooming equipment.' },
  {
    year: '2024',
    entry: 'The organization becomes a 501(c)(3) public charity, effective March 20.',
  },
  {
    year: '2025',
    entry:
      'A Yellowstone Track System groomer is bought from the Appalachian Mountain Club. A Recreation Trail Program grant funds 6 bridges, 27 culverts, 3 miles of ditching and 600 lbs of grass seed.',
  },
  {
    year: '2026',
    entry:
      'The Northern Forest Center and Maine Community Foundation fund 24 four-by-three-foot trail maps, one for every junction.',
  },
] as const;

/**
 * Projects & Impact — the seven categories John Chase named on 2026-11-16,
 * replacing four that were guessed from the photo archive.
 *
 * He also asked that each one carry clickable photos. That is the January
 * pass: the Drive already holds a folder per category, which is not a
 * coincidence. See `docs/plans/december-launch.md`.
 */
export const PROJECTS = [
  'Trail grooming',
  'Signage and wayfinding',
  'Bridges, culverts and ditching',
  'Habitat improvement, sediment catchment basins and vernal pools',
  'Volunteer trail maintenance',
  'Grooming equipment',
  'Summer trail maintenance',
] as const;
