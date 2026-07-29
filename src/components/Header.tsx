import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { GameMode } from '../engine/game';
import { colors } from '../theme';

interface Props {
  mode: GameMode;
  onToggleMode: () => void;
  onNewGame: () => void;
  onHelp: () => void;
}

export default function Header({ mode, onToggleMode, onNewGame, onHelp }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>كلمة٥٠٠</Text>
      <Text style={styles.subtitle}>{mode === 'daily' ? 'الكلمة اليومية' : 'تدريب'}</Text>
      <View style={styles.buttons}>
        <TouchableOpacity style={styles.button} onPress={onHelp}>
          <Text style={styles.buttonText}>؟</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={onToggleMode}>
          <Text style={styles.buttonText}>{mode === 'daily' ? 'تدريب' : 'يومي'}</Text>
        </TouchableOpacity>
        {mode === 'practice' && (
          <TouchableOpacity style={styles.button} onPress={onNewGame}>
            <Text style={styles.buttonText}>جديدة</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.cellEmpty,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    color: colors.textDim,
    fontSize: 13,
    marginTop: 2,
  },
  buttons: {
    flexDirection: 'row-reverse',
    gap: 8,
    marginTop: 8,
  },
  button: {
    backgroundColor: colors.surface,
    borderColor: colors.cellBorder,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  buttonText: {
    color: colors.text,
    fontSize: 15,
  },
});
