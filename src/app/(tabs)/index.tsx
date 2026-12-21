import { router } from 'expo-router';
import { FlatList, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Logo } from '@/components/logo';
import { Cover, CreatorRow, ProjectActions, TypeBadge } from '@/components/social';
import { colors, radius, space } from '@/constants/theme';
import { useApp } from '@/state/app-state';
import type { Project } from '@/types';

export default function FeedScreen() {
  const { projects } = useApp();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const pageHeight = Math.max(560, height - insets.top - insets.bottom - 78);
  const ordered = [...projects].sort((a, b) => b.createdAt - a.createdAt);

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.top}>
        <Logo compact />
        <Text style={styles.scope}>Pour toi</Text>
      </View>
      <FlatList
        data={ordered}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        snapToInterval={pageHeight}
        decelerationRate="fast"
        disableIntervalMomentum
        getItemLayout={(_, index) => ({ length: pageHeight, offset: pageHeight * index, index })}
        renderItem={({ item }) => <FeedCard project={item} height={pageHeight} />}
      />
    </View>
  );
}

function FeedCard({ project, height }: { project: Project; height: number }) {
  return (
    <View style={[styles.page, { height }]}>
      <View style={styles.card}>
        <View>
          <Cover uri={project.cover} height={height * 0.42} />
          <View style={styles.badge}>
            <TypeBadge label={project.type} />
          </View>
        </View>
        <View style={styles.body}>
          <View style={styles.copy}>
            <Text style={styles.title} numberOfLines={2}>
              {project.title}
            </Text>
            <Text style={styles.summary} numberOfLines={3}>
              {project.summary}
            </Text>
            <CreatorRow creatorId={project.creatorId} />
          </View>
          <View style={styles.footer}>
            <ProjectActions projectId={project.id} />
            <Button label="Voir le projet" onPress={() => router.push(`/project/${project.id}`)} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.backgroundMuted,
  },
  top: {
    paddingHorizontal: space.xl,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  scope: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
  },
  page: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  card: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    overflow: 'hidden',
    shadowColor: '#111827',
    shadowOpacity: 0.06,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
  },
  badge: {
    position: 'absolute',
    left: 12,
    bottom: 12,
  },
  body: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
    gap: 12,
  },
  copy: {
    gap: 8,
  },
  title: {
    fontSize: 24,
    lineHeight: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.text,
  },
  summary: {
    fontSize: 15,
    lineHeight: 21,
    color: colors.textMuted,
  },
  footer: {
    gap: 8,
  },
});
