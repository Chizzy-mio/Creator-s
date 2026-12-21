import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AuthScaffold } from '@/components/auth-scaffold';
import { Button, InlineLink } from '@/components/button';
import { RoleCard } from '@/components/choice';
import { colors } from '@/constants/theme';
import { useApp } from '@/state/app-state';

export default function RoleScreen() {
  const { draft, patchDraft, resetDraft } = useApp();
  const [error, setError] = useState<string>();
  const total = draft.role === 'user' ? 2 : 3;

  const next = () => {
    if (!draft.role) {
      setError('Choisis un rôle pour continuer.');
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }
    router.push(draft.role === 'creator' ? '/register/project' : '/register/account');
  };

  return (
    <AuthScaffold
      title="Inscription"
      subtitle="Prêt à devenir un créateur ?"
      step={1}
      totalSteps={total}
      showBack>
      <Text style={styles.prompt}>Choisissez votre rôle !</Text>
      <RoleCard
        icon="person-outline"
        title="Utilisateur"
        description="Parcourez les projets des Creator's !"
        selected={draft.role === 'user'}
        onPress={() => {
          patchDraft({ role: 'user' });
          setError(undefined);
        }}
      />
      <RoleCard
        icon="rocket-outline"
        title="Creator"
        description="Présentez votre projet aux autres !"
        selected={draft.role === 'creator'}
        onPress={() => {
          patchDraft({ role: 'creator' });
          setError(undefined);
        }}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button label="Continuer" onPress={next} />
      <View style={styles.footer}>
        <InlineLink
          prefix="Déjà inscrit ?"
          label="Connexion"
          onPress={() => {
            resetDraft();
            router.replace('/');
          }}
        />
      </View>
    </AuthScaffold>
  );
}

const styles = StyleSheet.create({
  prompt: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  error: {
    color: colors.danger,
    fontSize: 13,
    textAlign: 'center',
  },
  footer: {
    marginTop: 8,
  },
});
