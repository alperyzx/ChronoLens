import { getChronoLensSvg, secondsUntilNextMonth } from '@/lib/chronolens-icon';

export const size = { width: 64, height: 64 };
export const contentType = 'image/svg+xml';
export const dynamic = 'force-dynamic';

export default function Icon() {
  const now = new Date();

  return new Response(getChronoLensSvg(now.getMonth()), {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': `public, max-age=${secondsUntilNextMonth(now)}, s-maxage=${secondsUntilNextMonth(now)}`,
    },
  });
}
