import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LEARN_NOW_COURSES } from '../data/courses';
import { useLearning } from '../store/learning';
import { LIGHT_THEME, type AppTheme } from '../theme';
import type { Course, RootStackParams } from '../types';

type CourseRouteProp = RouteProp<RootStackParams, 'Course'>;

const COURSE_TESTIMONIALS = [
  {
    name: 'Bilal Ahmed',
    role: 'Senior Software Engineer',
    rating: '5.0',
    quote:
      'The weekly breakdown and practical labs made it easy to apply every concept straight to our production codebase.',
  },
  {
    name: 'Hina Siddiqui',
    role: 'Product Manager',
    rating: '4.9',
    quote:
      'Clear structure, zero fluff, and realistic trade-offs. I finished the modules over two weekends and felt immediately sharper.',
  },
  {
    name: 'Omar Farooq',
    role: 'Full-Stack Developer',
    rating: '5.0',
    quote:
      'Having concise lectures paired with concrete outcomes gave me the confidence to ship our new architecture on schedule.',
  },
];

const COURSE_FAQS = [
  {
    q: 'Do I need prior experience before enrolling?',
    a: 'Check the Level badge at the top of the page. Beginners can start with foundational weeks, while intermediate tracks assume basic familiarity with the core tools listed above.',
  },
  {
    q: 'How long do I have access to the course materials?',
    a: 'Once enrolled, you get ongoing access to the syllabus structure, notes, and future curriculum updates on both desktop and mobile.',
  },
  {
    q: 'Are projects and quizzes included?',
    a: 'Yes. Each track includes hands-on labs, structured weekly modules, and review checkpoints so you can verify your understanding as you go.',
  },
  {
    q: 'Can I switch between courses or browse the full catalog anytime?',
    a: 'Yes—use the back button or Explore tab to browse other tracks, filter by rating or price, and compare syllabi.',
  },
];

