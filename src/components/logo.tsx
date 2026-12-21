import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <View style={styles.row} accessibilityRole="header" accessibilityLabel="Creator's">
      <Ionicons name="rocket-outline" size={compact ? 18 : 26} color={colors.primary} />
      <Text style={[styles.word, compact && styles.compact]}>Creator's</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  word: {
    fontSize: 22,
    lineHeight: 26,
    fontWeight: '700',
    letterSpacing: -0.4,
    color: colors.primary,
  },
  compact: {
    fontSize: 18,
    lineHeight: 22,
  },
});
