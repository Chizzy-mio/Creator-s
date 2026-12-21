import { Linking, StyleSheet, Text, View } from 'react-native';

import { colors, type } from '@/constants/theme';

const TOKEN = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;

function Inline({ text, base }: { text: string; base: object }) {
  const parts = text.split(TOKEN).filter((part) => part.length > 0);
  return (
    <Text style={base}>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <Text key={index} style={styles.bold}>
              {part.slice(2, -2)}
            </Text>
          );
        }
        if (part.startsWith('*') && part.endsWith('*')) {
          return (
            <Text key={index} style={styles.italic}>
              {part.slice(1, -1)}
            </Text>
          );
        }
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          return (
            <Text
              key={index}
              style={styles.link}
              onPress={() => {
                if (/^https?:\/\//i.test(link[2])) void Linking.openURL(link[2]);
              }}>
              {link[1]}
            </Text>
          );
        }
        return <Text key={index}>{part}</Text>;
      })}
    </Text>
  );
}

export function RichText({ value }: { value: string }) {
  const lines = value.split('\n');
  return (
    <View style={styles.block}>
      {lines.map((line, index) => {
        if (!line.trim()) return <View key={index} style={styles.gap} />;
        if (line.startsWith('# ')) {
          return <Inline key={index} text={line.slice(2)} base={styles.heading} />;
        }
        if (line.startsWith('• ') || line.startsWith('- ')) {
          return (
            <View key={index} style={styles.listRow}>
              <Text style={styles.bullet}>•</Text>
              <View style={styles.listText}>
                <Inline text={line.slice(2)} base={styles.body} />
              </View>
            </View>
          );
        }
        return <Inline key={index} text={line} base={styles.body} />;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    gap: 8,
  },
  gap: {
    height: 4,
  },
  body: {
    ...type.body,
    color: colors.textBody,
  },
  heading: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    letterSpacing: -0.3,
    color: colors.text,
    marginTop: 4,
  },
  bold: {
    fontWeight: '700',
    color: colors.text,
  },
  italic: {
    fontStyle: 'italic',
  },
  link: {
    color: colors.primaryDeep,
    fontWeight: '600',
  },
  listRow: {
    flexDirection: 'row',
    gap: 8,
  },
  bullet: {
    ...type.body,
    color: colors.primaryDeep,
  },
  listText: {
    flex: 1,
  },
});
