import { Score, scoreGuess } from './score';

export const MAX_ROWS = 8;
export const WORD_LENGTH = 5;

export type GameMode = 'daily' | 'practice';
export type GameStatus = 'playing' | 'won' | 'lost';

export interface RowResult {
  guess: string;
  score: Score;
}

export interface GameState {
  secret: string;
  mode: GameMode;
  rows: RowResult[];
  /** In-progress input, 0–5 letters. */
  current: string;
  status: GameStatus;
}

export function createGame(secret: string, mode: GameMode): GameState {
  return { secret, mode, rows: [], current: '', status: 'playing' };
}

export function addLetter(state: GameState, letter: string): GameState {
  if (state.status !== 'playing' || state.current.length >= WORD_LENGTH) {
    return state;
  }
  return { ...state, current: state.current + letter };
}

export function removeLetter(state: GameState): GameState {
  if (state.status !== 'playing' || state.current.length === 0) {
    return state;
  }
  return { ...state, current: state.current.slice(0, -1) };
}

export function submitGuess(
  state: GameState,
  isAllowed: (w: string) => boolean,
): GameState {
  if (state.status !== 'playing') {
    return state;
  }
  if (state.current.length !== WORD_LENGTH || !isAllowed(state.current)) {
    return state;
  }
  const score = scoreGuess(state.current, state.secret);
  const rows = [...state.rows, { guess: state.current, score }];
  let status: GameStatus = 'playing';
  if (score.green === WORD_LENGTH) {
    status = 'won';
  } else if (rows.length >= MAX_ROWS) {
    status = 'lost';
  }
  return { ...state, rows, current: '', status };
}
