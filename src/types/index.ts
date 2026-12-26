export interface Course {
  id: string; title: string; category: string; subfield: string; instructor: string
  rating: number; learners: number; price: number; originalPrice: number
  isBestSeller: boolean; isTrending: boolean; duration: string; level: string; createdAt: string
  description: string; outcomes: string[]; tools: string[]; skills: string[]
  curriculum: { week: number; title: string; totalTime: string; lectures: number; days: { day: string; topic: string; duration: string }[] }[]
}
export type RootStackParams = { Main: undefined; Course: { course: Course }; Lesson: { id: string; title: string } }
export const colors = { paper: '#F7F6F0', forest: '#12392B', leaf: '#2E6B4F', lime: '#D5F26A', white: '#FFFFFF' }
