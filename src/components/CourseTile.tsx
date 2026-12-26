import { Image, Pressable, Text, View, type ImageSourcePropType } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import type { Course } from '../types';
import { styles } from './ui';

const HERO_IMAGE = require('../../assets/hero-image.jpeg');

const images: Record<Course['imageKey'], ImageSourcePropType> = {
  ai: require('../../assets/courses/ai.jpg'),
  business: require('../../assets/courses/business.jpg'),
  data: require('../../assets/courses/data.jpg'),
  design: require('../../assets/courses/design.jpg'),
  react: require('../../assets/courses/react.jpg'),
  hero: HERO_IMAGE,
};

export function CourseImage({ course }: { course: Course }) {
  return <Image source={images[course.imageKey]} style={styles.picture} accessibilityLabel={course.title} />;
}

export function CourseTile({
  course,
  index,
  width,
  onPress,
}: {
  course: Course;
  index: number;
  width?: number;
  onPress: () => void;
}) {
  return (
    <Animated.View entering={FadeInDown.delay(index * 80)} style={[styles.tile, { width }]}>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={({ pressed }) => [styles.card, pressed && { transform: [{ scale: 0.97 }] }]}
      >
        <CourseImage course={course} />
        <View style={styles.body}>
          {course.isBestSeller && <Text style={styles.badge}>Bestseller</Text>}
          <Text style={styles.title} numberOfLines={2}>
            {course.title}
          </Text>
          <Text style={styles.meta}>{course.instructor}</Text>
          <Text style={styles.meta}>
            ★ {course.rating} · {course.learners.toLocaleString()} learners
          </Text>
          <Text style={styles.title}>
            ${course.price} <Text style={styles.old}>${course.originalPrice}</Text>
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}