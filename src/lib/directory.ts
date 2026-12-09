/** The A to Z grouping of the Learning Directory (browser-safe, no dependencies). */

export const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

/** The letter a topic is filed under: its first character without accents, or "#" for digits and symbols. */
export function letterOf(title: string): string {
  const first = title
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .charAt(0)
    .toUpperCase();
  return first >= 'A' && first <= 'Z' ? first : '#';
}

/** DOM id of a topic card; also the page anchor, so links and search results can open it. */
export function entryId(track: string, slug: string): string {
  return `${track}--${slug}`;
}
