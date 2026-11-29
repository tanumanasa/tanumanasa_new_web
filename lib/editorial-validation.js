export const EDITORIAL_TITLE_WORD_LIMIT = 4;

export function countEditorialTitleWords(title) {
  return String(title).trim().split(/\s+/).filter(Boolean).length;
}
