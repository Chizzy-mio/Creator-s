import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { AuthScaffold } from '@/components/auth-scaffold';
import { Button, InlineLink } from '@/components/button';
import { TextField } from '@/components/text-field';
import { colors } from '@/constants/theme';
import { isEmail } from '@/lib/text';
import { router } from 'expo-router';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState(false);

  const submit = () => {
    if (!isEmail(email)) {
      setError('Entre une adresse e-mail valide.');
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }
    setError(undefined);
    setSent(true);
  };

  return (
    <AuthScaffold
      title="Mot de passe oublié"
      subtitle="On t’envoie un lien pour en choisir un nouveau."
      showBack>
      {sent ? (
        <Text style={styles.sent}>
          Si un compte existe pour {email.trim()}, un lien de réinitialisation vient d’être envoyé.
        </Text>
      ) : (
        <TextField
          label="Adresse email"
          value={email}
          onChangeText={setEmail}
          placeholder="exemple@mail.fr"
          keyboardType="email-address"
          autoCapitalize="none"
          textContentType="emailAddress"
          error={error}
        />
      )}
      {sent ? null : <Button label="Envoyer le lien" onPress={submit} />}
      <InlineLink prefix="Tu t’en souviens ?" label="Connexion" onPress={() => router.back()} />
    </AuthScaffold>
  );
}

const styles = StyleSheet.create({
  sent: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textBody,
    textAlign: 'center',
  },
});
