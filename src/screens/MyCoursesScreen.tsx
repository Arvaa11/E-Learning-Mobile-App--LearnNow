import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { ScrollView, Text } from 'react-native'
import { CourseTile } from '../components/CourseTile'
import { Button, styles } from '../components/ui'
import { useCourses } from '../hooks/useCourses'
import { useLearning } from '../store/learning'
import type { RootStackParams } from '../types'

export function MyCoursesScreen() {
  const isCart = useRoute().name === 'Cart'
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParams>>()
  const { courses } = useCourses()
  const { cart, enrolled, enroll } = useLearning()
  const list = courses.filter((c) => (isCart ? cart : enrolled).includes(c.id))
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.list}>
      {!list.length && <Text style={styles.meta}>{isCart ? 'Your cart is empty.' : 'Enroll in a course to see it here.'}</Text>}
      {list.map((c, i) => <CourseTile key={c.id} course={c} index={i} onPress={() => navigation.navigate('Course', { course: c })} />)}
      {isCart && !!list.length && <Button label={`Demo checkout: $${list.reduce((n, c) => n + c.price, 0)}`} onPress={() => enroll(cart)} />}
    </ScrollView>
  )
}
