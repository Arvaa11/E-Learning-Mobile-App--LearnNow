import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useMemo, useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ImageSourcePropType,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LEARN_NOW_COURSES, TOPICS } from '../data/courses';
import type { AppTheme } from '../theme';
import type { Course, RootStackParams } from '../types';

const HERO_IMAGE = require('../../assets/hero-img.png');

const COURSE_IMAGES: Record<Course['imageKey'], ImageSourcePropType> = {
  ai: require('../../assets/courses/ai.jpg'),
  business: require('../../assets/courses/business.jpg'),
  data: require('../../assets/courses/data.jpg'),
  design: require('../../assets/courses/design.jpg'),
  react: require('../../assets/courses/react.jpg'),
  hero: HERO_IMAGE,
};

type CoursesPageState = {
  title: string;
  courses: Course[];
  initialQuery?: string;
} | null;

const SAFE_COURSES: Course[] = Array.isArray(LEARN_NOW_COURSES) ? LEARN_NOW_COURSES : [];
const SAFE_TOPICS = Array.isArray(TOPICS) ? TOPICS : [];

export function ExploreScreen({ theme }: { theme: AppTheme }) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>();
  const insets = useSafeAreaInsets();

  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [coursesPage, setCoursesPage] = useState<CoursesPageState>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const topCourses = useMemo(() => {
    const scoped = selectedTopic
      ? SAFE_COURSES.filter((c) => c.category === selectedTopic)
      : SAFE_COURSES;
    if (scoped.length >= 2) return scoped;
    const extras = SAFE_COURSES.filter((c) => !scoped.some((s) => s.id === c.id));
    return [...scoped, ...extras];
  }, [selectedTopic]);

  const certExams = useMemo(() => {
    const exams = SAFE_COURSES.filter((c) => c.isCertExam);
    const scoped = selectedTopic ? exams.filter((c) => c.category === selectedTopic) : exams;
    return scoped.length > 0 ? scoped : SAFE_COURSES;
  }, [selectedTopic]);

  const trendingSkills = useMemo(() => {
    const creds = SAFE_COURSES.filter((c) => c.isCredential || c.isTrending);
    const scoped = selectedTopic ? creds.filter((c) => c.category === selectedTopic) : creds;
    if (scoped.length >= 2) return scoped;
    if (creds.length >= 2) return creds;
    const extras = SAFE_COURSES.filter((c) => !scoped.some((s) => s.id === c.id));
    return [...scoped, ...extras];
  }, [selectedTopic]);

  const openCoursesPage = (title: string, courses: Course[], initialQuery = '') => {
    setSearchQuery(initialQuery);
    setCoursesPage({ title, courses, initialQuery });
  };

  const openCourseDetail = (course: Course) => {
    setCoursesPage(null);
    navigation.navigate('Course', { course });
  };

  const filteredModalCourses = useMemo(() => {
    if (!coursesPage) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return coursesPage.courses;

    return coursesPage.courses.filter((c) => {
      const skills = Array.isArray(c.skills) ? c.skills : [];
      const tools = Array.isArray(c.tools) ? c.tools : [];
      return (
        c.title.toLowerCase().includes(q) ||
        c.subtitle?.toLowerCase().includes(q) ||
        c.provider.toLowerCase().includes(q) ||
        c.instructor?.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        skills.some((s) => s.toLowerCase().includes(q)) ||
        tools.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [coursesPage, searchQuery]);

  const renderHorizontalCard = (course: Course, showSkills = false, isLast = false) => {
    const skills = Array.isArray(course.skills) ? course.skills : [];
    return (
      <Pressable
        key={course.id}
        onPress={() => openCoursesPage(course.title, SAFE_COURSES, course.title)}
        style={[
          styles.hCard,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
            marginRight: isLast ? 0 : 12,
          },
        ]}
      >
        <Image source={COURSE_IMAGES[course.imageKey] ?? HERO_IMAGE} style={styles.hThumb} />
        <Text style={[styles.cardTitle, { color: theme.text }]} numberOfLines={2}>
          {course.title}
        </Text>
        <Text style={[styles.cardMeta, { color: theme.textMuted }]} numberOfLines={1}>
          {showSkills && skills.length > 0 ? skills.slice(0, 2).join(' · ') : course.provider}
        </Text>
        <Text style={[styles.ratingText, { color: theme.star }]}>
          ★ {course.reviewCountLabel || course.rating}
        </Text>
      </Pressable>
    );
  };

  const renderRowCard = (course: Course) => {
    const skills = Array.isArray(course.skills) ? course.skills : [];
    return (
      <Pressable
        key={course.id}
        onPress={() => openCourseDetail(course)}
        style={[styles.courseRow, { backgroundColor: theme.surface, borderColor: theme.border }]}
      >
        <Image source={COURSE_IMAGES[course.imageKey] ?? HERO_IMAGE} style={styles.rowThumb} />
        <View style={styles.rowBody}>
          <Text style={[styles.cardTitle, { color: theme.text }]} numberOfLines={2}>
            {course.title}
          </Text>
          <Text style={[styles.cardMeta, { color: theme.textMuted }]} numberOfLines={1}>
            {course.provider} · {course.category}
          </Text>
          {skills.length > 0 && (
            <Text style={[styles.skillText, { color: theme.primary }]} numberOfLines={1}>
              {skills.slice(0, 3).join(' · ')}
            </Text>
          )}
          <View style={styles.rowFooter}>
            <Text style={[styles.ratingText, { color: theme.star }]}>
              ★ {course.reviewCountLabel || course.rating}
            </Text>
            <Text style={[styles.priceText, { color: theme.text }]}>
              {course.price === 0 ? 'Free' : `$${course.price}`}
            </Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
      </Pressable>
    );
  };

  return (
    <>
      <ScrollView
        style={{ flex: 1, backgroundColor: theme.bg }}
        contentContainerStyle={[styles.container, { paddingTop: Math.max(insets.top, 12) + 18 }]}
      >
        <Text style={[styles.screenTitle, { color: theme.text }]}>LearnNow</Text>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Topics</Text>
          <Pressable onPress={() => openCoursesPage('All Topics & Courses', SAFE_COURSES)}>
            <Text style={[styles.link, { color: theme.primary }]}>See All</Text>
          </Pressable>
        </View>

        <View style={styles.topicWrap}>
          {SAFE_TOPICS.slice(0, 3).map((t) => {
            const active = selectedTopic === t.label;
            const topicCourses = SAFE_COURSES.filter((c) => c.category === t.label);
            return (
              <Pressable
                key={t.id}
                onPress={() => {
                  setSelectedTopic(t.label);
                  openCoursesPage(
                    `${t.label} Courses`,
                    topicCourses.length > 0 ? topicCourses : SAFE_COURSES,
                  );
                }}
                style={[
                  styles.topicChip,
                  {
                    backgroundColor: active ? theme.pillActive : theme.surface,
                    borderColor: active ? theme.primary : theme.border,
                  },
                ]}
              >
                <Ionicons name={t.icon as any} size={18} color={active ? theme.primary : theme.text} />
                <Text
                  style={[styles.topicLabel, { color: active ? theme.primary : theme.text }]}
                  numberOfLines={1}
                >
                  {t.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          onPress={() => openCoursesPage('Career-Ready Cohorts', SAFE_COURSES)}
          style={[styles.centeredBannerWrap, { borderColor: theme.border, backgroundColor: theme.surface }]}
        >
          <Image
            source={HERO_IMAGE}
            style={styles.centeredBanner}
            resizeMode="cover"
            accessibilityLabel="Career-Ready Cohorts on LearnNow"
          />
        </Pressable>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Top courses</Text>
          <Pressable onPress={() => openCoursesPage('Top Courses', topCourses)}>
            <Text style={[styles.link, { color: theme.primary }]}>See All</Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          nestedScrollEnabled
          contentContainerStyle={styles.hRow}
        >
          {topCourses.map((course, idx) =>
            renderHorizontalCard(course, false, idx === topCourses.length - 1),
          )}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Prepare for Industry Certification Exams</Text>
          <Pressable onPress={() => openCoursesPage('Certification Exams', certExams)}>
            <Text style={[styles.link, { color: theme.primary }]}>See All</Text>
          </Pressable>
        </View>

        <View style={styles.certList}>
          {certExams.map((course) => renderRowCard(course))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Trending Skills</Text>
          <Pressable onPress={() => openCoursesPage('Trending Skills', trendingSkills)}>
            <Text style={[styles.link, { color: theme.primary }]}>See All</Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          nestedScrollEnabled
          contentContainerStyle={styles.hRow}
        >
          {trendingSkills.map((course, idx) =>
            renderHorizontalCard(course, true, idx === trendingSkills.length - 1),
          )}
        </ScrollView>
      </ScrollView>

      <Modal
        visible={coursesPage !== null}
        animationType="slide"
        onRequestClose={() => setCoursesPage(null)}
      >
        <SafeAreaView style={[styles.modalSafe, { backgroundColor: theme.bg }]}>
          <View style={[styles.modalHeader, { borderBottomColor: theme.border }]}>
            <Pressable
              onPress={() => setCoursesPage(null)}
              style={[styles.backBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
            >
              <Ionicons name="arrow-back" size={20} color={theme.text} />
            </Pressable>
            <Text style={[styles.modalTitle, { color: theme.text }]} numberOfLines={1}>
              {coursesPage?.title ?? 'Courses'}
            </Text>
          </View>

          <View style={[styles.searchBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Ionicons name="search-outline" size={18} color={theme.textMuted} />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search courses, skills, instructors..."
              placeholderTextColor={theme.textMuted}
              style={[styles.searchInput, { color: theme.text }]}
              autoCapitalize="none"
              autoCorrect={false}
            />
            {searchQuery.length > 0 && (
              <Pressable onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={18} color={theme.textMuted} />
              </Pressable>
            )}
          </View>

          <ScrollView contentContainerStyle={styles.modalList}>
            {filteredModalCourses.length === 0 ? (
              <Text style={[styles.emptyText, { color: theme.textMuted }]}>
                No courses match &ldquo;{searchQuery}&rdquo;.
              </Text>
            ) : (
              filteredModalCourses.map((course) => renderRowCard(course))
            )}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 18, paddingBottom: 36, gap: 14 },
  screenTitle: { fontSize: 30, fontWeight: '800', letterSpacing: -0.4 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  sectionTitle: { fontSize: 20, fontWeight: '700', flex: 1, paddingRight: 8 },
  link: { fontSize: 15, fontWeight: '600' },
  topicWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  topicChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  topicLabel: { fontSize: 14, fontWeight: '600' },
  centeredBannerWrap: {
    width: '100%',
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    marginVertical: 4,
    padding: 0,
  },
  centeredBanner: {
    width: '100%',
    height: 176,
    borderRadius: 14,
  },
  hRow: { paddingVertical: 4, paddingRight: 12 },
  hCard: { width: 220, borderRadius: 14, borderWidth: 1, padding: 10, gap: 6 },
  certList: { gap: 10 },
  hThumb: { width: '100%', height: 112, borderRadius: 10 },
  cardTitle: { fontSize: 15, fontWeight: '700', lineHeight: 20 },
  cardMeta: { fontSize: 13 },
  skillText: { fontSize: 12, fontWeight: '600' },
  ratingText: { fontSize: 13, fontWeight: '600' },
  priceText: { fontSize: 13, fontWeight: '700' },
  modalSafe: { flex: 1 },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: { fontSize: 19, fontWeight: '800', flex: 1 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    margin: 16,
    marginBottom: 8,
    paddingHorizontal: 12,
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
  },
  searchInput: { flex: 1, fontSize: 15 },
  modalList: { paddingHorizontal: 16, paddingBottom: 32, gap: 10 },
  courseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  rowThumb: { width: 88, height: 70, borderRadius: 10 },
  rowBody: { flex: 1, gap: 3 },
  rowFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 2 },
  emptyText: { textAlign: 'center', marginTop: 36, fontSize: 15 },
});