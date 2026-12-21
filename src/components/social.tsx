import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/avatar';
import { FollowButton } from '@/components/follow-button';
import { formatCount } from '@/lib/text';
import { ME_ID } from '@/data/mockData';
import { useApp } from '@/state/app-state';
import { colors, radius, space, type } from '@/constants/theme';

export function TypeBadge({ label }: { label: string }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{label}</Text>
    </View>
  );
}

export function CreatorRow({ creatorId }: { creatorId: string }) {
  const { creators, following, toggleFollow } = useApp();
  const creator = creators.find((item) => item.id === creatorId);
  if (!creator) return null;
  const isMe = creator.id === ME_ID;

  return (
    <View style={styles.creatorRow}>
      <Pressable
        style={styles.creatorIdentity}
        onPress={() => router.push(isMe ? '/(tabs)/profile' : `/creator/${creator.id}`)}>
        <Avatar uri={creator.avatar} name={creator.name} size={40} />
        <View style={styles.creatorCopy}>
          <Text style={styles.creatorName} numberOfLines={1}>
            {creator.name}
          </Text>
          <Text style={styles.creatorHandle} numberOfLines={1}>
            {creator.handle}
          </Text>
        </View>
      </Pressable>
      {isMe ? null : (
        <FollowButton active={following.includes(creator.id)} onPress={() => toggleFollow(creator.id)} />
      )}
    </View>
  );
}

export function ProjectActions({ projectId }: { projectId: string }) {
  const { projects, saved, toggleLike, toggleSave, toggleRepost, creators } = useApp();
  const project = projects.find((item) => item.id === projectId);
  const [open, setOpen] = useState(false);
  if (!project) return null;

  const share = () => {
    const creator = creators.find((item) => item.id === project.creatorId);
    void Share.share({
      message: `${project.title} — ${creator?.name ?? 'Creator’s'} sur Creator's`,
    });
  };

  return (
    <>
      <View style={styles.actions}>
        <Action
          icon={project.liked ? 'heart' : 'heart-outline'}
          label="J’aime"
          count={project.likes}
          active={project.liked}
          onPress={() => toggleLike(project.id)}
        />
        <Action
          icon="chatbubble-outline"
          label="Commentaires"
          count={project.comments.length}
          onPress={() => setOpen(true)}
        />
        <Action icon="share-outline" label="Partager" onPress={share} />
        <Action
          icon="repeat"
          label="Republier"
          count={project.reposts}
          active={project.reposted}
          onPress={() => toggleRepost(project.id)}
        />
        <Action
          icon={saved.includes(project.id) ? 'bookmark' : 'bookmark-outline'}
          label="Enregistrer"
          active={saved.includes(project.id)}
          onPress={() => toggleSave(project.id)}
        />
      </View>
      <CommentsSheet projectId={project.id} visible={open} onClose={() => setOpen(false)} />
    </>
  );
}

function Action({
  icon,
  label,
  count,
  active,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  count?: number;
  active?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.action}>
      <Ionicons name={icon} size={22} color={active ? colors.primaryDeep : colors.textBody} />
      {count != null ? <Text style={[styles.actionCount, active && styles.actionCountOn]}>{formatCount(count)}</Text> : null}
    </Pressable>
  );
}

export function CommentsSheet({
  projectId,
  visible,
  onClose,
}: {
  projectId: string;
  visible: boolean;
  onClose: () => void;
}) {
  const { projects, creators, addComment } = useApp();
  const insets = useSafeAreaInsets();
  const [text, setText] = useState('');
  const project = projects.find((item) => item.id === projectId);
  if (!project) return null;

  const send = () => {
    const value = text.trim();
    if (!value) return;
    addComment(project.id, value);
    setText('');
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <View style={styles.handle} />
        <Text style={styles.sheetTitle}>Commentaires · {project.comments.length}</Text>
        <FlatList
          data={project.comments}
          keyExtractor={(item) => item.id}
          style={styles.commentList}
          contentContainerStyle={project.comments.length === 0 ? styles.emptyComments : undefined}
          ListEmptyComponent={<Text style={styles.empty}>Sois le premier à réagir.</Text>}
          renderItem={({ item }) => {
            const author = creators.find((creator) => creator.id === item.authorId);
            return (
              <View style={styles.comment}>
                <Avatar uri={author?.avatar} name={author?.name ?? 'Membre'} size={32} />
                <View style={styles.commentBody}>
                  <Text style={styles.commentAuthor}>
                    {author?.name ?? 'Membre'} <Text style={styles.commentTime}>{item.time}</Text>
                  </Text>
                  <Text style={styles.commentText}>{item.text}</Text>
                </View>
              </View>
            );
          }}
        />
        <View style={styles.composer}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Écrire un commentaire"
            placeholderTextColor={colors.placeholder}
            style={styles.composerInput}
            maxLength={400}
          />
          <Pressable accessibilityRole="button" accessibilityLabel="Envoyer" onPress={send} hitSlop={8}>
            <Ionicons name="send" size={20} color={text.trim() ? colors.primaryDeep : colors.placeholder} />
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primarySoft,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    color: colors.primaryDeep,
    fontSize: 12,
    fontWeight: '600',
  },
  creatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  creatorIdentity: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  creatorCopy: {
    flex: 1,
  },
  creatorName: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  creatorHandle: {
    ...type.caption,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    minHeight: 36,
  },
  actionCount: {
    fontSize: 13,
    color: colors.textBody,
    fontWeight: '500',
  },
  actionCountOn: {
    color: colors.primaryDeep,
  },
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
  },
  sheet: {
    height: '68%',
    backgroundColor: colors.white,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: space.xl,
    paddingTop: 10,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginBottom: 10,
  },
  sheetTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  commentList: {
    flex: 1,
  },
  emptyComments: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  empty: {
    textAlign: 'center',
    color: colors.textMuted,
  },
  comment: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  commentBody: {
    flex: 1,
    gap: 2,
  },
  commentAuthor: {
    fontWeight: '600',
    color: colors.text,
    fontSize: 14,
  },
  commentTime: {
    fontWeight: '400',
    color: colors.placeholder,
  },
  commentText: {
    ...type.body,
    fontSize: 14,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    minHeight: 46,
    marginTop: 8,
  },
  composerInput: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    paddingVertical: 10,
  },
});

export function Cover({ uri, height, width }: { uri: string; height: number; width?: number }) {
  return (
    <Image
      source={{ uri }}
      style={{ width: width ?? '100%', height, borderRadius: width ? 12 : 0 }}
      contentFit="cover"
      transition={200}
    />
  );
}
