import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/avatar';
import { TypeBadge } from '@/components/social';
import { formatCount } from '@/lib/text';
import { ME_ID } from '@/data/mockData';
import { colors, radius, space } from '@/constants/theme';
import type { Creator, Project } from '@/types';

export function RolePill({ role }: { role: Creator['role'] }) {
  if (role === 'creator') {
    return (
      <LinearGradient
        colors={[colors.gradientStart, colors.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.creatorPill}>
        <Ionicons name="rocket-outline" size={12} color={colors.white} />
        <Text style={styles.creatorPillText}>Creator</Text>
      </LinearGradient>
    );
  }
  return (
    <View style={styles.userPill}>
      <Text style={styles.userPillText}>Utilisateur</Text>
    </View>
  );
}

export function ProfileHero({ creator, projectCount }: { creator: Creator; projectCount: number }) {
  return (
    <View>
      <Image source={{ uri: creator.banner }} style={styles.banner} contentFit="cover" />
      <View style={styles.identity}>
        <View style={styles.avatarRing}>
          <Avatar uri={creator.avatar} name={creator.name} size={84} />
        </View>
        <View style={styles.identityCopy}>
          <Text style={styles.name}>{creator.name}</Text>
          <Text style={styles.handle}>{creator.handle}</Text>
          <RolePill role={creator.role} />
        </View>
      </View>
      <Text style={styles.bio}>{creator.bio}</Text>
      <Text style={styles.location}>{creator.location}</Text>
      <View style={styles.stats}>
        <Stat value={formatCount(creator.followers)} label="abonnés" />
        <Stat value={String(projectCount)} label="projets" />
      </View>
    </View>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export function ProjectTile({ project }: { project: Project }) {
  const mine = project.creatorId === ME_ID;
  return (
    <Pressable style={styles.tile} onPress={() => router.push(`/project/${project.id}`)}>
      <Image source={{ uri: project.cover }} style={styles.tileImage} contentFit="cover" />
      <View style={styles.tileBody}>
        <TypeBadge label={project.type} />
        <Text style={styles.tileTitle} numberOfLines={2}>
          {project.title}
        </Text>
        <Text style={styles.tileSummary} numberOfLines={2}>
          {project.summary}
        </Text>
        {mine ? null : <Text style={styles.tileMeta}>{formatCount(project.likes)} j’aime</Text>}
      </View>
    </Pressable>
  );
}

export function EmptyPane({ title, body }: { title: string; body: string }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyBody}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    height: 148,
    borderRadius: radius.lg,
    backgroundColor: colors.backgroundMuted,
  },
  avatarRing: {
    borderWidth: 3,
    borderColor: colors.white,
    borderRadius: 48,
    backgroundColor: colors.white,
  },
  identity: {
    flexDirection: 'row',
    gap: 14,
    marginTop: -28,
    paddingHorizontal: 8,
    alignItems: 'flex-end',
  },
  identityCopy: {
    flex: 1,
    gap: 2,
    paddingBottom: 2,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.4,
    color: colors.text,
  },
  handle: {
    color: colors.textMuted,
    fontSize: 14,
  },
  creatorPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 4,
  },
  creatorPillText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  userPill: {
    alignSelf: 'flex-start',
    marginTop: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.backgroundMuted,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  userPillText: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  bio: {
    marginTop: 16,
    fontSize: 15,
    lineHeight: 22,
    color: colors.textBody,
  },
  location: {
    marginTop: 6,
    color: colors.textMuted,
    fontSize: 13,
  },
  stats: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 16,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  statLabel: {
    fontSize: 13,
    color: colors.textMuted,
  },
  tile: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  tileImage: {
    height: 160,
    backgroundColor: colors.backgroundMuted,
  },
  tileBody: {
    padding: space.lg,
    gap: 8,
  },
  tileTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -0.2,
  },
  tileSummary: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textMuted,
  },
  tileMeta: {
    fontSize: 12,
    color: colors.placeholder,
  },
  empty: {
    paddingVertical: 28,
    gap: 6,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  emptyBody: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textMuted,
  },
});
