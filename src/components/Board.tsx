import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { GameState, MAX_ROWS, WORD_LENGTH } from '../engine/game';
import { Score } from '../engine/score';
import { colors } from '../theme';

/** Player's own deduction marker on a submitted tile (not game feedback). */
export type MarkerColor = 'red' | 'yellow' | 'green';
export type Markers = Record<string, MarkerColor>; // key: `${row}:${col}`

interface Props {
  game: GameState;
  markers: Markers;
  onCycleMarker: (row: number, col: number) => void;
}

/**
 * 8 rows × 5 letter cells (RTL: first letter rightmost) + three count tiles
 * per submitted row: green / yellow / red. Submitted tiles are tappable to
 * cycle a personal deduction marker (red → yellow → green → none).
 */
export default function Board({ game, markers, onCycleMarker }: Props) {
  const rows: React.ReactNode[] = [];

  for (let r = 0; r < MAX_ROWS; r++) {
    const result = game.rows[r];
    const isCurrent = r === game.rows.length && game.status === 'playing';
    const letters: string[] = [];
    for (let c = 0; c < WORD_LENGTH; c++) {
      letters.push(result ? (Array.from(result.guess)[c] ?? '') : isCurrent ? (Array.from(game.current)[c] ?? '') : '');
    }

    rows.push(
      <View key={r} style={styles.row}>
        {letters.map((ch, c) => {
          const marker = markers[`${r}:${c}`];
          const style = [
            styles.cell,
            ch !== '' && styles.cellFilled,
            result && styles.cellSubmitted,
            marker != null && { backgroundColor: colors[marker] },
          ];
          // Only submitted tiles are markable (deduction aids on past clues).
          if (result) {
            return (
              <TouchableOpacity key={c} style={style} onPress={() => onCycleMarker(r, c)}>
                <Text style={styles.cellText}>{ch}</Text>
              </TouchableOpacity>
            );
          }
          return (
            <View key={c} style={style}>
              <Text style={styles.cellText}>{ch}</Text>
            </View>
          );
        })}
        <ScoreTiles score={result?.score} />
      </View>,
    );
  }

  return <View style={styles.board}>{rows}</View>;
}

function ScoreTiles({ score }: { score?: Score }) {
  const tiles: { value: number | ''; color: string }[] = score
    ? [
        { value: score.green, color: colors.green },
        { value: score.yellow, color: colors.yellow },
        { value: score.red, color: colors.red },
      ]
    : [
        { value: '', color: colors.cellEmpty },
        { value: '', color: colors.cellEmpty },
        { value: '', color: colors.cellEmpty },
      ];

  return (
    <View style={styles.scoreTiles}>
      {tiles.map((t, i) => (
        <View key={i} style={[styles.scoreTile, { backgroundColor: t.color }]}>
          <Text style={styles.scoreText}>{t.value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    alignItems: 'center',
    gap: 5,
    paddingVertical: 10,
  },
  row: {
    flexDirection: 'row-reverse',
    gap: 5,
    alignItems: 'center',
  },
  cell: {
    width: 44,
    height: 44,
    borderWidth: 2,
    borderColor: colors.cellEmpty,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellFilled: {
    borderColor: colors.cellBorder,
  },
  cellSubmitted: {
    backgroundColor: colors.surface,
  },
  cellText: {
    color: colors.text,
    fontSize: 22,
    fontWeight: 'bold',
  },
  scoreTiles: {
    flexDirection: 'row-reverse',
    gap: 3,
    marginStart: 8,
  },
  scoreTile: {
    width: 22,
    height: 22,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: 'bold',
  },
});
