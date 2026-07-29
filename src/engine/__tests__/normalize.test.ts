import { normalizeWord, normalizeLetter } from '../normalize';

describe('normalizeWord', () => {
  it('unifies alef variants to plain alef', () => {
    expect(normalizeWord('أحمد')).toBe('احمد');
    expect(normalizeWord('إسلام')).toBe('اسلام');
    expect(normalizeWord('آمن')).toBe('امن');
    expect(normalizeWord('ٱلله')).toBe('الله');
  });

  it('maps alef maqsura to yaa', () => {
    expect(normalizeWord('فتى')).toBe('فتي');
    expect(normalizeWord('هدى')).toBe('هدي');
  });

  it('maps taa marbuta to haa', () => {
    expect(normalizeWord('كتابة')).toBe('كتابه');
    expect(normalizeWord('مدرسة')).toBe('مدرسه');
  });

  it('maps hamza carriers (yaa/waw) to bare letters', () => {
    expect(normalizeWord('سؤال')).toBe('سوال');
    expect(normalizeWord('رئيس')).toBe('رييس');
  });

  it('strips diacritics', () => {
    expect(normalizeWord('كِتَابَةٌ')).toBe('كتابه');
    expect(normalizeWord('مُحَمَّد')).toBe('محمد');
    expect(normalizeWord('قَلْب')).toBe('قلب');
  });

  it('strips tatweel', () => {
    expect(normalizeWord('كتــاب')).toBe('كتاب');
  });

  it('strips superscript alef (U+0670)', () => {
    expect(normalizeWord('هٰذا')).toBe('هذا');
  });

  it('trims whitespace and drops non-Arabic characters', () => {
    expect(normalizeWord('  كتاب ')).toBe('كتاب');
    expect(normalizeWord('كتاب123')).toBe('كتاب');
    expect(normalizeWord('bookكتاب')).toBe('كتاب');
    expect(normalizeWord('قَلْب كَبِير')).toBe('قلبكبير');
  });
});

describe('normalizeLetter', () => {
  it('normalizes a single character', () => {
    expect(normalizeLetter('أ')).toBe('ا');
    expect(normalizeLetter('ى')).toBe('ي');
    expect(normalizeLetter('ة')).toBe('ه');
    expect(normalizeLetter('ئ')).toBe('ي');
    expect(normalizeLetter('ؤ')).toBe('و');
  });

  it('returns empty string for non-Arabic input', () => {
    expect(normalizeLetter('a')).toBe('');
    expect(normalizeLetter('5')).toBe('');
  });
});
