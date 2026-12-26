import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LEARN_NOW_COURSES } from '../data/courses';
import { useLearning } from '../store/learning';
import type { AppTheme } from '../theme';
import type { RootStackParams } from '../types';

export function LearnTabScreen({ theme }: { theme: AppTheme }) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>();
  const { enrolled, progressByCourse, setCourseProgress, setActiveTab } = useLearning();
  const activeCourses = LEARN_NOW_COURSES.filter((c) => enrolled.includes(c.id));

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg }]}>
      <View style={styles.topBar}>
        <Pressable accessibilityLabel="Open Settings" onPress={() => navigation.navigate('Settings')}>
          <Ionicons name="settings-outline" size={26} color={theme.text} />
        </Pressable>
      </View>

      {activeCourses.length === 0 ? (
        <View style={styles.emptyWrap}>
          <View style={[styles.emptyArtwork, { backgroundColor: theme.pillActive }]}>
            <Ionicons name="book-outline" size={56} color={theme.text} />
          </View>
          <Text style={[styles.emptyTitle, { color: theme.text }]}>
            Enroll in a course to view your progress
          </Text>
          <Text style={[styles.emptySub, { color: theme.textMuted }]}>
            Start by enrolling in a course and learn something new.
          </Text>
          <Pressable
            onPress={() => setActiveTab('Explore')}
            style={[styles.cta, { backgroundColor: theme.primary }]}
          >
            <Text style={styles.ctaText}>Explore courses</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.list}>
          <Text style={[styles.heading, { color: theme.text }]}>My Learning</Text>
          {activeCourses.map((course) => {
            const pct = progressByCourse[course.id] ?? 0;
            return (
              <View key={course.id} style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <Text style={[styles.courseTitle, { color: theme.text }]}>{course.title}</Text>
                <Text style={[styles.meta, { color: theme.textMuted }]}>
                  {course.provider} · {pct}% complete
                </Text>
                <View style={[styles.track, { backgroundColor: theme.surfaceAlt }]}>
                  <View style={[styles.fill, { width: `${pct}%`, backgroundColor: theme.primary }]} />
                </View>
                <View style={styles.actions}>
                  <Pressable
                    onPress={() => setCourseProgress(course.id, pct + 25)}
                    style={[styles.smallBtn, { backgroundColor: theme.pillActive }]}
                  >
                    <Text style={[styles.smallBtnText, { color: theme.primary }]}>+25% Progress</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => navigation.navigate('Course', { course })}
                    style={[styles.smallBtn, { backgroundColor: theme.primary }]}
                  >
                    <Text style={styles.smallBtnTextWhite}>Open Course</Text>
                  </Pressable>
                </View>
              </View>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  topBar: { flexDirection: 'row', justifyContent: 'flex-end', paddingHorizontal: 18, paddingTop: 14 },
  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28, gap: 14 },
  emptyArtwork: { width: 112, height: 92, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontSize: 22, fontWeight: '700', textAlign: 'center' },
  emptySub: { fontSize: 15, textAlign: 'center', lineHeight: 22 },
  cta: { marginTop: 8, height: 48, paddingHorizontal: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  list: { padding: 18, gap: 14 },
  heading: { fontSize: 28, fontWeight: '700' },
  card: { borderWidth: 1, borderRadius: 14, padding: 16, gap: 10 },
  courseTitle: { fontSize: 17, fontWeight: '700' },
  meta: { fontSize: 13 },
  track: { height: 8, borderRadius: 4, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 4 },
  smallBtn: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 8 },
  smallBtnText: { fontWeight: '700', fontSize: 13 },
  smallBtnTextWhite: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
});
