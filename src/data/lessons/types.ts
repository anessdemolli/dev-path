export interface LessonSection {
  type: 'text' | 'code' | 'callout' | 'list' | 'quiz' | 'exercise'
  title?: string
  content?: string
  code?: string
  lang?: string
  filename?: string
  variant?: 'info' | 'warning' | 'tip' | 'danger'
  items?: string[]
  question?: string
  choices?: string[]
  answer?: number
  hint?: string
  task?: string
}

export interface Lesson {
  id: string
  slug: string
  title: string
  description: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  readingTime: number // minutes
  xp: number
  prerequisites: string[]
  tags: string[]
  sections: LessonSection[]
  keyTakeaways: string[]
  nextLesson?: string
  prevLesson?: string
}

export interface LessonTrack {
  language: string
  slug: string
  icon: string
  color: string
  description: string
  lessons: Lesson[]
}
