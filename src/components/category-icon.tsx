import type { HistoricalEventCategory } from '@/lib/historical-event-categories';
import { getChronoLensAccent } from '@/lib/chronolens-icon';

const MONTH_MARKERS = [
  [24, 0], [36, 3.22], [44.78, 12], [48, 24],
  [44.78, 36], [36, 44.78], [24, 48], [12, 44.78],
  [3.22, 36], [0, 24], [3.22, 12], [12, 3.22],
] as const;

function CategoryArtwork({ category }: { category: HistoricalEventCategory }) {
  switch (category) {
    case 'Sociology':
      return (
        <g>
          <circle cx="24" cy="18" r="3" />
          <circle cx="15.5" cy="21" r="2.2" />
          <circle cx="32.5" cy="21" r="2.2" />
          <path d="M17.5 32c.5-4.4 2.8-7 6.5-7s6 2.6 6.5 7M9.5 31c.3-3.4 2.1-5.3 5-5.3 1.2 0 2.2.3 3 1M38.5 31c-.3-3.4-2.1-5.3-5-5.3-1.2 0-2.2.3-3 1" />
        </g>
      );
    case 'Technology':
      return (
        <g>
          <rect x="17" y="17" width="14" height="14" rx="3" />
          <path d="M21 14v3m6-3v3m-6 14v3m6-3v3m7-13h-3m3 6h-3m-14-6h-3m3 6h-3m8-3h4m-2-2v4" />
        </g>
      );
    case 'Philosophy':
      return (
        <g>
          <path d="M19.5 26.5a7 7 0 1 1 9 0c-1.1.8-1.5 1.7-1.5 3h-6c0-1.3-.4-2.2-1.5-3Z" />
          <path d="M21 33h6m-5 3h4M24 11v2m-10 8h2m16 0h2m-17-7 1.5 1.5m11 0L31 14" />
          <path d="M24 18v6" className="category-month-stroke" />
        </g>
      );
    case 'Science':
      return (
        <g>
          <path d="M21 14h6m-1 0v8l7.2 10.2A2 2 0 0 1 31.6 35H16.4a2 2 0 0 1-1.6-2.8L22 22v-8" />
          <path d="M18 29c2.2-1.1 4.1 1.1 6.2 0 2-1.1 3.8-.4 5.8.3" />
          <circle cx="24" cy="26" r="1" className="category-month-fill" />
        </g>
      );
    case 'Politics':
      return (
        <g>
          <path d="m13 20 11-6 11 6H13Zm2 3h18M16 23v10m5-10v10m6-10v10m5-10v10M13 35h22M11 38h26" />
          <circle cx="24" cy="17" r="1.5" className="category-month-fill" />
        </g>
      );
    case 'Art':
      return (
        <g>
          <path d="M24 13c-7.2 0-12 4.6-12 10.7C12 29.8 17 35 23.2 35H27a3 3 0 0 0 2.2-5c-.8-.9-.5-2.4.8-2.8 4-.9 6-3.2 6-6.1C36 16.5 30.5 13 24 13Z" />
          <circle cx="19" cy="21" r="1.5" className="category-month-fill" />
          <circle cx="25" cy="18.5" r="1.3" />
          <circle cx="30" cy="22" r="1.3" />
          <path d="m27 29 7-12 2 1-6 13-3 2v-4Z" />
        </g>
      );
    case 'Sports':
      return (
        <g>
          <circle cx="24" cy="24" r="11" />
          <path d="m24 18 4 3-1.5 5h-5L20 21l4-3Zm-4 3-5-1m5 6-3.5 4m10-4 4 4m-2.5-9 4-1m-8 13v-3" />
          <path d="m24 18 4 3-1.5 5h-5L20 21l4-3Z" className="category-month-fill" />
        </g>
      );
    case 'Literature':
      return (
        <g>
          <path d="M24 18c-3.3-2.3-7.3-2.3-11-1v17c3.7-1.3 7.7-1.3 11 1 3.3-2.3 7.3-2.3 11-1V17c-3.7-1.3-7.7-1.3-11 1Z" />
          <path d="M24 18v17m-7-12h3m-3 4h3m8-4h3m-3 4h3" />
          <path d="M31 16v7l-2-1.4L27 23v-7" className="category-month-stroke" />
        </g>
      );
  }
}

export function CategoryIcon({
  category,
  month,
  className,
}: {
  category: HistoricalEventCategory;
  month: number;
  className?: string;
}) {
  const accent = getChronoLensAccent(month);

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="-4 -4 56 56"
    >
      <g opacity="0.32">
        <circle cx="24" cy="24" r="23.5" strokeDasharray="0.5 4" strokeWidth="1" />
      </g>
      <g>
        {MONTH_MARKERS.map(([cx, cy], index) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r={index === month ? 1.55 : 0.7}
            fill={index === month ? accent : 'currentColor'}
            stroke="none"
            opacity={index === month ? 1 : 0.48}
          />
        ))}
      </g>
      <g transform="translate(24 24) scale(1.55) translate(-24 -24)">
        <CategoryArtwork category={category} />
      </g>
      <style>{`
        .category-month-stroke { stroke: ${accent}; stroke-width: 2.2; }
        .category-month-fill { fill: ${accent}; stroke: ${accent}; }
      `}</style>
    </svg>
  );
}
