import React from 'react';
import { Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { GameState } from '../engine/game';
import { colors } from '../theme';

interface Props {
  game: GameState;
  onNewGame?: () => void;
}

function shareText(game: GameState): string {
  const header =
    game.mode === 'daily'
      ? `كلمة٥٠٠ اليومية ${game.status === 'won' ? game.rows.length : 'X'}/8`
      : `كلمة٥٠٠ تدريب ${game.status === 'won' ? game.rows.length : 'X'}/8`;
  const lines = game.rows.map(
    (r) => '🟩'.repeat(r.score.green) + '🟨'.repeat(r.score.yellow) + '🟥'.repeat(r.score.red),
  );
  return [header, ...lines].join('\n');
}

export default function ResultBanner({ game, onNewGame }: Props) {
  if (game.status === 'playing') {
    return null;
  }

  const won = game.status === 'won';
  return (
    <View style={styles.banner}>
      <Text style={[styles.message, { color: won ? colors.green : colors.red }]}>
        {won ? `أحسنت! حللتها في ${game.rows.length} محاولات 🎉` : 'انتهت المحاولات!'}
      </Text>
      {!won && (
        <Text style={styles.answer}>
          الكلمة كانت: <Text style={styles.answerWord}>{game.secret}</Text>
        </Text>
      )}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.button} onPress={() => Share.share({ message: shareText(game) })}>
          <Text style={styles.buttonText}>شارك النتيجة</Text>
        </TouchableOpacity>
        {game.mode === 'practice' && onNewGame && (
          <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={onNewGame}>
            <Text style={styles.buttonText}>العب مجدداً</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    alignItems: 'center',
    paddingVertical: 8,
    gap: 6,
  },
  message: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  answer: {
    color: colors.text,
    fontSize: 16,
  },
  answerWord: {
    fontWeight: 'bold',
    color: colors.yellow,
  },
  actions: {
    flexDirection: 'row-reverse',
    gap: 10,
  },
  button: {
    backgroundColor: colors.green,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  secondaryButton: {
    backgroundColor: colors.cellBorder,
  },
  buttonText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: 'bold',
  },
});
