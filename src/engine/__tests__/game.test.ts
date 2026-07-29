import {
  MAX_ROWS,
  WORD_LENGTH,
  addLetter,
  createGame,
  removeLetter,
  submitGuess,
} from '../game';

const SECRET = 'كتابه';
const allowAll = () => true;

function typeWord(state: ReturnType<typeof createGame>, word: string) {
  return Array.from(word).reduce((s, ch) => addLetter(s, ch), state);
}

describe('createGame', () => {
  it('starts empty and playing', () => {
    const g = createGame(SECRET, 'daily');
    expect(g).toEqual({
      secret: SECRET,
      mode: 'daily',
      rows: [],
      current: '',
      status: 'playing',
    });
  });
});

describe('addLetter / removeLetter', () => {
  it('appends up to WORD_LENGTH letters', () => {
    let g = createGame(SECRET, 'practice');
    g = typeWord(g, 'قراءه');
    expect(g.current).toBe('قراءه');
    g = addLetter(g, 'ز'); // 6th letter ignored
    expect(g.current).toBe('قراءه');
  });

  it('removes the last letter, no-op when empty', () => {
    let g = createGame(SECRET, 'practice');
    g = removeLetter(g);
    expect(g.current).toBe('');
    g = typeWord(g, 'قلم');
    g = removeLetter(g);
    expect(g.current).toBe('قل');
  });
});

describe('submitGuess', () => {
  it('rejects short guesses', () => {
    let g = createGame(SECRET, 'daily');
    g = typeWord(g, 'قلم');
    const after = submitGuess(g, allowAll);
    expect(after.rows).toHaveLength(0);
    expect(after.current).toBe('قلم');
  });

  it('rejects words not in the allowed list', () => {
    let g = createGame(SECRET, 'daily');
    g = typeWord(g, 'قراءه');
    const after = submitGuess(g, () => false);
    expect(after.rows).toHaveLength(0);
    expect(after.current).toBe('قراءه');
  });

  it('scores and clears input on a valid guess', () => {
    let g = createGame(SECRET, 'daily');
    g = typeWord(g, 'قراءه');
    const after = submitGuess(g, allowAll);
    expect(after.rows).toHaveLength(1);
    expect(after.rows[0].guess).toBe('قراءه');
    expect(after.current).toBe('');
    expect(after.status).toBe('playing');
  });

  it('wins when all 5 letters are green', () => {
    let g = createGame(SECRET, 'daily');
    g = typeWord(g, SECRET);
    const after = submitGuess(g, allowAll);
    expect(after.status).toBe('won');
  });

  it('loses after MAX_ROWS wrong guesses', () => {
    let g = createGame(SECRET, 'daily');
    for (let i = 0; i < MAX_ROWS; i++) {
      g = submitGuess(typeWord(g, 'ضصثقف'), allowAll);
    }
    expect(g.rows).toHaveLength(MAX_ROWS);
    expect(g.status).toBe('lost');
  });

  it('still plays on the last row if not yet lost', () => {
    let g = createGame(SECRET, 'daily');
    for (let i = 0; i < MAX_ROWS - 1; i++) {
      g = submitGuess(typeWord(g, 'ضصثقف'), allowAll);
    }
    expect(g.status).toBe('playing');
  });

  it('is frozen after the game ends', () => {
    let g = createGame(SECRET, 'daily');
    g = submitGuess(typeWord(g, SECRET), allowAll);
    expect(addLetter(g, 'ق').current).toBe('');
    expect(removeLetter(g)).toBe(g);
    expect(submitGuess(g, allowAll)).toBe(g);
  });
});
