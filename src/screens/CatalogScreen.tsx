import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useState } from 'react'
import { ActivityIndicator, Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native'
import { CourseTile } from '../components/CourseTile'
import { styles } from '../components/ui'
import { useCourses } from '../hooks/useCourses'
import type { Course, RootStackParams } from '../types'

const sorts = {
  Popular: (a: Course, b: Course) => b.learners - a.learners,
  Newest: (a: Course, b: Course) => b.createdAt.localeCompare(a.createdAt),
  'Lowest price': (a: Course, b: Course) => a.price - b.price,
  'Top rated': (a: Course, b: Course) => b.rating - a.rating,
}

function Chips({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {options.map((o) => <Pressable key={o} accessibilityRole="button" accessibilityState={{ selected: o === value }} onPress={() => onChange(o)} style={[styles.chip, o === value && styles.chipOn]}><Text style={styles.title}>{o}</Text></Pressable>)}
    </ScrollView>
  )
}

export function CatalogScreen() {
  const home = useRoute().name === 'Home'
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>()
  const { courses, offline, loading, error } = useCourses()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState<keyof typeof sorts>('Popular')
  const shown = courses
    .filter((c) => (category === 'All' || c.category === category) && `${c.title} ${c.instructor} ${c.subfield}`.toLowerCase().includes(query.toLowerCase()))
    .sort(sorts[sort])
  const tile = (c: Course, i: number, width?: number) => <CourseTile key={c.id} course={c} index={i} width={width} onPress={() => navigation.navigate('Course', { course: c })} />
  const row = (title: string, list: Course[]) => (
    <View><Text style={styles.heading}>{title}</Text><ScrollView horizontal showsHorizontalScrollIndicator={false}>{list.map((c, i) => tile(c, i, 270))}</ScrollView></View>
  )

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.list} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
      {offline && <Text style={styles.banner}>You’re offline. Showing saved courses.</Text>}
      {error && <Text style={styles.banner}>Couldn’t refresh the courses.</Text>}
      {loading && <ActivityIndicator />}
      {home ? <>
        <View style={styles.hero}><Text style={styles.heroText}>Start learning today.</Text><Text style={styles.buttonText}>One lesson is enough to begin.</Text></View>
        <Image source={require('../../assets/courses/hero.jpg')} style={styles.picture} accessibilityLabel="Learning on LearnNow" />
        {row('Trending courses', courses.filter((c) => c.isTrending))}
        {row('Most popular', [...courses].sort(sorts.Popular))}
        {row('New on LearnNow', [...courses].sort(sorts.Newest))}
      </> : <>
        <TextInput accessibilityLabel="Search courses" placeholder="What do you want to learn?" value={query} onChangeText={setQuery} style={styles.input} />
        <Chips options={['All', ...new Set(courses.map((c) => c.category))]} value={category} onChange={setCategory} />
        <Chips options={Object.keys(sorts)} value={sort} onChange={(v) => setSort(v as keyof typeof sorts)} />
        {shown.map((c, i) => tile(c, i))}
        {!loading && !shown.length && <Text style={styles.meta}>No courses found.</Text>}
      </>}
    </ScrollView>
  )
}
