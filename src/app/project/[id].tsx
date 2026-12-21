import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { RichText } from '@/lib/rich-text';
import { Cover, CreatorRow, ProjectActions, TypeBadge } from '@/components/social';
import { StackHeader } from '@/components/stack-header';
import { colors, radius, space } from '@/constants/theme';
import { ME_ID } from '@/data/mockData';
import { useApp } from '@/state/app-state';

export default function ProjectScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { projects, ensureConversation } = useApp();
  const insets = useSafeAreaInsets();
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return (
      <View style={styles.missing}>
        <StackHeader title="Projet" />
        <Text style={styles.missingText}>Ce projet n’est plus disponible.</Text>
      </View>
    );
  }

  const mine = project.creatorId === ME_ID;

  return (
    <View style={styles.screen}>
      <StackHeader title="Projet" />
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}>
        <Cover uri={project.gallery[0] ?? project.cover} height={320} />
        <View style={styles.body}>
          <TypeBadge label={project.type} />
          <Text style={styles.title}>{project.title}</Text>
          <Text style={styles.summary}>{project.summary}</Text>
          <CreatorRow creatorId={project.creatorId} />
          <ProjectActions projectId={project.id} />
          {project.gallery.length > 1 ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.gallery}>
              {project.gallery.map((uri) => (
                <Cover key={uri} uri={uri} height={140} width={210} />
              ))}
            </ScrollView>
          ) : null}
          <RichText value={project.body} />
          <View style={styles.tags}>
            {project.tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>#{tag}</Text>
              </View>
            ))}
          </View>
          {project.website ? <Text style={styles.website}>{project.website}</Text> : null}
          {mine ? (
            <Text style={styles.mine}>C’est ton projet. Les retours arrivent dans Messages.</Text>
          ) : (
            <Button
              label="Proposer une collab"
              onPress={() => {
                ensureConversation(project.creatorId, true);
                router.push(`/chat/${project.creatorId}?intent=collab`);
              }}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  body: {
    padding: space.xl,
    gap: 14,
  },
  title: {
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '700',
    letterSpacing: -0.6,
    color: colors.text,
  },
  summary: {
    fontSize: 16,
    lineHeight: 23,
    color: colors.textMuted,
  },
  gallery: {
    gap: 10,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: colors.backgroundMuted,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  tagText: {
    color: colors.textBody,
    fontSize: 13,
  },
  website: {
    color: colors.primaryDeep,
    fontWeight: '600',
  },
  mine: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 20,
  },
  missing: {
    flex: 1,
    backgroundColor: colors.background,
  },
  missingText: {
    textAlign: 'center',
    marginTop: 40,
    color: colors.textMuted,
  },
});
