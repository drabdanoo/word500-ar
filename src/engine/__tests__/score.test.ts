import { scoreGuess } from '../score';

describe('scoreGuess', () => {
  it('all green on exact match', () => {
    expect(scoreGuess('كتابه', 'كتابه')).toEqual({ green: 5, yellow: 0, red: 0 });
  });

  it('all red when no letters in common', () => {
    expect(scoreGuess('ضصغظع', 'مدينه')).toEqual({ green: 0, yellow: 0, red: 5 });
  });

  it('mixed green/yellow/red', () => {
    // secret: ب ح ر ي ن | guess: ب ر ن م ع
    // pos0 green; ر,ن present elsewhere → yellow; م,ع absent → red
    expect(scoreGuess('برنمع', 'بحرين')).toEqual({ green: 1, yellow: 2, red: 2 });
  });

  it('duplicate in guess, single in secret counts once', () => {
    // guess has two ا (pos 0,3), secret has one ا (pos 2), no greens.
    // Only one of the two ا may become yellow.
    // secret: ع ش ا ر ه | guess: ا ب ر ا ع
    // yellows: ا(1st, pool exhausted after), ر, ع → 3; ب, ا(2nd) red
    expect(scoreGuess('ابراع', 'عشاره')).toEqual({ green: 0, yellow: 3, red: 2 });
  });

  it('green consumes the letter; duplicate beyond secret count is red', () => {
    // secret: ا م ج د ي | guess: ا ا ح م د
    // pos0 green (consumes the only ا); 2nd ا → red; م,د → yellow; ح red
    expect(scoreGuess('ااحمد', 'امجدي')).toEqual({ green: 1, yellow: 2, red: 2 });
  });

  it('green at the duplicated letter position, second copy red', () => {
    // secret: م ح م م م | guess: م ر ح ب ا
    // pos0 green; one ح yellow; ر,ب,ا red (the extra م in secret is irrelevant)
    expect(scoreGuess('مرحبا', 'محممم')).toEqual({ green: 1, yellow: 1, red: 3 });
  });

  it('is order independent (permutation of both words)', () => {
    // Same multiset, all displaced → 5 yellows, stable under reversing both.
    expect(scoreGuess('شجرهم', 'مشجره')).toEqual({ green: 0, yellow: 5, red: 0 });
    expect(scoreGuess('مهرجش', 'هرجشم')).toEqual({ green: 0, yellow: 5, red: 0 });
  });
});
