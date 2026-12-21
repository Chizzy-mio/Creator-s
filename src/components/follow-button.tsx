import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius } from '@/constants/theme';

export function FollowButton({ active, onPress }: { active: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.button, active && styles.active]}>
      <Text style={[styles.label, active && styles.labelActive]}>{active ? 'Suivi' : 'Suivre'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 34,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  active: {
    backgroundColor: colors.primarySoft,
  },
  label: {
    color: colors.primaryDeep,
    fontSize: 13,
    fontWeight: '600',
  },
  labelActive: {
    color: colors.primaryDeep,
  },
});
