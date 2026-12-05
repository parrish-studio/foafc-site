import { formatKm, formatMiles, type Trail } from '../core';
import { DifficultyBadge } from './DifficultyBadge';

export interface TrailGridProps {
  trails: readonly Trail[];
  /** Labels the list for assistive software. */
  caption?: string;
  /**
   * Where a trail's own page lives, if it has one.
   *
   * A function rather than a base path, because the module must not know how
   * the host builds URLs — one site may use `/trails/<id>/`, another
   * `/t/<id>`, another no detail pages at all. Return undefined for a trail
   * with no page and the card stays plain text.
   */
  hrefFor?: (trail: Trail) => string | undefined;
}

/**
 * Trails as cards.
 *
 * Cards rather than a table because a table of twelve trails needs horizontal
 * scrolling on a phone, which is where most people check a trail before
 * setting out. Each card carries its own distance and rating, so nothing
 * depends on reading across a row.
 *
 * Renders without a client directive: static HTML, no JavaScript.
 */
export function TrailGrid({ trails, caption = 'Trails', hrefFor }: TrailGridProps) {
  return (
    <ul className="ps-trail-grid" aria-label={caption}>
      {trails.map((trail) => (
        <li className="ps-trail-card" key={trail.id}>
          <DifficultyBadge difficulty={trail.difficulty} showLabel={false} />
          <h3 className="ps-trail-card__name">
            {/*
              The link covers the whole card via ::after in the stylesheet, so
              the name stays the one accessible name rather than every card
              carrying a second "read more" that screen readers have to wade
              through.
            */}
            {hrefFor?.(trail) ? (
              <a className="ps-trail-card__link" href={hrefFor(trail)}>
                {trail.name}
              </a>
            ) : (
              trail.name
            )}
            {trail.oneWay ? <span className="ps-trail-tag">One way</span> : null}
          </h3>
          {trail.description ? (
            <p className="ps-trail-card__description">{trail.description}</p>
          ) : null}
          <p className="ps-trail-card__facts">
            <span className="ps-trail-pill">
              {formatMiles(trail.miles)} / {formatKm(trail.km)}
            </span>
            <DifficultyBadge difficulty={trail.difficulty} showMarker={false} />
            {trail.skateSkiing ? null : <span className="ps-trail-pill">Classic only</span>}
          </p>
        </li>
      ))}
    </ul>
  );
}
