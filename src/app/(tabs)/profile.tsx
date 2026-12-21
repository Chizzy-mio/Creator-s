import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { EmptyPane, ProfileHero, ProjectTile } from '@/components/profile-view';
import { colors, space } from '@/constants/theme';
import { useApp } from '@/state/app-state';

const TABS = [
  { id: 'projects', label: 'Projets' },
  { id: 'saved', label: 'Enregistrés' },
  { id: 'reposts', label: 'Republications' },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function ProfileScreen() {
  const { me, projects, saved, signOut } = useApp();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<TabId>('projects');
  const mine = projects.filter((project) => project.creatorId === me.id);
  const savedProjects = projects.filter((project) => saved.includes(project.id));
  const reposts = projects.filter((project) => project.reposted);
  const visible = tab === 'projects' ? mine : tab === 'saved' ? savedProjects : reposts;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 28 }]}>
      <ProfileHero creator={me} projectCount={mine.length} />
      <View style={styles.actions}>
        <Button label="Modifier le profil" onPress={() => router.push('/edit-profile')} />
        <Pressable onPress={signOut} style={styles.logout}>
          <Text style={styles.logoutLabel}>Se déconnecter</Text>
        </Pressable>
      </View>
      <View style={styles.tabs}>
        {TABS.map((item) => {
          const active = tab === item.id;
          return (
            <Pressable key={item.id} onPress={() => setTab(item.id)} style={styles.tab}>
              <Text style={[styles.tabLabel, active && styles.tabLabelOn]}>{item.label}</Text>
              <View style={[styles.underline, active && styles.underlineOn]} />
            </Pressable>
          );
        })}
      </View>
      <View style={styles.list}>
        {visible.length === 0 ? (
          <EmptyPane
            title={tab === 'projects' ? 'Aucun projet pour le moment' : 'Rien ici'}
            body={
              tab === 'projects'
                ? 'Publie ton premier projet depuis l’onglet +.'
                : tab === 'saved'
                  ? 'Les projets que tu enregistres apparaissent ici.'
                  : 'Les projets que tu republies apparaissent ici.'
            }
          />
        ) : (
          visible.map((project) => <ProjectTile key={project.id} project={project} />)
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: space.xl,
    gap: 18,
  },
  actions: {
    gap: 8,
  },
  logout: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  logoutLabel: {
    color: colors.textMuted,
    fontWeight: '600',
  },
  tabs: {
    flexDirection: 'row',
    gap: 16,
  },
  tab: {
    gap: 8,
  },
  tabLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.placeholder,
  },
  tabLabelOn: {
    color: colors.text,
  },
  underline: {
    height: 2,
    borderRadius: 1,
    backgroundColor: 'transparent',
  },
  underlineOn: {
    backgroundColor: colors.primary,
  },
  list: {
    gap: 14,
  },
});
