export interface Score {
  green: number;
  yellow: number;
  red: number;
}

/**
 * Score a guess against the secret (both already-normalized, same length).
 * Two-pass (Wordle algorithm): exact-position matches first (green), then
 * yellows drawn from the remaining unmatched secret letters as a multiset.
 */
export function scoreGuess(guess: string, secret: string): Score {
  const len = secret.length;
  const guessChars = Array.from(guess);
  const secretChars = Array.from(secret);

  let green = 0;
  const remaining: string[] = [];
  const yellowCandidate: string[] = [];

  for (let i = 0; i < len; i++) {
    if (guessChars[i] === secretChars[i]) {
      green++;
    } else {
      remaining.push(secretChars[i]);
      yellowCandidate.push(guessChars[i]);
    }
  }

  const pool = new Map<string, number>();
  for (const ch of remaining) {
    pool.set(ch, (pool.get(ch) ?? 0) + 1);
  }

  let yellow = 0;
  for (const ch of yellowCandidate) {
    const count = pool.get(ch) ?? 0;
    if (count > 0) {
      yellow++;
      pool.set(ch, count - 1);
    }
  }

  return { green, yellow, red: len - green - yellow };
}
