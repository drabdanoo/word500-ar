import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Board, { MarkerColor, Markers } from './src/components/Board';
import Header from './src/components/Header';
import HelpModal from './src/components/HelpModal';
import Keyboard from './src/components/Keyboard';
import ResultBanner from './src/components/ResultBanner';
import { getDailyWord } from './src/engine/daily';
import {
  GameMode,
  GameState,
  WORD_LENGTH,
  addLetter,
  createGame,
  removeLetter,
  submitGuess,
} from './src/engine/game';
import { normalizeLetter } from './src/engine/normalize';
import { ANSWERS, isAllowed, randomAnswer } from './src/words';
import { colors } from './src/theme';

function startGame(mode: GameMode): GameState {
  const secret = mode === 'daily' ? getDailyWord(ANSWERS) : randomAnswer();
  return createGame(secret, mode);
}

export default function App() {
  const [game, setGame] = useState<GameState>(() => startGame('daily'));
  const [markers, setMarkers] = useState<Markers>({});
  const [toast, setToast] = useState('');
  const [helpVisible, setHelpVisible] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Deduction markers cycle: none → red → yellow → green → none
  const handleCycleMarker = useCallback((row: number, col: number) => {
    setMarkers((m) => {
      const key = `${row}:${col}`;
      const current = m[key];
      const next: MarkerColor | undefined =
        current === undefined ? 'red' : current === 'red' ? 'yellow' : current === 'yellow' ? 'green' : undefined;
      const copy = { ...m };
      if (next === undefined) {
        delete copy[key];
      } else {
        copy[key] = next;
      }
      return copy;
    });
  }, []);

  const handleClearMarkers = useCallback(() => setMarkers({}), []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }
    toastTimer.current = setTimeout(() => setToast(''), 1800);
  }, []);

  const handleKey = useCallback((letter: string) => {
    const normalized = normalizeLetter(letter);
    if (normalized === '') {
      return;
    }
    setGame((g) => addLetter(g, normalized));
  }, []);

  const handleDelete = useCallback(() => {
    setGame((g) => removeLetter(g));
  }, []);

  const handleEnter = useCallback(() => {
    setGame((g) => {
      if (g.status !== 'playing') {
        return g;
      }
      if (g.current.length !== WORD_LENGTH) {
        showToast('أكمل الكلمة (٥ أحرف)');
        return g;
      }
      if (!isAllowed(g.current)) {
        showToast('الكلمة غير موجودة في القائمة');
        return g;
      }
      return submitGuess(g, isAllowed);
    });
  }, [showToast]);

  const handleToggleMode = useCallback(() => {
    setMarkers({});
    setGame((g) => startGame(g.mode === 'daily' ? 'practice' : 'daily'));
  }, []);

  const handleNewGame = useCallback(() => {
    setMarkers({});
    setGame((g) => startGame(g.mode));
  }, []);

  return (
    <View style={styles.container}>
      <Header
        mode={game.mode}
        onToggleMode={handleToggleMode}
        onNewGame={handleNewGame}
        onHelp={() => setHelpVisible(true)}
      />
      {toast !== '' && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      )}
      <View style={styles.boardArea}>
        <Board game={game} markers={markers} onCycleMarker={handleCycleMarker} />
        <ResultBanner game={game} onNewGame={handleNewGame} />
      </View>
      <Keyboard onKey={handleKey} onEnter={handleEnter} onDelete={handleDelete} onClearMarkers={handleClearMarkers} />
      <HelpModal visible={helpVisible} onClose={() => setHelpVisible(false)} />
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingTop: 48,
  },
  boardArea: {
    flex: 1,
    justifyContent: 'center',
  },
  toast: {
    alignSelf: 'center',
    backgroundColor: colors.text,
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginTop: 6,
    position: 'absolute',
    top: 110,
    zIndex: 10,
  },
  toastText: {
    color: colors.bg,
    fontSize: 14,
    fontWeight: 'bold',
  },
});