export function CourseDetailScreen({ theme = LIGHT_THEME }: { theme?: AppTheme }) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>();
  const route = useRoute<CourseRouteProp>();
  const language = useLearning((s) => s.language);

  const course: Course = route.params?.course ?? LEARN_NOW_COURSES[0];
  const firstLesson = course.curriculum?.[0]?.lessons?.[0];

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const totalLectures = useMemo(
    () =>
      (course.curriculum ?? []).reduce(
        (sum, week) => sum + (week.lessons?.length ?? 0),
        0
      ),
    [course.curriculum]
  );

  const otherCourses = useMemo(
    () => LEARN_NOW_COURSES.filter((c) => c.id !== course.id).slice(0, 3),
    [course.id]
  );

  const displayLanguage = language === 'ur-en' ? 'Urdu / English' : course.language ?? 'English';

  const includes = [
    `Structured cohort pacing (${course.durationLabel})`,
    `HD video lectures with transcripts (${totalLectures} lectures)`,
    'Timestamped notes saved to your device',
    'Timed interactive quizzes with review mode',
    'Certificate of completion & lifetime updates',
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <View
        style={[
          styles.header,
          { borderBottomColor: theme.border, backgroundColor: theme.surface },
        ]}
      >
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={22} color={theme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]} numberOfLines={1}>
          {course.title}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Category & Badges */}
        <View style={styles.badgeRow}>
          <View style={[styles.categoryChip, { backgroundColor: theme.surfaceAlt, borderColor: theme.border }]}>
            <Text style={[styles.categoryText, { color: theme.textMuted }]}>
              {course.category} · {course.subfield}
            </Text>
          </View>
          {course.isBestSeller && (
            <View style={[styles.badge, { backgroundColor: theme.primary }]}>
              <Text style={[styles.badgeText, { color: theme.primaryText }]}>Bestseller</Text>
            </View>
          )}
          {course.isTrending && (
            <View style={[styles.badge, { backgroundColor: theme.surfaceAlt, borderColor: theme.primary, borderWidth: 1 }]}>
              <Text style={[styles.badgeText, { color: theme.primary }]}>Trending</Text>
            </View>
          )}
        </View>

        {/* Title & Description */}
        <Text style={[styles.title, { color: theme.text }]}>{course.title}</Text>
        <Text style={[styles.subtitle, { color: theme.textMuted }]}>{course.subtitle}</Text>

        {/* At a glance stats */}
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={styles.metaGrid}>
            <View style={styles.metaItem}>
              <Ionicons name="star" size={15} color={theme.primary} />
              <Text style={[styles.metaText, { color: theme.text }]}>
                {course.rating} ({course.learners.toLocaleString()} learners)
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="person-outline" size={15} color={theme.textMuted} />
              <Text style={[styles.metaText, { color: theme.text }]}>{course.instructor}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="bar-chart-outline" size={15} color={theme.textMuted} />
              <Text style={[styles.metaText, { color: theme.text }]}>{course.level}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={15} color={theme.textMuted} />
              <Text style={[styles.metaText, { color: theme.text }]}>{course.durationLabel}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="calendar-outline" size={15} color={theme.textMuted} />
              <Text style={[styles.metaText, { color: theme.text }]}>{course.updatedLabel}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="globe-outline" size={15} color={theme.textMuted} />
              <Text style={[styles.metaText, { color: theme.text }]}>{displayLanguage}</Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.priceRow}>
            <Text style={[styles.price, { color: theme.text }]}>${course.price}</Text>
            <Text style={[styles.originalPrice, { color: theme.textMuted }]}>
              ${course.originalPrice}
            </Text>
          </View>

          <Pressable
            onPress={() => navigation.navigate('Lesson', { course, lesson: firstLesson })}
            style={[styles.ctaBtn, { backgroundColor: theme.primary }]}
          >
            <Ionicons name="play" size={18} color={theme.primaryText} />
            <Text style={[styles.ctaText, { color: theme.primaryText }]}>
              Enroll for free
            </Text>
          </Pressable>
        </View>

        {/* What you will learn */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>What you will learn</Text>
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          {(course.outcomes ?? []).map((item, idx) => (
            <View key={idx} style={styles.bulletRow}>
              <Ionicons name="checkmark-circle" size={18} color={theme.primary} />
              <Text style={[styles.bulletText, { color: theme.text }]}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Skills */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Skills</Text>
        <View style={styles.chipWrap}>
          {(course.skills ?? []).map((skill, idx) => (
            <View
              key={idx}
              style={[styles.chip, { backgroundColor: theme.surface, borderColor: theme.border }]}
            >
              <Text style={[styles.chipText, { color: theme.text }]}>{skill}</Text>
            </View>
          ))}
        </View>

        {/* Tools */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Tools</Text>
        <View style={styles.chipWrap}>
          {(course.tools ?? []).map((tool, idx) => (
            <View
              key={idx}
              style={[styles.chip, { backgroundColor: theme.surfaceAlt, borderColor: theme.border }]}
            >
              <Text style={[styles.chipText, { color: theme.text }]}>{tool}</Text>
            </View>
          ))}
        </View>

        {/* This course includes */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>This course includes</Text>
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          {includes.map((item, idx) => (
            <View key={idx} style={styles.bulletRow}>
              <Ionicons name="sparkles-outline" size={16} color={theme.primary} />
              <Text style={[styles.bulletText, { color: theme.text }]}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Weekly content */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Weekly content ({course.curriculum?.length ?? 0} weeks · {totalLectures} lectures)
        </Text>
        {(course.curriculum ?? []).map((week) => (
          <View
            key={week.week}
            style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}
          >
            <Text style={[styles.weekTitle, { color: theme.text }]}>
              Week {week.week}: {week.title}
            </Text>
            {(week.lessons ?? []).map((lesson) => (
              <Pressable
                key={lesson.id}
                onPress={() => navigation.navigate('Lesson', { course, lesson })}
                style={[styles.lessonRow, { borderTopColor: theme.border }]}
              >
                <Ionicons name="play-circle-outline" size={18} color={theme.primary} />
                <Text style={[styles.lessonTitle, { color: theme.text }]} numberOfLines={2}>
                  {lesson.title}
                </Text>
              </Pressable>
            ))}
          </View>
        ))}

        {/* Testimonials */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>What learners say</Text>
        {COURSE_TESTIMONIALS.map((t, idx) => (
          <View
            key={idx}
            style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}
          >
            <Text style={[styles.quoteText, { color: theme.text }]}>“{t.quote}”</Text>
            <View style={styles.testimonialFooter}>
              <Text style={[styles.testimonialAuthor, { color: theme.textMuted }]}>
                {t.name} · {t.role}
              </Text>
              <Text style={[styles.testimonialRating, { color: theme.primary }]}>
                ★ {t.rating}
              </Text>
            </View>
          </View>
        ))}

        {/* FAQs */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>FAQs</Text>
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          {COURSE_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <Pressable
                key={idx}
                onPress={() => setOpenFaq(isOpen ? null : idx)}
                style={[idx > 0 && { borderTopWidth: 1, borderTopColor: theme.border }, styles.faqItem]}
              >
                <View style={styles.faqHeader}>
                  <Text style={[styles.faqQ, { color: theme.text }]}>{faq.q}</Text>
                  <Ionicons
                    name={isOpen ? 'chevron-up' : 'chevron-down'}
                    size={18}
                    color={theme.textMuted}
                  />
                </View>
                {isOpen && (
                  <Text style={[styles.faqA, { color: theme.textMuted }]}>{faq.a}</Text>
                )}
              </Pressable>
            );
          })}
        </View>

        {/* Three other courses */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Other courses</Text>
        {otherCourses.map((other) => (
          <Pressable
            key={other.id}
            onPress={() => navigation.push('Course', { course: other })}
            style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}
          >
            <Text style={[styles.otherTitle, { color: theme.text }]}>{other.title}</Text>
            <Text style={[styles.otherMeta, { color: theme.textMuted }]}>
              {other.instructor} · {other.level} · {other.durationLabel} · ★ {other.rating}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backBtn: { padding: 4 },
  headerTitle: { flex: 1, fontSize: 17, fontWeight: '800' },
  content: { padding: 16, gap: 12, paddingBottom: 36 },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, alignItems: 'center' },
  categoryChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  categoryText: { fontSize: 11, fontWeight: '700' },
  badge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 999 },
  badgeText: { fontSize: 11, fontWeight: '800' },
  title: { fontSize: 24, fontWeight: '800', lineHeight: 30 },
  subtitle: { fontSize: 15, lineHeight: 22 },
  sectionTitle: { fontSize: 18, fontWeight: '800', marginTop: 8 },
  card: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 10 },
  metaGrid: { gap: 8 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  metaText: { fontSize: 13, fontWeight: '600' },
  divider: { height: 1, marginVertical: 2 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  price: { fontSize: 24, fontWeight: '800' },
  originalPrice: { fontSize: 15, textDecorationLine: 'line-through' },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 2,
  },
  ctaText: { fontSize: 15, fontWeight: '800' },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  bulletText: { flex: 1, fontSize: 14, lineHeight: 20 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipText: { fontSize: 13, fontWeight: '600' },
  weekTitle: { fontSize: 15, fontWeight: '800' },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderTopWidth: 1,
    paddingTop: 10,
  },
  lessonTitle: { flex: 1, fontSize: 13, fontWeight: '600', lineHeight: 18 },
  quoteText: { fontSize: 14, lineHeight: 20, fontStyle: 'italic' },
  testimonialFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  testimonialAuthor: { fontSize: 12, fontWeight: '600' },
  testimonialRating: { fontSize: 12, fontWeight: '800' },
  faqItem: { paddingVertical: 8, gap: 6 },
  faqHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  faqQ: { flex: 1, fontSize: 14, fontWeight: '700' },
  faqA: { fontSize: 13, lineHeight: 19 },
  otherTitle: { fontSize: 15, fontWeight: '800' },
  otherMeta: { fontSize: 12, fontWeight: '600' },
});