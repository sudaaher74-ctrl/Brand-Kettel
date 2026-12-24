/**
 * Keeps titles and descriptions inside what Google shows.
 *
 * Google cuts by width, not by letter count, so the width is estimated from
 * the characters (20px for titles, 14px for descriptions).
 */
const BRAND = 'Brand Kettle BuildSpaces';
const SHORT_BRAND = 'Brand Kettle';
export const TITLE_MAX_PX = 575;
export const DESCRIPTION_MAX_PX = 910;

export function textWidth(text: string, fontSize: 20 | 14): number {
  let px = 0;
  for (const ch of text) {
    if ('ijlI1.,!|:\'"` '.includes(ch)) px += 4.8;
    else if ('ftkr()[]{}'.includes(ch)) px += 6.2;
    else if ('mwMW@#%&'.includes(ch)) px += 13.5;
    else if (ch >= 'A' && ch <= 'Z') px += 11;
    else px += 9.2;
  }
  return (px * fontSize) / 20;
}

/**
 * The page's title with the brand after it, once, when there is room.
 * Google shows the site name above every result, so the words that describe
 * the page matter more than repeating the brand.
 */
export function fitTitle(title: string): string {
  const base = title.trim();
  if (base.includes(SHORT_BRAND)) return base;
  for (const brand of [BRAND, SHORT_BRAND]) {
    const full = `${base} | ${brand}`;
    if (textWidth(full, 20) <= TITLE_MAX_PX) return full;
  }
  return base;
}

/** Cuts text from the CMS at a sentence, or a word, that still fits. */
export function fitDescription(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  const fits = (s: string) => textWidth(s, 14) <= DESCRIPTION_MAX_PX;
  if (fits(clean)) return clean;

  const sentences = clean.match(/[^.!?]+[.!?]+(?=\s|$)/g) ?? [];
  let kept = '';
  for (const sentence of sentences) {
    const next = `${kept}${sentence}`.trim();
    if (!fits(next)) break;
    kept = `${next} `;
  }
  if (kept.trim().length >= 90) return kept.trim();

  let words = clean.split(' ');
  while (words.length > 1 && !fits(`${words.join(' ')}…`)) words = words.slice(0, -1);
  return `${words.join(' ').replace(/[\s,;:—–-]+$/, '')}…`;
}
