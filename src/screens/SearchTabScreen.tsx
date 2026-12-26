import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ImageSourcePropType,
} from 'react-native';
import { LEARN_NOW_COURSES, TOPICS, filterAndSortCourses } from '../data/courses';
import { LIGHT_THEME, type AppTheme } from '../theme';
import type { Course, RootStackParams, SortOption } from '../types';

const HERO_IMAGE = require('../../assets/hero-image.jpeg');

const COURSE_IMAGES: Record<Course['imageKey'], ImageSourcePropType> = {
  ai: require('../../assets/courses/ai.jpg'),
  business: require('../../assets/courses/business.jpg'),
  data: require('../../assets/courses/data.jpg'),
  design: require('../../assets/courses/design.jpg'),
  react: require('../../assets/courses/react.jpg'),
  hero: HERO_IMAGE,
};

const SAFE_COURSES: Course[] = Array.isArray(LEARN_NOW_COURSES) ? LEARN_NOW_COURSES : [];
const SAFE_TOPICS = Array.isArray(TOPICS) ? TOPICS : [];

const SORT_OPTIONS: { key: SortOption; label: string }[] = [
  { key: 'popular', label: 'Popular' },
  { key: 'rating', label: 'Top Rated' },
  { key: 'price-asc', label: 'Price: Low' },
  { key: 'newest', label: 'Newest' },
];

export function SearchTabScreen({ theme = LIGHT_THEME }: { theme?: AppTheme }) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>();

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  const results = useMemo(() => {
    try {
      const normalized = SAFE_COURSES.map((c) => ({
        ...c,
        title: c.title ?? '',
        subtitle: c.subtitle ?? '',
        instructor: c.instructor ?? '',
        provider: c.provider ?? '',
        category: c.category ?? '',
        createdAt: c.createdAt ?? '',
        skills: Array.isArray(c.skills) ? c.skills : [],
        tools: Array.isArray(c.tools) ? c.tools : [],
      }));

      if (typeof filterAndSortCourses === 'function') {
        return (
          filterAndSortCourses(normalized, {
            query,
            category: selectedCategory,
            sortBy,
          }) ?? []
        );
      }

      const q = query.trim().toLowerCase();
      return normalized.filter((c) => {
        if (selectedCategory && c.category !== selectedCategory) return false;
        if (!q) return true;
        return (
          c.title.toLowerCase().includes(q) ||
          c.subtitle.toLowerCase().includes(q) ||
          c.instructor.toLowerCase().includes(q) ||
          c.skills.some((s) => s.toLowerCase().includes(q))
        );
      });
    } catch {
      return SAFE_COURSES;
    }
  }, [query, selectedCategory, sortBy]);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.bg }}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.heading, { color: theme.text }]}>Search</Text>

      {/* Search bar */}
      <View
        style={[
          styles.searchBox,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <Ionicons name="search-outline" size={18} color={theme.textMuted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search courses, skills, instructors..."
          placeholderTextColor={theme.textMuted}
          style={[styles.searchInput, { color: theme.text }]}
          autoCapitalize="none"
          autoCorrect={false}
        />
        {query.length > 0 && (
          <Pressable onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={18} color={theme.textMuted} />
          </Pressable>
        )}
      </View>

      {/* Category filters */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
        <Pressable
          onPress={() => setSelectedCategory(null)}
          style={[
            styles.chip,
            {
              backgroundColor: selectedCategory === null ? theme.pillActive : theme.surface,
              borderColor: selectedCategory === null ? theme.primary : theme.border,
            },
          ]}
        >
          <Text
            style={[
              styles.chipText,
              { color: selectedCategory === null ? theme.primary : theme.text },
            ]}
          >
            All
          </Text>
        </Pressable>

        {SAFE_TOPICS.map((t) => {
          const active = selectedCategory === t.label;
          return (
            <Pressable
              key={t.id}
              onPress={() => setSelectedCategory(active ? null : t.label)}
              style={[
                styles.chip,
                {
                  backgroundColor: active ? theme.pillActive : theme.surface,
                  borderColor: active ? theme.primary : theme.border,
                },
              ]}
            >
              <Text style={[styles.chipText, { color: active ? theme.primary : theme.text }]}>
                {t.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Sort pills */}
      <View style={styles.sortRow}>
        {SORT_OPTIONS.map((opt) => {
          const active = sortBy === opt.key;
          return (
            <Pressable
              key={opt.key}
              onPress={() => setSortBy(opt.key)}
              style={[
                styles.sortPill,
                {
                  backgroundColor: active ? theme.primary : theme.surfaceAlt,
                  borderColor: active ? theme.primary : theme.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.sortText,
                  { color: active ? theme.primaryText : theme.textMuted },
                ]}
              >
                {opt.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={[styles.countText, { color: theme.textMuted }]}>
        {results.length} {results.length === 1 ? 'course' : 'courses'} found
      </Text>

      {results.length === 0 ? (
        <View style={[styles.emptyCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.emptyTitle, { color: theme.text }]}>No matching courses</Text>
          <Text style={[styles.emptySub, { color: theme.textMuted }]}>
            Try clearing your search text or selecting another category.
          </Text>
        </View>
      ) : (
        results.map((course) => {
          const skills = Array.isArray(course.skills) ? course.skills : [];
          return (
            <Pressable
              key={course.id}
              onPress={() => navigation.navigate('Course', { course })}
              style={[
                styles.rowCard,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <Image
                source={COURSE_IMAGES[course.imageKey] ?? HERO_IMAGE}
                style={styles.thumb}
              />
              <View style={styles.rowBody}>
                <Text style={[styles.title, { color: theme.text }]} numberOfLines={2}>
                  {course.title}
                </Text>
                <Text style={[styles.meta, { color: theme.textMuted }]} numberOfLines={1}>
                  {course.instructor || course.provider} · {course.category}
                </Text>
                {skills.length > 0 && (
                  <Text style={[styles.skills, { color: theme.primary }]} numberOfLines={1}>
                    {skills.slice(0, 3).join(' · ')}
                  </Text>
                )}
                <View style={styles.footer}>
                  <Text style={[styles.rating, { color: theme.star }]}>
                    ★ {course.reviewCountLabel || course.rating}
                  </Text>
                  <Text style={[styles.price, { color: theme.text }]}>${course.price}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
            </Pressable>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 36, gap: 12 },
  heading: { fontSize: 28, fontWeight: '800', marginTop: 6 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
  },
  searchInput: { flex: 1, fontSize: 15 },
  chipRow: { gap: 8, paddingVertical: 2 },
  chip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
  chipText: { fontSize: 13, fontWeight: '700' },
  sortRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  sortPill: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 11, paddingVertical: 6 },
  sortText: { fontSize: 12, fontWeight: '700' },
  countText: { fontSize: 13, fontWeight: '600' },
  emptyCard: { borderWidth: 1, borderRadius: 14, padding: 20, alignItems: 'center', gap: 6 },
  emptyTitle: { fontSize: 16, fontWeight: '800' },
  emptySub: { fontSize: 13, textAlign: 'center' },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
  },
  thumb: { width: 88, height: 70, borderRadius: 10 },
  rowBody: { flex: 1, gap: 3 },
  title: { fontSize: 15, fontWeight: '700', lineHeight: 20 },
  meta: { fontSize: 12 },
  skills: { fontSize: 12, fontWeight: '600' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 },
  rating: { fontSize: 12, fontWeight: '700' },
  price: { fontSize: 14, fontWeight: '800' },
});