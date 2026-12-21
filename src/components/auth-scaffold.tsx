import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Logo } from '@/components/logo';
import { colors, space, type } from '@/constants/theme';

export function AuthScaffold({
  title,
  subtitle,
  step,
  totalSteps = 3,
  showBack,
  children,
}: {
  title: string;
  subtitle: string;
  step?: number;
  totalSteps?: number;
  showBack?: boolean;
  children: ReactNode;
}) {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            {showBack ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Retour"
                onPress={() => router.back()}
                hitSlop={12}
                style={styles.back}>
                <Ionicons name="chevron-back" size={26} color={colors.text} />
              </Pressable>
            ) : (
              <View style={styles.back} />
            )}
            <Logo />
            <View style={styles.back} />
          </View>

          <Animated.View entering={FadeInDown.duration(420)} style={styles.copy}>
            <Text style={type.title}>{title}</Text>
            <Text style={[type.subtitle, styles.subtitle]}>{subtitle}</Text>
            {step ? <StepDots step={step} total={totalSteps} /> : null}
          </Animated.View>

          <View style={styles.body}>{children}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function StepDots({ step, total }: { step: number; total: number }) {
  return (
    <View style={styles.dots} accessibilityLabel={`Étape ${step} sur ${total}`}>
      {Array.from({ length: total }, (_, index) => {
        const active = index + 1 === step;
        const done = index + 1 < step;
        return <View key={index} style={[styles.dot, (active || done) && styles.dotOn, active && styles.dotCurrent]} />;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: space.xl,
    paddingBottom: space.xxl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
    marginBottom: 28,
  },
  back: {
    width: 32,
    height: 32,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  copy: {
    alignItems: 'center',
  },
  subtitle: {
    textAlign: 'center',
    marginTop: 6,
  },
  body: {
    marginTop: 28,
    gap: 16,
  },
  dots: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 14,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.border,
  },
  dotOn: {
    backgroundColor: colors.primary,
  },
  dotCurrent: {
    width: 18,
  },
});
