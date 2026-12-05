import type { ImageMetadata } from 'astro';

/**
 * Photographs for each trail's own page.
 *
 * All of them are John Chase's, taken on the trails and filed per trail in the
 * organisation's Drive during November 2026. The originals stay there; what is
 * committed here are web-sized copies, longest edge 1600px.
 *
 * ## The catalogue is this file, not the folder
 *
 * A photograph appears on the site because it has an entry below, not because
 * it is sitting in `assets/trails/`. That is deliberate: the entry is where the
 * alt text lives, so there is no way to add a picture and forget to describe
 * it. Accessibility is a baseline here (CLAUDE.md), and the commonest way
 * images lose their alt text is a loop over a directory.
 *
 * Order within a trail is the order below.
 *
 * ## Choosing photographs
 *
 * Two rules were applied when picking from the ~400 in the Drive:
 *
 *   1. **People are welcome in frame.** An earlier pass excluded recognisable
 *      faces on consent grounds; the board confirmed on 2026-12-05 that it is
 *      content for visitors to appear, so the skiers, snowshoers and groups
 *      are in. They carry the community half of the story that an empty trail
 *      cannot, and empty trails were making the system look deserted.
 *   2. **Both seasons where they exist**, because the trails are a four-season
 *      system and a page of nothing but snow sells half of it.
 */

/*
 * Resolved eagerly so Astro processes and hashes each file at build time.
 * The key is the path as written in the glob, which is why ALT is keyed on
 * `<trail>/<file>` — the two have to line up.
 */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/trails/*/*.jpg', {
  eager: true,
});

export type Season = 'winter' | 'spring' | 'summer' | 'autumn';

export interface TrailPhoto {
  src: ImageMetadata;
  alt: string;
  season: Season;
}

/** Human labels for the season filter. */
export const SEASON_LABEL: Record<Season, string> = {
  winter: 'Winter',
  spring: 'Spring',
  summer: 'Summer',
  autumn: 'Autumn',
};

/**
 * `<trail-id>/<file-stem>` to alt text.
 *
 * Alt text describes what is in the frame for someone who cannot see it, and
 * does not begin "photo of" — a screen reader already says it is an image.
 */
