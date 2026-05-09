import Link from 'next/link'
import type { Language } from '@/types'
import { DifficultyBadge, Badge } from '@/components/ui/Badge'
import { totalWeeksLabel } from '@/lib/utils'

interface LanguageCardProps {
  language: Language
  index?: number
}

export function LanguageCard({ language, index }: LanguageCardProps) {
  return (
    <Link
      href={`/languages/${language.slug}`}
      className="group relative flex flex-col bg-[#161b22] border border-[#30363d] rounded-lg p-5 hover:border-[#58a6ff]/40 transition-all duration-200 hover:bg-[#161b22]/80"
    >
      {/* Accent line */}
      <span
        className="absolute top-0 left-0 right-0 h-0.5 rounded-t-lg opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ background: language.color }}
      />

      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {index !== undefined && (
            <span className="text-xs font-mono text-[#6e7681] w-5 text-center">{String(index + 1).padStart(2, '0')}</span>
          )}
          <span className="text-2xl" role="img" aria-label={language.name}>
            {language.icon}
          </span>
        </div>
        <DifficultyBadge difficulty={language.difficulty} />
      </div>

      {/* Name + tagline */}
      <h3 className="text-[#e6edf3] font-semibold text-base mb-1 group-hover:text-[#58a6ff] transition-colors">
        {language.name}
      </h3>
      <p className="text-[#8b949e] text-sm mb-4 line-clamp-2 leading-relaxed">{language.tagline}</p>

      {/* Stats row */}
      <div className="flex items-center gap-3 text-xs text-[#6e7681] mb-4">
        <span className="flex items-center gap-1">
          <ClockIcon />
          {totalWeeksLabel(language.totalWeeks)}
        </span>
        <span className="flex items-center gap-1">
          <StepIcon />
          {language.steps.length} steps
        </span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {language.tags.slice(0, 3).map((tag) => (
          <Badge key={tag} className="text-[10px]">
            {tag}
          </Badge>
        ))}
        {language.tags.length > 3 && (
          <Badge className="text-[10px]">+{language.tags.length - 3}</Badge>
        )}
      </div>

      {/* Prerequisites */}
      {language.prerequisites.length > 0 && (
        <div className="mt-3 pt-3 border-t border-[#21262d] text-[11px] text-[#6e7681]">
          Requires: {language.prerequisites.join(', ')}
        </div>
      )}
    </Link>
  )
}

function ClockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0a8 8 0 100 16A8 8 0 008 0zm0 14.5a6.5 6.5 0 110-13 6.5 6.5 0 010 13zM8.75 4a.75.75 0 00-1.5 0v4.25l2.75 2.75a.75.75 0 101.06-1.06L8.75 7.69V4z" />
    </svg>
  )
}

function StepIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
      <path d="M1.75 2.5a.75.75 0 000 1.5h12.5a.75.75 0 000-1.5H1.75zm0 5a.75.75 0 000 1.5h12.5a.75.75 0 000-1.5H1.75zm0 5a.75.75 0 000 1.5h12.5a.75.75 0 000-1.5H1.75z" />
    </svg>
  )
}
