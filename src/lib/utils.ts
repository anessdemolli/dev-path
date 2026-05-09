import type { Difficulty } from '@/types'

export function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ')
}

export function difficultyColor(d: Difficulty): string {
  return {
    beginner: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    intermediate: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    advanced: 'text-red-400 bg-red-400/10 border-red-400/20',
  }[d]
}

export function difficultyDot(d: Difficulty): string {
  return {
    beginner: 'bg-emerald-400',
    intermediate: 'bg-amber-400',
    advanced: 'bg-red-400',
  }[d]
}

export function totalWeeksLabel(weeks: number): string {
  if (weeks < 4) return `~${weeks} weeks`
  const months = Math.round(weeks / 4)
  return `~${months} month${months > 1 ? 's' : ''}`
}

export function resourceTypeIcon(type: string): string {
  return (
    {
      book: '📖',
      video: '▶️',
      docs: '📄',
      cheatsheet: '📋',
      course: '🎓',
      tool: '🛠️',
    }[type] ?? '🔗'
  )
}