const ALT: Record<string, string> = {
  'accipiter-alley-loop/winter-01': 'A groomed trail curving between spruce weighed down with snow',
  'accipiter-alley-loop/winter-02':
    'Two skiers far down a groomed trail, long tree shadows across the snow',
  'accipiter-alley-loop/winter-03':
    'Three snowshoers walking the trail in the low light of a winter afternoon',
  'accipiter-alley-loop/autumn-01': 'A grassy trail corridor running between hardwoods turning gold',

  'arthurs-loop/autumn-01': 'A wooden trail sign where the path meets a carpet of fallen leaves',
  'arthurs-loop/autumn-02': 'An open grassy trail running between young conifers',
  'arthurs-loop/autumn-03': 'Birches in autumn colour above a leaf-covered trail',

  'bobcat-blaze-trail/winter-01': 'A groomed trail curving away between snow banks',
  'bobcat-blaze-trail/autumn-01': 'A mown trail corridor under hardwoods in full autumn colour',
  'bobcat-blaze-trail/autumn-02': 'A volunteer standing beside the Bobcat Blaze junction map sign',

  'coyote-connector/winter-01': 'A skier on the groomed trail, bare trees against the snow',
  'coyote-connector/winter-02': 'The handlebars of a fat bike on a snow-covered trail at dusk',
  'coyote-connector/winter-03': 'A skate skier moving away down a freshly groomed trail',
  'coyote-connector/autumn-01':
    'Junction signs pointing to Meandering Moose Loop and Coyote Connector',

  'craigs-orchard-loop/winter-01': 'Long tree shadows falling across a groomed winter trail',
  'craigs-orchard-loop/winter-02': 'A skier climbing away from the camera between the classic tracks',
  'craigs-orchard-loop/autumn-01': 'A trail running between hardwoods in green and gold',
  'craigs-orchard-loop/autumn-02': 'The Orchard Loop junction sign beside a trail map board',

  'craigs-trail-loop/winter-01': 'Sunlight and birch shadows across a groomed winter trail',
  'craigs-trail-loop/winter-02': 'A skier far down a groomed trail between snow-covered trees',
  'craigs-trail-loop/winter-03': "A skier standing beside the hand-painted Craig's Loop sign",
  'craigs-trail-loop/autumn-01': "A hand-painted Craig's Trail sign at a junction",

  'fierce-fisher-loop/winter-01': 'A groomed trail running through spruce heavy with snow',
  'fierce-fisher-loop/winter-02': 'Two walkers far along a snow-covered trail',
  'fierce-fisher-loop/winter-03': 'A group of six snowshoers pausing together on the groomed trail',
  'fierce-fisher-loop/winter-04':
    'A skier and a golden retriever on the trail, the sun low behind the trees',
  'fierce-fisher-loop/autumn-01': 'Tamaracks in bright gold along the trail under a clear sky',

  'meandering-moose-loop/winter-01':
    'Snow-laden conifers leaning over a freshly groomed trail',
  'meandering-moose-loop/winter-02': 'A skier in a bright jersey striding down the groomed trail',
  'meandering-moose-loop/autumn-01': 'Golden willows crowding the trail in late autumn',
  'meandering-moose-loop/autumn-02': 'Low sunset light down a trail corridor in late autumn',

  'raven-tag-trail/winter-01': 'A groomed trail under snowy conifers and a clear sky',
  'raven-tag-trail/winter-02': 'A dog on the groomed trail, long shadows across the snow',
  'raven-tag-trail/autumn-01': 'Birches in autumn gold above the trail',

  'snake-trail/autumn-01': 'The hand-painted Snake Trail sign above a leaf-covered path',
  'snake-trail/autumn-02': 'The Snake Trail sign standing among dark conifers',

  't-rex-loop/winter-01': 'A groomed trail winding through snow-covered spruce',
  't-rex-loop/winter-02': 'A dog running down the groomed trail',
  't-rex-loop/summer-01': 'A new timber boardwalk carrying the trail over wet ground',

  'wolf-chase-loop/winter-01': 'A groomed trail through snow-covered conifers',
  'wolf-chase-loop/winter-02': 'A golden retriever running down the groomed trail',
  'wolf-chase-loop/winter-03': 'A dog walking in the classic tracks of a groomed trail',
};

function seasonOf(stem: string): Season {
  const prefix = stem.split('-')[0];
  if (prefix === 'winter' || prefix === 'spring' || prefix === 'summer' || prefix === 'autumn') {
    return prefix;
  }
  throw new Error(
    `trail-photos: "${stem}" does not start with a season. Name files <season>-<nn>.jpg.`,
  );
}

const byTrail = new Map<string, TrailPhoto[]>();
for (const [key, alt] of Object.entries(ALT)) {
  const [trailId, stem] = key.split('/');
  const path = `../assets/trails/${trailId}/${stem}.jpg`;
  const mod = files[path];
  if (!mod) {
    throw new Error(`trail-photos: ${key} is described but ${path} is missing.`);
  }
  const list = byTrail.get(trailId) ?? [];
  list.push({ src: mod.default, alt, season: seasonOf(stem) });
  byTrail.set(trailId, list);
}

/** Photographs for a trail, in catalogue order. Empty if it has none yet. */
export function photosForTrail(trailId: string): readonly TrailPhoto[] {
  return byTrail.get(trailId) ?? [];
}

/** The seasons a trail actually has pictures for, in calendar-ish order. */
export function seasonsForTrail(trailId: string): readonly Season[] {
  const order: Season[] = ['winter', 'spring', 'summer', 'autumn'];
  const present = new Set(photosForTrail(trailId).map((p) => p.season));
  return order.filter((s) => present.has(s));
}
