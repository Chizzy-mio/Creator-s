import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/avatar';
import { colors, radius, space } from '@/constants/theme';
import { useApp } from '@/state/app-state';

export default function MessagesScreen() {
  const { conversations, creators } = useApp();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const unread = conversations.filter((conversation) => conversation.unread).length;

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return [...conversations]
      .sort((a, b) => Number(b.unread) - Number(a.unread))
      .filter((conversation) => {
        const creator = creators.find((item) => item.id === conversation.participantId);
        const haystack = `${creator?.name ?? ''} ${conversation.preview}`.toLowerCase();
        return !needle || haystack.includes(needle);
      });
  }, [conversations, creators, query]);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Messages</Text>
        <Text style={styles.subtitle}>
          {unread > 0 ? `${unread} non lu${unread > 1 ? 's' : ''}` : 'Tout est lu'}
        </Text>
      </View>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Rechercher une conversation"
        placeholderTextColor={colors.placeholder}
        style={styles.search}
      />
      <FlatList
        data={rows}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>Aucune conversation.</Text>}
        renderItem={({ item }) => {
          const creator = creators.find((person) => person.id === item.participantId);
          return (
            <Pressable style={styles.row} onPress={() => router.push(`/chat/${item.id}`)}>
              <Avatar uri={creator?.avatar} name={creator?.name ?? 'Membre'} size={52} />
              <View style={styles.copy}>
                <View style={styles.line}>
                  <Text style={[styles.name, item.unread && styles.unread]} numberOfLines={1}>
                    {creator?.name ?? 'Membre'}
                  </Text>
                  <Text style={styles.time}>{item.time}</Text>
                </View>
                <Text style={[styles.preview, item.unread && styles.previewUnread]} numberOfLines={1}>
                  {item.preview}
                </Text>
                {item.collab ? (
                  <LinearGradient
                    colors={[colors.gradientStart, colors.gradientEnd]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.collab}>
                    <Text style={styles.collabText}>Proposition de collab</Text>
                  </LinearGradient>
                ) : null}
              </View>
              {item.unread ? <View style={styles.dot} /> : <View style={styles.dotSpacer} />}
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: space.xl,
  },
  header: {
    marginBottom: 16,
    gap: 4,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    letterSpacing: -0.6,
    color: colors.text,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 14,
  },
  search: {
    minHeight: 46,
    borderRadius: radius.md,
    backgroundColor: colors.backgroundMuted,
    paddingHorizontal: 14,
    fontSize: 15,
    color: colors.text,
    marginBottom: 8,
  },
  list: {
    paddingBottom: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  copy: {
    flex: 1,
    gap: 3,
  },
  line: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  name: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    fontWeight: '500',
  },
  unread: {
    fontWeight: '700',
  },
  time: {
    color: colors.placeholder,
    fontSize: 12,
  },
  preview: {
    color: colors.textMuted,
    fontSize: 14,
  },
  previewUnread: {
    color: colors.textBody,
  },
  collab: {
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 4,
  },
  collabText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '700',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  dotSpacer: {
    width: 10,
  },
  empty: {
    textAlign: 'center',
    color: colors.textMuted,
    marginTop: 32,
  },
});
