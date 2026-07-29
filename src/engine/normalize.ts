// Strip Arabic diacritics (U+064B–U+0652, U+0670) and tatweel (U+0640)
const DIACRITICS = /[ً-ْٰـ]/g;

const CHAR_MAP: Record<string, string> = {
  'أ': 'ا', // U+0623 alef with hamza above
  'إ': 'ا', // U+0625 alef with hamza below
  'آ': 'ا', // U+0622 alef with madda
  'ٱ': 'ا', // U+0671 alef wasla
  'ى': 'ي', // U+0649 alef maqsura
  'ة': 'ه', // U+0629 taa marbuta
  'ئ': 'ي', // U+0626 yaa with hamza
  'ؤ': 'و', // U+0624 waw with hamza
};

// Keep only plain Arabic letters U+0621 (ء) through U+064A (ي)
const ARABIC_LETTER = /^[ء-ي]$/;

function normalizeInternal(w: string): string {
  const stripped = w.trim().replace(DIACRITICS, '');
  let result = '';
  for (const ch of stripped) {
    const mapped = CHAR_MAP[ch] ?? ch;
    if (ARABIC_LETTER.test(mapped)) {
      result += mapped;
    }
  }
  return result;
}

/** Trim, strip diacritics/tatweel, unify letter variants, drop non-Arabic chars. */
export function normalizeWord(w: string): string {
  return normalizeInternal(w);
}

/** Normalize a single character. */
export function normalizeLetter(ch: string): string {
  return normalizeInternal(ch);
}
