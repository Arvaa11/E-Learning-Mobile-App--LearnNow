import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from 'react-native';
import {
  COURSE_FAQS,
  COURSE_INCLUDES,
  COURSE_TESTIMONIALS,
  LEARN_NOW_COURSES,
} from '../data/courses';
import { useLearning } from '../store/learning';
import { LIGHT_THEME, type AppTheme } from '../theme';
import type { Course, RootStackParams } from '../types';

const HERO_IMAGE = require('../../assets/hero-image.jpeg');

const COURSE_IMAGES: Record<Course['imageKey'], ImageSourcePropType> = {
  ai: require('../../assets/courses/ai.jpg'),
  business: require('../../assets/courses/business.jpg'),
  data: require('../../assets/courses/data.jpg'),
  design: require('../../assets/courses/design.jpg'),
  react: require('../../assets/courses/react.jpg'),
  hero: HERO_IMAGE,
};

export function CourseScreen({ theme = LIGHT_THEME }: { theme?: AppTheme }) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>();
  const route = useRoute<RouteProp<RootStackParams, 'Course'>>();
  const course = route.params?.course ?? LEARN_NOW_COURSES[0];

  const [localEnrolled, setLocalEnrolled] = useState(false);

  // Safely reads enrolled course IDs / enroll action if present in your Zustand store
  const storeState = useLearning() as unknown as {
    enrolledIds?: string[];
    enrolledCourseIds?: string[];
    enrollCourse?: (id: string) => void;
    enroll?: (id: string) => void;
  };

  const isEnrolled =
    localEnrolled ||
    Boolean(storeState.enrolledIds?.includes(course.id)) ||
    Boolean(storeState.enrolledCourseIds?.includes(course.id));

  const handleEnroll = () => {
    setLocalEnrolled(true);
    storeState.enrollCourse?.(course.id);
    storeState.enroll?.(course.id);
  };

  const firstLesson = course.curriculum?.[0]?.lessons?.[0];

  const handleStartLearning = () => {
    navigation.navigate('Lesson', {
      course,
      lesson: firstLesson,
    } as never);
  };

  const otherCourses = useMemo(
    () => LEARN_NOW_COURSES.filter((c) => c.id !== course.id).slice(0, 3),
    [course.id],
  );

  const badges = [
    course.isBestSeller ? 'Bestseller' : null,
    course.isTrending ? 'Trending' : null,
  ].filter(Boolean) as string[];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.bg }}
      contentContainerStyle={styles.container}
    >
      <Image
        source={COURSE_IMAGES[course.imageKey] ?? HERO_IMAGE}
        style={styles.heroBanner}
        resizeMode="cover"
      />

      {/* Badges & Meta */}
      <View style={styles.badgeRow}>
        {badges.map((b) => (
          <View
            key={b}
            style={[styles.badge, { backgroundColor: theme.badgeBg }]}
          >
            <Text style={[styles.badgeText, { color: theme.badgeText }]}>{b}</Text>
          </View>
        ))}
        <Text style={[styles.metaChip, { color: theme.textMuted }]}>
          {course.category} · {course.level}
        </Text>
      </View>

      <Text style={[styles.title, { color: theme.text }]}>{course.title}</Text>
      <Text style={[styles.subtitle, { color: theme.textMuted }]}>{course.subtitle}</Text>

      {/* Price & Enroll / Start Learning CTA */}
      <View
        style={[
          styles.ctaCard,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <View style={styles.priceRow}>
          <Text style={[styles.price, { color: theme.text }]}>${course.price}</Text>
          {course.originalPrice ? (
            <Text style={[styles.oldPrice, { color: theme.textMuted }]}>
              ${course.originalPrice}
            </Text>
          ) : null}
          <Text style={[styles.rating, { color: theme.star }]}>
            ★ {course.reviewCountLabel || course.rating}
          </Text>
        </View>

        {isEnrolled ? (
          <Pressable
            onPress={handleStartLearning}
            style={[styles.primaryBtn, { backgroundColor: theme.primary }]}
          >
            <Ionicons name="play" size={18} color={theme.primaryText} />
            <Text style={[styles.primaryBtnText, { color: theme.primaryText }]}>
              Start Learning
            </Text>
          </Pressable>
        ) : (
          <Pressable
            onPress={handleEnroll}
            style={[styles.primaryBtn, { backgroundColor: theme.primary }]}
          >
            <Ionicons name="checkmark-circle-outline" size={18} color={theme.primaryText} />
            <Text style={[styles.primaryBtnText, { color: theme.primaryText }]}>
              Enroll Now
            </Text>
          </Pressable>
        )}
      </View>

      {/* At a glance */}
      <View
        style={[
          styles.infoBox,
          { backgroundColor: theme.surfaceAlt, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.infoLine, { color: theme.text }]}>
          Instructor: <Text style={styles.bold}>{course.instructor}</Text>
        </Text>
        <Text style={[styles.infoLine, { color: theme.text }]}>
          Duration: <Text style={styles.bold}>{course.durationLabel}</Text> · Learners:{' '}
          <Text style={styles.bold}>{course.learners.toLocaleString()}</Text>
        </Text>
        <Text style={[styles.infoLine, { color: theme.textMuted }]}>
          {course.updatedLabel || 'Updated 2026'} · Language: {course.language || 'English'}
        </Text>
      </View>

      {/* What you will learn */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>What you will learn</Text>
      {(course.outcomes ?? []).map((item, idx) => (
        <View key={idx} style={styles.bulletRow}>
          <Ionicons name="checkmark" size={17} color={theme.primary} />
          <Text style={[styles.bulletText, { color: theme.text }]}>{item}</Text>
        </View>
      ))}

      {/* Skills & Tools */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Skills</Text>
      <View style={styles.chipWrap}>
        {(course.skills ?? []).map((skill) => (
          <View
            key={skill}
            style={[
              styles.chip,
              { backgroundColor: theme.pillActive, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.chipText, { color: theme.text }]}>{skill}</Text>
          </View>
        ))}
      </View>

      <Text style={[styles.sectionTitle, { color: theme.text }]}>Tools</Text>
      <View style={styles.chipWrap}>
        {(course.tools ?? []).map((tool) => (
          <View
            key={tool}
            style={[
              styles.chip,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.chipText, { color: theme.textMuted }]}>{tool}</Text>
          </View>
        ))}
      </View>

      {/* Weekly curriculum */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Weekly curriculum</Text>
      {(course.curriculum ?? []).map((mod) => (
        <View
          key={mod.week}
          style={[
            styles.weekCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.weekTitle, { color: theme.text }]}>
            Week {mod.week}: {mod.title}
          </Text>
          {mod.lessons.map((lesson) => (
            <Pressable
              key={lesson.id}
              onPress={() =>
                navigation.navigate('Lesson', { course, lesson } as never)
              }
              style={styles.lessonRow}
            >
              <Ionicons name="play-circle-outline" size={18} color={theme.primary} />
              <Text style={[styles.lessonText, { color: theme.text }]} numberOfLines={2}>
                {lesson.title}
              </Text>
            </Pressable>
          ))}
        </View>
      ))}

      {/* This course includes */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>This course includes</Text>
      {COURSE_INCLUDES.map((inc) => (
        <View key={inc} style={styles.bulletRow}>
          <Ionicons name="sparkles-outline" size={16} color={theme.primary} />
          <Text style={[styles.bulletText, { color: theme.textMuted }]}>{inc}</Text>
        </View>
      ))}

      {/* Testimonials */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Student testimonials</Text>
      {COURSE_TESTIMONIALS.map((t) => (
        <View
          key={t.author}
          style={[
            styles.quoteCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.quoteText, { color: theme.text }]}>“{t.quote}”</Text>
          <Text style={[styles.quoteMeta, { color: theme.textMuted }]}>
            {t.author} · {t.role} · ★ {t.rating}
          </Text>
        </View>
      ))}

      {/* FAQs */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>FAQs</Text>
      {COURSE_FAQS.map((faq) => (
        <View
          key={faq.q}
          style={[
            styles.faqCard,
            { backgroundColor: theme.surfaceAlt, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.faqQ, { color: theme.text }]}>{faq.q}</Text>
          <Text style={[styles.faqA, { color: theme.textMuted }]}>{faq.a}</Text>
        </View>
      ))}

      {/* Three other courses */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>More courses to explore</Text>
      {otherCourses.map((other) => (
        <Pressable
          key={other.id}
          onPress={() => navigation.push('Course', { course: other } as never)}
          style={[
            styles.otherRow,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <Image
            source={COURSE_IMAGES[other.imageKey] ?? HERO_IMAGE}
            style={styles.otherThumb}
          />
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={[styles.otherTitle, { color: theme.text }]} numberOfLines={2}>
              {other.title}
            </Text>
            <Text style={[styles.otherMeta, { color: theme.textMuted }]}>
              {other.instructor} · ${other.price} · ★ {other.rating}
            </Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40, gap: 12 },
  heroBanner: { width: '100%', height: 190, borderRadius: 14 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  metaChip: { fontSize: 13, fontWeight: '600' },
  title: { fontSize: 24, fontWeight: '800', lineHeight: 30 },
  subtitle: { fontSize: 15, lineHeight: 22 },
  ctaCard: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    gap: 12,
  },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 10 },
  price: { fontSize: 26, fontWeight: '800' },
  oldPrice: { fontSize: 16, textDecorationLine: 'line-through' },
  rating: { fontSize: 14, fontWeight: '700', marginLeft: 'auto' },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
  },
  primaryBtnText: { fontSize: 16, fontWeight: '800' },
  infoBox: { borderWidth: 1, borderRadius: 12, padding: 12, gap: 4 },
  infoLine: { fontSize: 13 },
  bold: { fontWeight: '700' },
  sectionTitle: { fontSize: 19, fontWeight: '800', marginTop: 6 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  bulletText: { flex: 1, fontSize: 14, lineHeight: 20 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  chipText: { fontSize: 13, fontWeight: '600' },
  weekCard: { borderWidth: 1, borderRadius: 12, padding: 12, gap: 8 },
  weekTitle: { fontSize: 15, fontWeight: '700' },
  lessonRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 2 },
  lessonText: { flex: 1, fontSize: 14 },
  quoteCard: { borderWidth: 1, borderRadius: 12, padding: 12, gap: 4 },
  quoteText: { fontSize: 14, lineHeight: 20, fontStyle: 'italic' },
  quoteMeta: { fontSize: 12, fontWeight: '600' },
  faqCard: { borderWidth: 1, borderRadius: 12, padding: 12, gap: 4 },
  faqQ: { fontSize: 14, fontWeight: '700' },
  faqA: { fontSize: 13, lineHeight: 19 },
  otherRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderRadius: 12,
    padding: 10,
  },
  otherThumb: { width: 76, height: 56, borderRadius: 8 },
  otherTitle: { fontSize: 14, fontWeight: '700' },
  otherMeta: { fontSize: 12 },
});