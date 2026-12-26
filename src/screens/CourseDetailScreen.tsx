import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LEARN_NOW_COURSES } from '../data/courses';
import { LIGHT_THEME, type AppTheme } from '../theme';
import type { Course, RootStackParams } from '../types';

type CourseRouteProp = RouteProp<RootStackParams, 'Course'>;

export function CourseDetailScreen({ theme = LIGHT_THEME }: { theme?: AppTheme }) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>();
  const route = useRoute<CourseRouteProp>();

  const course: Course = route.params?.course ?? LEARN_NOW_COURSES[0];
  const firstLesson = course.curriculum?.[0]?.lessons?.[0];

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
        <Text style={[styles.subtitle, { color: theme.textMuted }]}>
          {course.subtitle}
        </Text>

        <Pressable
          onPress={() => navigation.navigate('Lesson', { course, lesson: firstLesson })}
          style={[styles.ctaBtn, { backgroundColor: theme.primary }]}
        >
          <Ionicons name="play" size={18} color={theme.primaryText} />
          <Text style={[styles.ctaText, { color: theme.primaryText }]}>
            Start Lesson
          </Text>
        </Pressable>

        {(course.outcomes ?? []).map((item, idx) => (
          <View
            key={idx}
            style={[
              styles.card,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.cardText, { color: theme.text }]}>{item}</Text>
          </View>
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
  content: { padding: 16, gap: 12 },
  subtitle: { fontSize: 15, lineHeight: 22 },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    marginVertical: 4,
  },
  ctaText: { fontSize: 15, fontWeight: '800' },
  card: { borderWidth: 1, borderRadius: 12, padding: 14 },
  cardText: { fontSize: 14, lineHeight: 20 },
});