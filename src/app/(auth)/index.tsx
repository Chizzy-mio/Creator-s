import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AuthScaffold } from '@/components/auth-scaffold';
import { Button, InlineLink } from '@/components/button';
import { CheckboxRow } from '@/components/choice';
import { TextField } from '@/components/text-field';
import { colors } from '@/constants/theme';
import { isEmail } from '@/lib/text';
import { useApp } from '@/state/app-state';

export default function LoginScreen() {
  const { signIn, resetDraft } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const submit = () => {
    const next = {
      email: isEmail(email) ? undefined : 'Entre une adresse e-mail valide.',
      password: password.length >= 6 ? undefined : '6 caractères minimum.',
    };
    setErrors(next);
    if (next.email || next.password) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }
    signIn(email, remember);
  };

  return (
    <AuthScaffold title="Connexion" subtitle="Accéder à votre espace personnel">
      <TextField
        label="Adresse email"
        value={email}
        onChangeText={setEmail}
        placeholder="exemple@mail.fr"
        keyboardType="email-address"
        autoCapitalize="none"
        textContentType="emailAddress"
        error={errors.email}
      />
      <TextField
        label="Mot de passe"
        value={password}
        onChangeText={setPassword}
        placeholder="••••••••"
        secure
        autoCapitalize="none"
        textContentType="password"
        error={errors.password}
      />
      <View style={styles.row}>
        <CheckboxRow checked={remember} onToggle={() => setRemember((value) => !value)}>
          <Text style={styles.remember}>Se souvenir de moi</Text>
        </CheckboxRow>
        <Text style={styles.forgot} onPress={() => router.push('/forgot-password')}>
          Mot de passe oublié ?
        </Text>
      </View>
      <Button label="Se connecter" onPress={submit} />
      <InlineLink
        prefix="Pas encore de compte ?"
        label="S'inscrire"
        onPress={() => {
          resetDraft();
          router.push('/register/role');
        }}
      />
      <Text style={styles.demo}>Démo : un e-mail et un mot de passe de 6 caractères suffisent.</Text>
    </AuthScaffold>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  remember: {
    color: colors.textBody,
    fontSize: 13,
  },
  forgot: {
    color: colors.primaryDeep,
    fontSize: 13,
    fontWeight: '600',
  },
  demo: {
    textAlign: 'center',
    color: colors.placeholder,
    fontSize: 12,
    lineHeight: 16,
    marginTop: 4,
  },
});
