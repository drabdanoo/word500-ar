const MS_PER_DAY = 86400000;

/** Deterministic daily index: days since epoch modulo list length. */
export function dailyIndex(date: Date, listLength: number): number {
  return Math.floor(date.getTime() / MS_PER_DAY) % listLength;
}

/** Pick the daily answer word. Defaults to the current date. */
export function getDailyWord(answers: string[], date: Date = new Date()): string {
  if (answers.length === 0) {
    throw new Error('answers list is empty');
  }
  return answers[dailyIndex(date, answers.length)];
}
