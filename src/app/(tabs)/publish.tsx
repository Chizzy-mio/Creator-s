import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { OptionSheet } from '@/components/choice';
import { RichText } from '@/lib/rich-text';
import { TextField } from '@/components/text-field';
import { uid } from '@/lib/text';
import { useApp } from '@/state/app-state';
import { colors, radius, space } from '@/constants/theme';
import { PROJECT_TYPES, type ProjectType } from '@/types';

export default function PublishScreen() {
  const { publishProject, session } = useApp();
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [selection, setSelection] = useState({ start: 0, end: 0 });
  const [type, setType] = useState<ProjectType | null>(session?.projectType ?? null);
  const [images, setImages] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string>();
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');

  const pick = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Photos', 'Autorise l’accès à la photothèque pour ajouter des visuels.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: 6,
      quality: 0.85,
    });
    if (result.canceled) return;
    setImages((current) => [...current, ...result.assets.map((asset) => asset.uri)].slice(0, 6));
  };

  const applyWrap = (before: string, after: string) => {
    const selected = body.slice(selection.start, selection.end) || 'texte';
    const next = `${body.slice(0, selection.start)}${before}${selected}${after}${body.slice(selection.end)}`;
    setBody(next);
  };

  const prefixLine = (prefix: string) => {
    const start = body.lastIndexOf('\n', Math.max(0, selection.start - 1)) + 1;
    setBody(`${body.slice(0, start)}${prefix}${body.slice(start)}`);
  };

  const addLink = () => {
    const url = linkUrl.trim();
    if (!url) {
      setLinkOpen(true);
      return;
    }
    const selected = body.slice(selection.start, selection.end) || 'lien';
    const next = `${body.slice(0, selection.start)}[${selected}](${url})${body.slice(selection.end)}`;
    setBody(next);
    setLinkUrl('');
    setLinkOpen(false);
  };

  const publish = () => {
    if (!title.trim() || !body.trim() || !type) {
      setError('Ajoute un titre, un type et une description.');
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }
    const id = uid('project');
    publishProject({ id, title, body, projectType: type, images });
    setTitle('');
    setBody('');
    setImages([]);
    setError(undefined);
    router.push(`/project/${id}`);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 32 }]}
      keyboardShouldPersistTaps="handled">
      <Text style={styles.heading}>Nouvelle publication</Text>
      <Text style={styles.lead}>Un projet, des visuels, et un texte que l’on peut vraiment lire.</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.gallery}>
        <Pressable style={styles.add} onPress={() => void pick()}>
          <Ionicons name="image-outline" size={22} color={colors.primaryDeep} />
          <Text style={styles.addLabel}>Visuels</Text>
        </Pressable>
        {images.map((uri) => (
          <View key={uri} style={styles.thumbWrap}>
            <Image source={{ uri }} style={styles.thumb} contentFit="cover" />
            <Pressable
              style={styles.remove}
              onPress={() => setImages((current) => current.filter((item) => item !== uri))}>
              <Ionicons name="close" size={14} color={colors.white} />
            </Pressable>
          </View>
        ))}
      </ScrollView>

      <TextField label="Titre" value={title} onChangeText={setTitle} placeholder="Un titre qui donne envie d’ouvrir" />
      <Pressable style={styles.select} onPress={() => setOpen(true)}>
        <Text style={type ? styles.value : styles.placeholder}>{type ?? 'Type de projet'}</Text>
        <Ionicons name="chevron-down" size={18} color={colors.placeholder} />
      </Pressable>

      <View style={styles.editor}>
        <Text style={styles.label}>Description</Text>
        <View style={styles.toolbar}>
          <Tool label="G" hint="Gras" onPress={() => applyWrap('**', '**')} />
          <Tool label="I" hint="Italique" italic onPress={() => applyWrap('*', '*')} />
          <Tool label="H" hint="Titre" onPress={() => prefixLine('# ')} />
          <Tool label="Liste" hint="Liste" onPress={() => prefixLine('• ')} />
          <Tool label="Lien" hint="Lien" onPress={() => setLinkOpen(true)} />
        </View>
        {linkOpen ? (
          <View style={styles.linkRow}>
            <TextField
              value={linkUrl}
              onChangeText={setLinkUrl}
              placeholder="https://"
              autoCapitalize="none"
              keyboardType="url"
              style={styles.linkField}
            />
            <Button label="Ajouter" onPress={addLink} style={styles.linkButton} />
          </View>
        ) : null}
        <TextField
          value={body}
          onChangeText={setBody}
          placeholder="Raconte le projet. Sélectionne du texte, puis applique un style."
          multiline
          onSelectionChange={setSelection}
        />
      </View>

      {body.trim() ? (
        <View style={styles.preview}>
          <Text style={styles.previewLabel}>Aperçu</Text>
          <RichText value={body} />
        </View>
      ) : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button label="Publier" onPress={publish} />
      <OptionSheet
        visible={open}
        title="Type de projet"
        options={PROJECT_TYPES}
        value={type}
        onSelect={setType}
        onClose={() => setOpen(false)}
      />
    </ScrollView>
  );
}

function Tool({ label, onPress, italic }: { label: string; hint: string; onPress: () => void; italic?: boolean }) {
  return (
    <Pressable accessibilityLabel={label} onPress={onPress} style={styles.tool}>
      <Text style={[styles.toolLabel, italic && styles.italic]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: space.xl,
    gap: 16,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.text,
  },
  lead: {
    fontSize: 15,
    lineHeight: 21,
    color: colors.textMuted,
    marginTop: -8,
  },
  gallery: {
    gap: 10,
  },
  add: {
    width: 92,
    height: 92,
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  addLabel: {
    color: colors.primaryDeep,
    fontSize: 12,
    fontWeight: '600',
  },
  thumbWrap: {
    width: 92,
    height: 92,
  },
  thumb: {
    width: 92,
    height: 92,
    borderRadius: radius.md,
  },
  remove: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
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
  value: {
    fontSize: 15,
    color: colors.text,
  },
  placeholder: {
    fontSize: 15,
    color: colors.placeholder,
  },
  editor: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textBody,
  },
  toolbar: {
    flexDirection: 'row',
    gap: 8,
  },
  tool: {
    minHeight: 34,
    paddingHorizontal: 12,
    borderRadius: radius.pill,
    backgroundColor: colors.backgroundMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  linkField: {
    flex: 1,
  },
  linkButton: {
    alignSelf: 'auto',
    minWidth: 96,
  },
  toolLabel: {
    fontWeight: '700',
    color: colors.text,
    fontSize: 13,
  },
  italic: {
    fontStyle: 'italic',
    fontWeight: '500',
  },
  preview: {
    backgroundColor: colors.backgroundMuted,
    borderRadius: radius.lg,
    padding: space.lg,
    gap: 10,
  },
  previewLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: colors.placeholder,
  },
  error: {
    color: colors.danger,
    fontSize: 13,
  },
});
