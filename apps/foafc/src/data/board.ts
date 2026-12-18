import type { ImageMetadata } from 'astro';
import jeneveParrishPhoto from '../assets/board/jeneve-parrish.jpg';
import johnChasePhoto from '../assets/board/john-chase.webp';
import susanChasePhoto from '../assets/board/susan-chase.jpg';
import bridgesPhoto from '../assets/projects/bridges-culverts-ditching.jpg';
import equipmentPhoto from '../assets/projects/grooming-equipment.jpg';
import habitatPhoto from '../assets/projects/habitat-improvement.jpg';
import signagePhoto from '../assets/projects/signage-wayfinding.jpg';
import groomingPhoto from '../assets/projects/trail-grooming.jpg';
import volunteerPhoto from '../assets/projects/volunteer-summer-maintenance.jpg';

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
    // "Susan Fierce Chase" is what she asked to be called here, by email on
    // 2026-12-18. The governance document and her own bio say "Susan Chase";
    // this is her own preference for the website, not a mistake to correct.
    name: 'Susan Fierce Chase',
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
      'The Northern Forest Center and Maine Community Foundation fund 24 four-by-three-foot trail maps, one for every junction. The Maine Community Foundation also funds a CanAm Outlander ATV with tracks, a DR 44-inch flail mower and a ski dolly. The Maine Trails Bond funds the replacement of the Bat Hollow and Eagle Pass bridges.',
  },
] as const;

/**
 * Projects & Impact.
 *
 * John Chase named seven categories on 2026-11-16, then wrote the copy for
 * them on 2026-12-17 ("a few final updates to include before the site goes
 * live"). The words below are his, lightly repunctuated and nothing else:
 * the figures — 31 culverts, six catchment basins, almost 300 volunteer
 * hours, the make and model of both tow vehicles — are facts only he holds,
 * and paraphrasing them would be inventing.
 *
 * ## Two changes to the list itself, both his
 *
 *   - "Volunteer trail maintenance" and "Summer trail maintenance" are now
 *     one section, "Volunteer summer trail maintenance", at his request.
 *     Seven categories became six.
 *   - "Grooming equipment" became "Grooming equipment and tow vehicles",
 *     because his copy covers the snowmobile and the ATV that pull the drags
 *     as well as the drags themselves.
 *
 * Headings are sentence case, as everywhere else on the site; John wrote them
 * in title case. That is this site's typography, not a disagreement about
 * wording.
 *
 * ## Photographs
 *
 * He asked that each section carry a photograph, chosen from the archive. A
 * section renders without one, so an unillustrated section is a gap and not a
 * break.
 */

export interface Project {
  title: string;
  /** John's own copy, one entry per paragraph. */
  description: readonly string[];
  /**
   * One photograph from the archive, if a fitting one exists. The image and
   * its alt text are one value rather than two optional fields, so there is no
   * way to illustrate a section and forget to describe the picture — the same
   * reasoning as the catalogue in `trail-photos.ts`.
   */
  photo?: { src: ImageMetadata; alt: string };
}

export const PROJECTS: readonly Project[] = [
  {
    title: 'Trail grooming',
    photo: { src: groomingPhoto, alt: 'Fresh corduroy and two sets of classic tracks running away down a sunlit trail between birches and spruce' },
    description: [
      'Winter trail grooming is part science and part artistry. Snow depth, amount of new snow, snow temperature, future weather forecast, and anticipated skier usage all weigh into the amount of grooming, the timing of the grooming, and the implements used to produce the highest quality skiing, snowshoeing, and fat biking surface.',
    ],
  },
  {
    title: 'Signage and wayfinding',
    photo: { src: signagePhoto, alt: 'A junction map board beside a hand-painted sign reading Meandering Moose Loop, with two More Difficult markers below it' },
    description: [
      "All 24 trail junctions have 4x3' trail maps along with trail signs with ability rankings, to provide individual distances and locations of the trails through our 8.3-mile trail system. These trail maps were added in 2026 as a result of funding by the Northern Forest Center and the Maine Community Foundation.",
    ],
  },
  {
    title: 'Bridges, culverts and ditching',
    photo: { src: bridgesPhoto, alt: 'A newly decked timber bridge carrying the trail over a streambed, tools still lying on the fresh boards' },
    description: [
      "Due to climate change — resulting in warmer winter temperatures, frequent snowstorms that end in rain, and summertime intensive rain events — we have had to make costly changes to manage stormwater runoff. The six small 12' and 16' bridges span ephemeral streambeds that carry stormwater intermittently during rain events and are otherwise dry. There are two larger bridges, 22' and 28' long, over Monson Stream that span this permanently flowing body of water. These two bridges are scheduled to be replaced in 2027, partially funded by the Maine Trails Bond.",
      'The culverts carry water runoff across the trails; we have 31 culverts that help keep our trails dry in the summer and drain water out of the snow to maintain existing snow cover. Three miles of ditching have been created to elevate the trail surface and direct stormwater runoff to the culverts and under the bridges.',
    ],
  },
  {
    title: 'Habitat improvement, sediment catchment basins and vernal pools',
    photo: { src: habitatPhoto, alt: 'A newly dug catchment basin holding water below a culvert, clouds and spruce reflected in it' },
    description: [
      'Six sediment catchment basins double as vernal pools in providing permanent amphibian habitats, which have been created to improve water quality and provide a year-round water source for wildlife.',
    ],
  },
  {
    title: 'Volunteer summer trail maintenance',
    photo: { src: volunteerPhoto, alt: 'Four volunteers dragging cut brush clear of a trail through spring woods' },
    description: [
      'Volunteers who help in mowing, rock removal, ditch clearing, blowdown tree removal, and widening trails from encroaching vegetation are critical in providing a safe, accessible, and quality outdoor experience for all who recreate throughout the year on our trail system. In preparation for the 2026–27 ski season, almost 300 hours of volunteer time was donated.',
    ],
  },
  {
    title: 'Grooming equipment and tow vehicles',
    photo: { src: equipmentPhoto, alt: 'A Yamaha Professional II snowmobile on a groomed trail at dusk, headlight on, with a track setter hitched behind it' },
    description: [
      'We currently have 2 tow vehicles. The first is a 2016 Yamaha Professional 2 four-stroke snowmobile. It has many modifications to allow it to be suitable for towing heavy grooming drags, such as the addition of Simmons Flex skis to improve turning, a front weight receptor to apply more weight on the skis to improve turning, a secondary radiator to prevent overheating while grooming at the ideal speed of between 6–9 mph, and two large LED rear-facing lights to visualize the grooming snow and tracks set. The second tow vehicle is a 2026 CanAm Outlander 850 XT with tracks, funded by the Maine Community Foundation. This machine will allow 4-season maintenance of our trails; in addition to pulling groomers and track setters, it will also be able to tow a DR flail mower for summer trail maintenance.',
      'We have a Snowmaster 48 manufactured by Snowgroomers for early season grooming and track setting. Secondly, we use a 60" Yellowstone Track Systems Ginzu with a track setter, which is employed when snow depths are greater than 8". This device provides state-of-the-art corduroy for skate skiing and snowshoeing. The two track setters provide perfect classic tracks which also allow skiers to ski next to each other. A 6.5\' snow roller is used when the snow depth is greater than 4". Our latest addition to our grooming equipment is a hitch dragon, which allows the YTS or the Snowmaster to produce a flat groomed surface without a washboard-like trail surface.',
    ],
  },
];
