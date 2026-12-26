import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useMemo } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from 'react-native';
import { LEARN_NOW_COURSES } from '../data/courses';
import { useLearning } from '../store/learning';
import { LIGHT_THEME, type AppTheme } from '../theme';
import type { Course, Lesson, RootStackParams } from '../types';

const HERO_IMAGE = require('../../assets/hero-image.jpeg');

const COURSE_IMAGES: Record<Course['imageKey'], ImageSourcePropType> = {
  ai: require('../../assets/courses/ai.jpg'),
  business: require('../../assets/courses/business.jpg'),
  data: require('../../assets/courses/data.jpg'),
  design: require('../../assets/courses/design.jpg'),
  react: require('../../assets/courses/react.jpg'),
  hero: HERO_IMAGE,
};

function getCourseLessons(course: Course): Lesson[] {
  const modules = Array.isArray(course.curriculum) ? course.curriculum : [];
  return modules.flatMap((mod) => (Array.isArray(mod?.lessons) ? mod.lessons : []));
}

export function LearnTabScreen({ theme = LIGHT_THEME }: { theme?: AppTheme }) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>();

  const store = useLearning() as unknown as {
    enrolledIds?: string[];
    completedLessonIds?: Record<string, boolean>;
    quizScores?: Record<string, { score?: number; passed?: boolean }>;
    setActiveTab?: (tab: 'Explore' | 'Learn' | 'Search' | 'Profile') => void;
  };

  const enrolledIds = Array.isArray(store.enrolledIds) ? store.enrolledIds : [];
  const completedLessonIds = store.completedLessonIds ?? {};
  const quizScores = store.quizScores ?? {};
  const primaryTextColor = (theme as AppTheme & { primaryText?: string }).primaryText ?? '#FFFFFF';

  const safeCourses = Array.isArray(LEARN_NOW_COURSES) ? LEARN_NOW_COURSES : [];

  const enrolledCourses = useMemo(() => {
    const active = safeCourses.filter((c) => enrolledIds.includes(c.id));
    return active.length > 0 ? active : safeCourses.slice(0, 2);
  }, [safeCourses, enrolledIds]);

  const overallStats = useMemo(() => {
    const allLessons = safeCourses.flatMap(getCourseLessons);
    const completedCount = allLessons.filter((l) => Boolean(completedLessonIds[l.id])).length;
    const scores = Object.values(quizScores).filter(
      (r): r is { score: number; passed?: boolean } => typeof r?.score === 'number',
    );
    const avgScore =
      scores.length > 0
        ? Math.round(scores.reduce((sum, r) => sum + r.score, 0) / scores.length)
        : 0;
    return { totalLessons: allLessons.length, completedCount, avgScore };
  }, [safeCourses, completedLessonIds, quizScores]);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.bg }}
      contentContainerStyle={styles.container}
    >
      <Text style={[styles.heading, { color: theme.text }]}>My Learning</Text>

      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.statValue, { color: theme.primary }]}>{enrolledCourses.length}</Text>
          <Text style={[styles.statLabel, { color: theme.textMuted }]}>Enrolled</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.statValue, { color: theme.primary }]}>
            {overallStats.completedCount}/{overallStats.totalLessons}
          </Text>
          <Text style={[styles.statLabel, { color: theme.textMuted }]}>Lessons Done</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.statValue, { color: theme.primary }]}>{overallStats.avgScore}%</Text>
          <Text style={[styles.statLabel, { color: theme.textMuted }]}>Avg Quiz</Text>
        </View>
      </View>

      {enrolledCourses.length === 0 ? (
        <View style={[styles.emptyCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.title, { color: theme.text }]}>No courses yet</Text>
          <Text style={[styles.meta, { color: theme.textMuted }]}>
            Enroll in a course from Explore to track lessons and quiz scores here.
          </Text>
        </View>
      ) : (
        enrolledCourses.map((course) => {
          const lessons = getCourseLessons(course);
          const doneCount = lessons.filter((l) => Boolean(completedLessonIds[l.id])).length;
          const pct = lessons.length > 0 ? Math.round((doneCount / lessons.length) * 100) : 0;

          const scoresForCourse = lessons
            .map((l) => quizScores[l.id]?.score)
            .filter((s): s is number => typeof s === 'number');
          const bestQuiz = scoresForCourse.length > 0 ? Math.max(...scoresForCourse) : null;
          const nextLesson = lessons.find((l) => !completedLessonIds[l.id]) ?? lessons[0];

          return (
            <View
              key={course.id}
              style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}
            >
              <View style={styles.cardTop}>
                <Image
                  source={COURSE_IMAGES[course.imageKey] ?? HERO_IMAGE}
                  style={styles.thumb}
                />
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={[styles.title, { color: theme.text }]} numberOfLines={2}>
                    {course.title}
                  </Text>
                  <Text style={[styles.meta, { color: theme.textMuted }]}>
                    {doneCount}/{lessons.length} lessons · {pct}% complete
                  </Text>
                  <Text style={[styles.quizBadge, { color: theme.primary }]}>
                    {bestQuiz !== null ? `Best Quiz: ${bestQuiz}%` : 'Quiz: Not attempted yet'}
                  </Text>
                </View>
              </View>

              <View style={[styles.track, { backgroundColor: theme.surfaceAlt }]}>
                <View style={[styles.fill, { width: `${pct}%`, backgroundColor: theme.primary }]} />
              </View>

              <Pressable
                onPress={() =>
                  navigation.navigate('Lesson', { course, lesson: nextLesson } as never)
                }
                style={[styles.cta, { backgroundColor: theme.primary }]}
              >
                <Ionicons name="play" size={16} color={primaryTextColor} />
                <Text style={[styles.ctaText, { color: primaryTextColor }]}>
                  {pct === 100 ? 'Review Course' : 'Continue Learning'}
                </Text>
              </Pressable>
            </View>
          );
        })
      )}

      <Pressable
        onPress={() => store.setActiveTab?.('Explore')}
        style={[styles.browseBtn, { borderColor: theme.border, backgroundColor: theme.surfaceAlt }]}
      >
        <Text style={[styles.browseText, { color: theme.text }]}>Browse More Courses</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 36, gap: 14 },
  heading: { fontSize: 28, fontWeight: '800' },
  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: { flex: 1, borderWidth: 1, borderRadius: 12, padding: 12, alignItems: 'center', gap: 2 },
  statValue: { fontSize: 20, fontWeight: '800' },
  statLabel: { fontSize: 12, fontWeight: '600' },
  emptyCard: { borderWidth: 1, borderRadius: 14, padding: 18, gap: 6 },
  card: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 12 },
  cardTop: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  thumb: { width: 84, height: 64, borderRadius: 10 },
  title: { fontSize: 16, fontWeight: '800' },
  meta: { fontSize: 13 },
  quizBadge: { fontSize: 12, fontWeight: '700' },
  track: { height: 8, borderRadius: 4, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4 },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 11,
    borderRadius: 10,
  },
  ctaText: { fontSize: 14, fontWeight: '800' },
  browseBtn: { borderWidth: 1, borderRadius: 12, paddingVertical: 13, alignItems: 'center' },
  browseText: { fontSize: 14, fontWeight: '700' },
});