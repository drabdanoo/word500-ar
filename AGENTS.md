# كلمة٥٠٠ — Agent Notes

Arabic clone of the Word500 word game. Expo / React Native + TypeScript.

## Commands

- `npm start` — expo start (Expo Go)
- `npm test` — jest unit tests (`src/engine/__tests__/`)
- `npm run typecheck` — tsc --noEmit
- `npm run build:words` — regenerate `assets/words/*.json` from raw pools +
  vendor lists (requires `scripts/vendor/*.txt`, see README "قوائم الكلمات")

## Layout

- `App.tsx` — entry, owns GameState, keyboard/enter/delete handlers, toasts
- `src/engine/` — pure game logic, no UI imports allowed here:
  `normalize.ts` (Arabic letter unification), `score.ts` (green/yellow/red
  counts, Wordle two-pass), `daily.ts` (date-derived daily word), `game.ts`
  (state transitions, MAX_ROWS=8, WORD_LENGTH=5)
- `src/components/` — Board, Keyboard, Header, HelpModal, ResultBanner
- `src/words.ts` — loads generated JSON, `isAllowed`, `randomAnswer`
- `scripts/build-wordlist.mjs` — word list generator (single source of truth
  for curated answers/extras raw pools)
- `scripts/vendor/` — downloaded open wordlists, gitignored, re-fetchable

## Conventions

- Game rules: guess 5-letter word in 8 tries; feedback is three counts only
  (green/yellow/red), never per-letter — do not add per-letter coloring to
  the keyboard, it would leak information the game intentionally hides.
  Exception: player-controlled deduction markers on submitted tiles (tap to
  cycle red → yellow → green → none, cleared via the keyboard eraser button)
  are annotations only and must never affect scoring
- Normalization contract (engine and build script must stay in sync):
  أإآٱ→ا, ى→ي, ة→ه, ئ→ي, ؤ→و, diacritics/tatweel stripped; word length is
  always counted AFTER normalization
- `assets/words/answers.json` is hand-curated (~312 common words) — only add
  common, guessable words; `allowed.json` is generated, never edit by hand
- RTL via styling (`row-reverse`, right text alignment); no I18nManager
- Arabic UI strings; code comments in English or Arabic both fine
- Fully offline: no backend, no persistence yet (no AsyncStorage)
