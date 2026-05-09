import type { LessonTrack } from './types'
import { javascriptLessons } from './javascript'
import { pythonLessons } from './python'
import { typescriptLessons } from './typescript'
import { cssLessons } from './css'
import { goLessons } from './go'
import { rustLessons } from './rust'
import { sqlLessons } from './sql'

export const tracks: LessonTrack[] = [
  {
    language: 'JavaScript',
    slug: 'javascript',
    icon: '⚡',
    color: '#f7df1e',
    description: 'Deep dives into the concepts that separate junior from senior JS developers.',
    lessons: javascriptLessons,
  },
  {
    language: 'TypeScript',
    slug: 'typescript',
    icon: '🔷',
    color: '#3178c6',
    description: 'Master the type system — generics, utility types, and type narrowing for bulletproof code.',
    lessons: typescriptLessons,
  },
  {
    language: 'Python',
    slug: 'python',
    icon: '🐍',
    color: '#3572A5',
    description: 'Advanced Python patterns, performance techniques, and production-ready code.',
    lessons: pythonLessons,
  },
  {
    language: 'CSS',
    slug: 'css',
    icon: '🎨',
    color: '#264de4',
    description: 'Flexbox, Grid, custom properties, and animations — CSS that actually works at scale.',
    lessons: cssLessons,
  },
  {
    language: 'Go',
    slug: 'go',
    icon: '🐹',
    color: '#00add8',
    description: 'Goroutines, channels, interfaces, and the standard library for concurrent systems.',
    lessons: goLessons,
  },
  {
    language: 'Rust',
    slug: 'rust',
    icon: '🦀',
    color: '#dea584',
    description: 'Ownership, borrowing, traits, and zero-cost abstractions for systems programming.',
    lessons: rustLessons,
  },
  {
    language: 'SQL',
    slug: 'sql',
    icon: '🗄️',
    color: '#e38c00',
    description: 'JOINs, window functions, indexes, and query optimization for production databases.',
    lessons: sqlLessons,
  },
]

export const getTrack = (slug: string) => tracks.find((t) => t.slug === slug)
export const getLesson = (trackSlug: string, lessonSlug: string) => {
  const track = getTrack(trackSlug)
  return track?.lessons.find((l) => l.slug === lessonSlug)
}

export { type Lesson, type LessonTrack, type LessonSection } from './types'
