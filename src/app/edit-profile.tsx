import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Image } from 'expo-image';

import { Avatar } from '@/components/avatar';
import { Button } from '@/components/button';
import { StackHeader } from '@/components/stack-header';
import { TextField } from '@/components/text-field';
import { colors, radius, space } from '@/constants/theme';
import { useApp } from '@/state/app-state';

export default function EditProfileScreen() {
  const { me, updateMe } = useApp();
  const [name, setName] = useState(me.name);
  const [bio, setBio] = useState(me.bio);
  const [location, setLocation] = useState(me.location);
  const [avatar, setAvatar] = useState(me.avatar);
  const [banner, setBanner] = useState(me.banner);
  const [error, setError] = useState<string>();

  const pick = async (target: 'avatar' | 'banner') => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Photos', 'Autorise l’accès à la photothèque pour changer la photo.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.85,
      allowsEditing: true,
      aspect: target === 'avatar' ? [1, 1] : [16, 9],
    });
    if (result.canceled) return;
    const uri = result.assets[0]?.uri;
    if (!uri) return;
    if (target === 'avatar') setAvatar(uri);
    else setBanner(uri);
  };

  const save = () => {
    if (!name.trim()) {
      setError('Le nom ne peut pas être vide.');
      return;
    }
    updateMe({ name, bio, location, avatar, banner });
    router.back();
  };

  return (
    <View style={styles.screen}>
      <StackHeader
        title="Modifier le profil"
        right={
          <Pressable onPress={save}>
            <Text style={styles.save}>Enregistrer</Text>
          </Pressable>
        }
      />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Pressable style={styles.banner} onPress={() => void pick('banner')}>
          <Image source={{ uri: banner }} style={styles.bannerImage} contentFit="cover" />
          <View style={styles.bannerHint}>
            <Ionicons name="image-outline" size={16} color={colors.white} />
            <Text style={styles.bannerHintText}>Bannière</Text>
          </View>
        </Pressable>
        <Pressable style={styles.avatarButton} onPress={() => void pick('avatar')}>
          <Avatar uri={avatar} name={name} size={84} />
          <Text style={styles.change}>Changer la photo</Text>
        </Pressable>
        <TextField label="Nom" value={name} onChangeText={setName} error={error} />
        <TextField label="Bio" value={bio} onChangeText={setBio} multiline maxLength={160} />
        <Text style={styles.count}>{bio.length}/160</Text>
        <TextField label="Lieu" value={location} onChangeText={setLocation} placeholder="Ville" />
        <Button label="Enregistrer" onPress={save} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  save: {
    color: colors.primaryDeep,
    fontWeight: '700',
    textAlign: 'right',
  },
  content: {
    padding: space.xl,
    gap: 14,
  },
  banner: {
    height: 140,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.backgroundMuted,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerHint: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.overlay,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  bannerHintText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  avatarButton: {
    alignItems: 'center',
    gap: 8,
    marginTop: -36,
  },
  change: {
    color: colors.primaryDeep,
    fontWeight: '600',
  },
  count: {
    alignSelf: 'flex-end',
    marginTop: -8,
    color: colors.placeholder,
    fontSize: 12,
  },
});
