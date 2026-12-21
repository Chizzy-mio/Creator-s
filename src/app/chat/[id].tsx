import { useLocalSearchParams } from 'expo-router';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/avatar';
import { StackHeader } from '@/components/stack-header';
import { colors, radius, space } from '@/constants/theme';
import { useApp } from '@/state/app-state';

export default function ChatScreen() {
  const { id, intent } = useLocalSearchParams<{ id: string; intent?: string }>();
  const { creators, conversations, projects, ensureConversation, markRead, sendMessage } = useApp();
  const insets = useSafeAreaInsets();
  const [text, setText] = useState('');
  const [picker, setPicker] = useState(false);
  const creator = creators.find((item) => item.id === id);
  const conversation = conversations.find((item) => item.id === id);
  const collab = intent === 'collab' || conversation?.collab;

  useEffect(() => {
    if (!id) return;
    ensureConversation(id, intent === 'collab');
    markRead(id);
  }, [id, intent, ensureConversation, markRead]);

  const send = (value: string, projectId?: string) => {
    const trimmed = value.trim();
    if (!trimmed || !id) return;
    sendMessage(id, trimmed, projectId);
    setText('');
    setPicker(false);
  };

  return (
    <View style={styles.screen}>
      <StackHeader
        title={creator?.name ?? 'Message'}
        right={
          creator ? (
            <Pressable onPress={() => router.push(`/creator/${creator.id}`)}>
              <Avatar uri={creator.avatar} name={creator.name} size={32} />
            </Pressable>
          ) : null
        }
      />
      {collab ? <Text style={styles.collab}>Proposition de collaboration</Text> : null}
      <FlatList
        data={conversation?.messages ?? []}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messages}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {creator ? `Dis bonjour à ${creator.name}.` : 'Cette conversation est vide.'}
          </Text>
        }
        renderItem={({ item }) => {
          const mine = item.from === 'me';
          const project = item.projectId ? projects.find((entry) => entry.id === item.projectId) : undefined;
          return (
            <View style={[styles.bubbleWrap, mine ? styles.mineWrap : styles.theirWrap]}>
              <View style={[styles.bubble, mine ? styles.mine : styles.their]}>
                <Text style={[styles.bubbleText, mine && styles.mineText]}>{item.text}</Text>
                {project ? (
                  <Pressable
                    onPress={() => router.push(`/project/${project.id}`)}
                    style={[styles.projectChip, !mine && styles.projectChipTheir]}>
                    <Text style={[styles.projectChipText, !mine && styles.projectChipTextTheir]}>{project.title}</Text>
                  </Pressable>
                ) : null}
              </View>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          );
        }}
      />
      {collab && (conversation?.messages.length ?? 0) === 0 ? (
        <Pressable
          style={styles.suggestion}
          onPress={() =>
            send(
              `Bonjour ${creator?.name ?? ''}, je souhaite collaborer. On en parle ?`.trim(),
            )
          }>
          <Text style={styles.suggestionText}>Envoyer une proposition de collaboration</Text>
        </Pressable>
      ) : null}
      {picker ? (
        <View style={styles.picker}>
          {projects.slice(0, 6).map((project) => (
            <Pressable key={project.id} style={styles.pick} onPress={() => send(project.title, project.id)}>
              <Text numberOfLines={1} style={styles.pickText}>
                {project.title}
              </Text>
            </Pressable>
          ))}
        </View>
      ) : null}
      <View style={[styles.composer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <Pressable onPress={() => setPicker((value) => !value)} style={styles.link}>
          <Text style={styles.linkText}>Projet</Text>
        </Pressable>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Écrire un message"
          placeholderTextColor={colors.placeholder}
          style={styles.input}
        />
        <Pressable onPress={() => send(text)}>
          <Text style={[styles.send, !text.trim() && styles.sendOff]}>Envoyer</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  collab: {
    alignSelf: 'center',
    marginBottom: 8,
    backgroundColor: colors.primarySoft,
    color: colors.primaryDeep,
    fontWeight: '700',
    fontSize: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  messages: {
    padding: space.xl,
    gap: 12,
    flexGrow: 1,
  },
  empty: {
    textAlign: 'center',
    color: colors.textMuted,
    marginTop: 40,
  },
  bubbleWrap: {
    maxWidth: '82%',
    gap: 4,
  },
  mineWrap: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  theirWrap: {
    alignSelf: 'flex-start',
  },
  bubble: {
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
  },
  mine: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 6,
  },
  their: {
    backgroundColor: colors.backgroundMuted,
    borderBottomLeftRadius: 6,
  },
  bubbleText: {
    fontSize: 15,
    lineHeight: 21,
    color: colors.text,
  },
  mineText: {
    color: colors.white,
  },
  projectChip: {
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: radius.sm,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  projectChipTheir: {
    backgroundColor: colors.white,
  },
  projectChipText: {
    fontWeight: '700',
    color: colors.white,
  },
  projectChipTextTheir: {
    color: colors.primaryDeep,
  },
  time: {
    fontSize: 11,
    color: colors.placeholder,
  },
  suggestion: {
    marginHorizontal: space.xl,
    marginBottom: 8,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    padding: 12,
  },
  suggestionText: {
    color: colors.primaryDeep,
    fontWeight: '600',
    textAlign: 'center',
  },
  picker: {
    paddingHorizontal: space.xl,
    gap: 6,
    marginBottom: 8,
  },
  pick: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  pickText: {
    color: colors.text,
    fontWeight: '600',
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: space.lg,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  link: {
    paddingVertical: 8,
  },
  linkText: {
    color: colors.primaryDeep,
    fontWeight: '700',
    fontSize: 13,
  },
  input: {
    flex: 1,
    minHeight: 42,
    borderRadius: radius.pill,
    backgroundColor: colors.backgroundMuted,
    paddingHorizontal: 14,
    color: colors.text,
  },
  send: {
    color: colors.primaryDeep,
    fontWeight: '700',
  },
  sendOff: {
    color: colors.placeholder,
  },
});
