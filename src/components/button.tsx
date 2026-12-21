import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { colors, radius } from '@/constants/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type ButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'ghost';
  style?: StyleProp<ViewStyle>;
};

export function Button({ label, onPress, disabled, variant = 'primary', style }: ButtonProps) {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityState={{ disabled: Boolean(disabled) }}
      disabled={disabled}
      onPressIn={() => {
        scale.value = withTiming(0.97, { duration: 90 });
      }}
      onPressOut={() => {
        scale.value = withTiming(1, { duration: 140 });
      }}
      onPress={() => {
        if (disabled) return;
        if (variant === 'primary') void Haptics.selectionAsync();
        onPress();
      }}
      style={[
        styles.base,
        variant === 'primary' ? styles.primary : styles.ghost,
        disabled && styles.disabled,
        animated,
        style,
      ]}>
      <Text style={[styles.label, variant === 'ghost' && styles.ghostLabel, disabled && styles.disabledLabel]}>
        {label}
      </Text>
    </AnimatedPressable>
  );
}

export function TextButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} hitSlop={10}>
      <Text style={styles.textButton}>{label}</Text>
    </Pressable>
  );
}

export function InlineLink({
  prefix,
  label,
  onPress,
}: {
  prefix: string;
  label: string;
  onPress: () => void;
}) {
  return (
    <Text style={styles.inlinePrefix}>
      {prefix}{' '}
      <Text style={styles.inlineLabel} onPress={onPress} accessibilityRole="link">
        {label}
      </Text>
    </Text>
  );
}

export function IconButton({
  name,
  activeName,
  active,
  label,
  onPress,
  color,
}: {
  name: keyof typeof Ionicons.glyphMap;
  activeName?: keyof typeof Ionicons.glyphMap;
  active?: boolean;
  label: string;
  onPress: () => void;
  color?: string;
}) {
  const icon = active && activeName ? activeName : name;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => {
        void Haptics.selectionAsync();
        onPress();
      }}
      hitSlop={8}
      style={styles.iconButton}>
      <Ionicons name={icon} size={22} color={color ?? (active ? colors.primary : colors.textBody)} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 50,
    paddingHorizontal: 22,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
  },
  primary: {
    backgroundColor: colors.primary,
  },
  ghost: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  disabled: {
    backgroundColor: '#E5E7EB',
    borderColor: '#E5E7EB',
  },
  label: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  ghostLabel: {
    color: colors.text,
  },
  disabledLabel: {
    color: colors.placeholder,
  },
  textButton: {
    color: colors.textBody,
    fontSize: 16,
    fontWeight: '500',
  },
  inlinePrefix: {
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 20,
  },
  inlineLabel: {
    color: colors.primaryDeep,
    fontWeight: '600',
  },
  iconButton: {
    minWidth: 36,
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
