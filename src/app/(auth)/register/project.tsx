import * as Haptics from 'expo-haptics';
import { Redirect, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AuthScaffold } from '@/components/auth-scaffold';
import { Button, InlineLink, TextButton } from '@/components/button';
import { OptionSheet } from '@/components/choice';
import { TextField } from '@/components/text-field';
import { colors, radius } from '@/constants/theme';
import { isOptionalUrl } from '@/lib/text';
import { useApp } from '@/state/app-state';
import { PROJECT_TYPES, type ProjectType } from '@/types';

export default function ProjectScreen() {
  const { draft, patchDraft, resetDraft } = useApp();
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; url?: string; type?: string }>({});

  if (draft.role !== 'creator') return <Redirect href="/register/role" />;

  const next = () => {
    const nextErrors = {
      name: draft.projectName.trim() ? undefined : 'Donne un nom à ton projet.',
      url: isOptionalUrl(draft.projectUrl) ? undefined : 'Cette adresse ne semble pas valide.',
      type: draft.projectType ? undefined : 'Choisis un type de projet.',
    };
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.url || nextErrors.type) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }
    router.push('/register/account');
  };

  return (
    <AuthScaffold
      title="Inscription"
      subtitle="Prêt à devenir un créateur ?"
      step={2}
      totalSteps={3}
      showBack>
      <TextField
        label="Quel est le nom de ton projet ?"
        value={draft.projectName}
        onChangeText={(projectName) => patchDraft({ projectName })}
        placeholder="Mon super projet"
        error={errors.name}
      />
      <TextField
        label="URL de ton site ou de ta boutique (facultatif)"
        value={draft.projectUrl}
        onChangeText={(projectUrl) => patchDraft({ projectUrl })}
        placeholder="monsuperprojet.fr"
        autoCapitalize="none"
        keyboardType="url"
        error={errors.url}
      />
      <View style={styles.selectWrap}>
        <Text style={styles.label}>Quel type de projet es-tu ?</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => setOpen(true)}
          style={[styles.select, errors.type && styles.selectError]}>
          <Text style={draft.projectType ? styles.value : styles.placeholder}>
            {draft.projectType ?? 'Freelance, société, artiste…'}
          </Text>
          <Ionicons name="chevron-down" size={18} color={colors.placeholder} />
        </Pressable>
        {errors.type ? <Text style={styles.error}>{errors.type}</Text> : null}
      </View>
      <View style={styles.actions}>
        <TextButton label="Retour" onPress={() => router.back()} />
        <Button label="Continuer" onPress={next} style={styles.next} />
      </View>
      <InlineLink
        prefix="Déjà inscrit ?"
        label="Connexion"
        onPress={() => {
          resetDraft();
          router.replace('/');
        }}
      />
      <OptionSheet
        visible={open}
        title="Type de projet"
        options={PROJECT_TYPES}
        value={draft.projectType}
        onSelect={(projectType: ProjectType) => patchDraft({ projectType })}
        onClose={() => setOpen(false)}
      />
    </AuthScaffold>
  );
}

const styles = StyleSheet.create({
  selectWrap: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textBody,
  },
  select: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectError: {
    borderColor: colors.danger,
  },
  value: {
    fontSize: 15,
    color: colors.text,
  },
  placeholder: {
    fontSize: 15,
    color: colors.placeholder,
  },
  error: {
    color: colors.danger,
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  next: {
    alignSelf: 'auto',
    minWidth: 150,
  },
});
