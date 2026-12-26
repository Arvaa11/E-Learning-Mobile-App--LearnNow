import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CAREER_TRACKS, LEARN_NOW_COURSES } from '../data/courses';
import type { AppTheme } from '../theme';
import type { RootStackParams } from '../types';

export function CareerScreen({ theme }: { theme: AppTheme }) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.bg }} contentContainerStyle={styles.container}>
      <Text style={[styles.title, { color: theme.text }]}>Career</Text>
      <Text style={[styles.subtitle, { color: theme.textMuted }]}>
        Role roadmaps tailored for Arwa Mahmood — CS studies, Fiverr delivery & CodeAlpha frontend work.
      </Text>

      {CAREER_TRACKS.map((track) => (
        <View key={track.id} style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={styles.rowBetween}>
            <Text style={[styles.role, { color: theme.text }]}>{track.role}</Text>
            <View style={[styles.badge, { backgroundColor: theme.badgeBg }]}>
              <Text style={[styles.badgeText, { color: theme.badgeText }]}>{track.readiness}</Text>
            </View>
          </View>
          <Text style={[styles.meta, { color: theme.textMuted }]}>{track.subtitle}</Text>
          <Text style={[styles.deliverable, { color: theme.primary }]}>
            Portfolio anchor: {track.portfolioDeliverable}
          </Text>

          {track.milestones.map((m) => (
            <Text key={m} style={[styles.milestone, { color: theme.text }]}>
              • {m}
            </Text>
          ))}

          <View style={styles.chips}>
            {track.courseIds.map((id) => {
              const course = LEARN_NOW_COURSES.find((c) => c.id === id);
              if (!course) return null;
              return (
                <Pressable
                  key={id}
                  onPress={() => navigation.navigate('Course', { course })}
                  style={[styles.courseChip, { backgroundColor: theme.surfaceAlt, borderColor: theme.border }]}
                >
                  <Text style={[styles.chipText, { color: theme.text }]}>{course.title}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, paddingBottom: 32, gap: 14 },
  title: { fontSize: 30, fontWeight: '700', marginTop: 6 },
  subtitle: { fontSize: 15, lineHeight: 22 },
  card: { borderWidth: 1, borderRadius: 16, padding: 16, gap: 10 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  role: { fontSize: 18, fontWeight: '700', flex: 1 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  meta: { fontSize: 14 },
  deliverable: { fontSize: 13, fontWeight: '700' },
  milestone: { fontSize: 14, lineHeight: 20 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  courseChip: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6 },
  chipText: { fontSize: 12, fontWeight: '600' },
});
