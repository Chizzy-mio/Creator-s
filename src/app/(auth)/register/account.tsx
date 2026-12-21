import * as Haptics from 'expo-haptics';
import { Redirect, router } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { AuthScaffold } from '@/components/auth-scaffold';
import { Button, InlineLink, TextButton } from '@/components/button';
import { CheckboxRow } from '@/components/choice';
import { TextField } from '@/components/text-field';
import { colors, radius, space } from '@/constants/theme';
import { isEmail, validateBirth } from '@/lib/text';
import { useApp } from '@/state/app-state';

export default function AccountScreen() {
  const { draft, patchDraft, resetDraft, signUp } = useApp();
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [termsOpen, setTermsOpen] = useState(false);
  const total = draft.role === 'creator' ? 3 : 2;
  const step = total;

  if (!draft.role) return <Redirect href="/register/role" />;
  if (draft.role === 'creator' && !draft.projectName.trim()) return <Redirect href="/register/project" />;

  const submit = () => {
    const birth = validateBirth(draft.birthDay, draft.birthMonth, draft.birthYear);
    const next = {
      birth: birth ?? undefined,
      email: isEmail(draft.email) ? undefined : 'Entre une adresse e-mail valide.',
      password: draft.password.length >= 6 ? undefined : '6 caractères minimum.',
      confirm:
        draft.confirmPassword === draft.password ? undefined : 'Les mots de passe ne correspondent pas.',
      terms: draft.acceptedTerms ? undefined : 'Accepte les conditions pour créer le compte.',
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }
    signUp();
  };

  return (
    <AuthScaffold
      title="Inscription"
      subtitle="Prêt à devenir un créateur ?"
      step={step}
      totalSteps={total}
      showBack>
      <View style={styles.dateBlock}>
        <Text style={styles.label}>Quelle est ta date de naissance ?</Text>
        <View style={styles.dateRow}>
          <TextField
            value={draft.birthMonth}
            onChangeText={(birthMonth) => patchDraft({ birthMonth })}
            placeholder="Mois"
            keyboardType="number-pad"
            maxLength={2}
            style={styles.dateField}
          />
          <TextField
            value={draft.birthDay}
            onChangeText={(birthDay) => patchDraft({ birthDay })}
            placeholder="Jour"
            keyboardType="number-pad"
            maxLength={2}
            style={styles.dateField}
          />
          <TextField
            value={draft.birthYear}
            onChangeText={(birthYear) => patchDraft({ birthYear })}
            placeholder="Année"
            keyboardType="number-pad"
            maxLength={4}
            style={styles.dateField}
          />
        </View>
        <Text style={styles.hint}>Non affichée publiquement.</Text>
        {errors.birth ? <Text style={styles.error}>{errors.birth}</Text> : null}
      </View>
      <TextField
        label="Adresse email"
        value={draft.email}
        onChangeText={(email) => patchDraft({ email })}
        placeholder="exemple@mail.fr"
        keyboardType="email-address"
        autoCapitalize="none"
        textContentType="emailAddress"
        error={errors.email}
      />
      <TextField
        label="Mot de passe"
        value={draft.password}
        onChangeText={(password) => patchDraft({ password })}
        placeholder="••••••••"
        secure
        autoCapitalize="none"
        textContentType="newPassword"
        error={errors.password}
      />
      <TextField
        label="Confirmer le mot de passe"
        value={draft.confirmPassword}
        onChangeText={(confirmPassword) => patchDraft({ confirmPassword })}
        placeholder="••••••••"
        secure
        autoCapitalize="none"
        textContentType="newPassword"
        error={errors.confirm}
      />
      <CheckboxRow checked={draft.acceptedTerms} onToggle={() => patchDraft({ acceptedTerms: !draft.acceptedTerms })}>
        <Text style={styles.terms}>
          J’accepte les{' '}
          <Text style={styles.termsLink} onPress={() => setTermsOpen(true)}>
            conditions d’utilisation et la politique de confidentialité
          </Text>
          .
        </Text>
      </CheckboxRow>
      {errors.terms ? <Text style={styles.error}>{errors.terms}</Text> : null}
      <View style={styles.actions}>
        <TextButton label="Retour" onPress={() => router.back()} />
        <Button label="Créer mon compte" onPress={submit} style={styles.create} />
      </View>
      <InlineLink
        prefix="Déjà inscrit ?"
        label="Connexion"
        onPress={() => {
          resetDraft();
          router.replace('/');
        }}
      />
      <Modal visible={termsOpen} transparent animationType="fade" onRequestClose={() => setTermsOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setTermsOpen(false)}>
          <Pressable style={styles.card}>
            <Text style={styles.cardTitle}>Conditions</Text>
            <Text style={styles.cardBody}>
              Creator’s est une démo. Aucune donnée n’est envoyée à un serveur. La date de naissance reste sur cet
              appareil, le temps de la session, et n’apparaît pas sur le profil.
            </Text>
            <Button label="Fermer" onPress={() => setTermsOpen(false)} />
          </Pressable>
        </Pressable>
      </Modal>
    </AuthScaffold>
  );
}

const styles = StyleSheet.create({
  dateBlock: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textBody,
  },
  dateRow: {
    flexDirection: 'row',
    gap: 8,
  },
  dateField: {
    flex: 1,
  },
  hint: {
    fontSize: 12,
    color: colors.textMuted,
  },
  error: {
    color: colors.danger,
    fontSize: 12,
  },
  terms: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.textBody,
  },
  termsLink: {
    color: colors.primaryDeep,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 4,
  },
  create: {
    alignSelf: 'auto',
    flex: 1,
  },
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    padding: space.xl,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: space.xl,
    gap: 14,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  cardBody: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textBody,
  },
});
