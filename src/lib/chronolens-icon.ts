const MONTH_ACCENTS = [
  '#93C5FD', // January — winter blue
  '#C4B5FD', // February — violet
  '#86EFAC', // March — spring green
  '#5EEAD4', // April — teal
  '#A3E635', // May — fresh lime
  '#FDE047', // June — summer gold
  '#FDBA74', // July — warm amber
  '#FCA5A5', // August — coral
  '#FB7185', // September — rose
  '#F97316', // October — autumn orange
  '#D6D3D1', // November — stone
  '#BFDBFE', // December — frost blue
] as const;

const MONTH_MARKERS = [
  [26, 3], [37.5, 6.1], [45.9, 14.5], [49, 26],
  [45.9, 37.5], [37.5, 45.9], [26, 49], [14.5, 45.9],
  [6.1, 37.5], [3, 26], [6.1, 14.5], [14.5, 6.1],
] as const;

export function getChronoLensAccent(month: number): string {
  return MONTH_ACCENTS[((month % 12) + 12) % 12];
}

export function getChronoLensSvg(month: number): string {
  const activeMonth = ((month % 12) + 12) % 12;
  const accent = getChronoLensAccent(activeMonth);
  const markers = MONTH_MARKERS.map(([cx, cy], index) => {
    const active = index === activeMonth;
    return `<circle cx="${cx}" cy="${cy}" r="${active ? 2.15 : 1.05}" fill="${active ? accent : '#C7D2FE'}" opacity="${active ? 1 : 0.42}"/>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none" role="img" aria-labelledby="title">
  <title id="title">ChronoLens</title>
  <defs>
    <linearGradient id="background" x1="6" y1="4" x2="58" y2="62" gradientUnits="userSpaceOnUse">
      <stop stop-color="#312E81"/>
      <stop offset="0.55" stop-color="#4338CA"/>
      <stop offset="1" stop-color="#1D4ED8"/>
    </linearGradient>
    <radialGradient id="lens" cx="0" cy="0" r="1" gradientTransform="matrix(28 30 -29 27 16 10)" gradientUnits="userSpaceOnUse">
      <stop stop-color="#fff" stop-opacity=".18"/>
      <stop offset="1" stop-color="#fff" stop-opacity=".025"/>
    </radialGradient>
  </defs>
  <rect width="64" height="64" rx="18" fill="url(#background)"/>
  <path d="M45 45 54 54" stroke="#0F172A" stroke-opacity=".24" stroke-width="8" stroke-linecap="round"/>
  <path d="M44.5 44.5 53.5 53.5" stroke="#F8FAFC" stroke-width="5.5" stroke-linecap="round"/>
  <circle cx="26" cy="26" r="17" fill="url(#lens)" stroke="#F8FAFC" stroke-width="3.5"/>
  <path d="M26 14.5v2.2M37.5 26h-2.2M26 37.5v-2.2M14.5 26h2.2" stroke="#E0E7FF" stroke-opacity=".72" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M26 19.3v7.1l5.6 3.5" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="26" cy="26" r="2.25" fill="${accent}"/>
  ${markers}
</svg>`;
}

export function secondsUntilNextMonth(now = new Date()): number {
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return Math.max(1, Math.ceil((nextMonth.getTime() - now.getTime()) / 1000));
}
