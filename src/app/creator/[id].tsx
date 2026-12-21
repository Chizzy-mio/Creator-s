import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { FollowButton } from '@/components/follow-button';
import { EmptyPane, ProfileHero, ProjectTile } from '@/components/profile-view';
import { StackHeader } from '@/components/stack-header';
import { colors, space } from '@/constants/theme';
import { ME_ID } from '@/data/mockData';
import { useApp } from '@/state/app-state';

export default function CreatorScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { creators, projects, following, toggleFollow, ensureConversation } = useApp();
  const insets = useSafeAreaInsets();
  if (id === ME_ID) return <Redirect href="/(tabs)/profile" />;

  const creator = creators.find((item) => item.id === id);
  const owned = projects.filter((project) => project.creatorId === id);

  if (!creator) {
    return (
      <View style={styles.screen}>
        <StackHeader title="Profil" />
        <Text style={styles.missing}>Ce profil n’existe pas.</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <StackHeader title={creator.name} />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 28 }]}>
        <ProfileHero creator={creator} projectCount={owned.length} />
        <View style={styles.actions}>
          <FollowButton active={following.includes(creator.id)} onPress={() => toggleFollow(creator.id)} />
          <Button
            label="Envoyer un message"
            variant="ghost"
            onPress={() => {
              ensureConversation(creator.id);
              router.push(`/chat/${creator.id}`);
            }}
          />
          <Button
            label="Proposer une collab"
            onPress={() => {
              ensureConversation(creator.id, true);
              router.push(`/chat/${creator.id}?intent=collab`);
            }}
          />
        </View>
        <Text style={styles.section}>Projets</Text>
        {owned.length === 0 ? (
          <EmptyPane title="Aucun projet publié" body="Ce creator n’a pas encore partagé de projet." />
        ) : (
          owned.map((project) => <ProjectTile key={project.id} project={project} />)
        )}
      </ScrollView>
    </View>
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
  actions: {
    gap: 10,
  },
  section: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginTop: 4,
  },
  missing: {
    textAlign: 'center',
    marginTop: 32,
    color: colors.textMuted,
  },
});
