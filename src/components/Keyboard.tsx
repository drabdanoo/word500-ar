import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../theme';

// Standard Arabic keyboard layout (logical order; rendered right-to-left).
const ROWS: string[][] = [
  ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج', 'د'],
  ['ش', 'س', 'ي', 'ب', 'ل', 'ا', 'ت', 'ن', 'م', 'ك', 'ط'],
  ['ئ', 'ء', 'ؤ', 'ر', 'ل', 'ى', 'ة', 'و', 'ز', 'ظ'],
];

interface Props {
  onKey: (letter: string) => void;
  onEnter: () => void;
  onDelete: () => void;
}

export default function Keyboard({ onKey, onEnter, onDelete }: Props) {
  return (
    <View style={styles.keyboard}>
      {ROWS.map((row, i) => (
        <View key={i} style={styles.row}>
          {i === 2 && (
            <TouchableOpacity style={[styles.key, styles.wideKey]} onPress={onEnter}>
              <Text style={styles.keyText}>✓</Text>
            </TouchableOpacity>
          )}
          {row.map((letter) => (
            <TouchableOpacity key={letter} style={styles.key} onPress={() => onKey(letter)}>
              <Text style={styles.keyText}>{letter}</Text>
            </TouchableOpacity>
          ))}
          {i === 2 && (
            <TouchableOpacity style={[styles.key, styles.wideKey]} onPress={onDelete}>
              <Text style={styles.keyText}>⌫</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  keyboard: {
    gap: 6,
    paddingHorizontal: 4,
    paddingBottom: 12,
  },
  row: {
    flexDirection: 'row-reverse',
    justifyContent: 'center',
    gap: 4,
  },
  key: {
    backgroundColor: colors.key,
    borderRadius: 4,
    minWidth: 28,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  wideKey: {
    minWidth: 44,
    backgroundColor: colors.cellBorder,
  },
  keyText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
