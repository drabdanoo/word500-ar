import answersJson from '../assets/words/answers.json';
import allowedJson from '../assets/words/allowed.json';

/** Curated 5-letter (post-normalization) answer pool. */
export const ANSWERS: string[] = answersJson;

const ALLOWED_SET = new Set<string>(allowedJson);

/** Is this normalized word a legal guess? */
export function isAllowed(word: string): boolean {
  return ALLOWED_SET.has(word);
}

/** Random practice answer. */
export function randomAnswer(): string {
  return ANSWERS[Math.floor(Math.random() * ANSWERS.length)];
}
