import { languages } from '@/data/languages'
import { LanguageCard } from '@/components/roadmap/LanguageCard'
import type { Metadata } from 'next'
import type { Difficulty } from '@/types'

export const metadata: Metadata = {
  title: 'Languages',
  description: 'All programming language roadmaps — from HTML to Rust',
}

const difficultyGroups: { label: string; difficulty: Difficulty; desc: string }[] = [
  { label: 'Beginner Friendly', difficulty: 'beginner', desc: 'Start here — no experience required' },
  { label: 'Intermediate', difficulty: 'intermediate', desc: 'You know the basics, now go deeper' },
  { label: 'Advanced', difficulty: 'advanced', desc: 'Complex languages requiring prior programming knowledge' },
]

export default function LanguagesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-[#e6edf3] mb-2">Languages & Frameworks</h1>
        <p className="text-[#8b949e]">
          {languages.length} learning paths — each with a structured curriculum, curated resources, and real projects.
        </p>
      </div>

      {/* Grouped by difficulty */}
      <div className="space-y-16">
        {difficultyGroups.map(({ label, difficulty, desc }) => {
          const group = languages.filter((l) => l.difficulty === difficulty)
          if (!group.length) return null
          return (
            <section key={difficulty}>
              <div className="flex items-center gap-3 mb-6">
                <DifficultyDot difficulty={difficulty} />
                <div>
                  <h2 className="text-[#e6edf3] font-semibold text-lg">{label}</h2>
                  <p className="text-[#6e7681] text-sm">{desc}</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.map((lang, i) => (
                  <LanguageCard key={lang.slug} language={lang} index={i} />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

function DifficultyDot({ difficulty }: { difficulty: Difficulty }) {
  const colors = {
    beginner: 'bg-[#3fb950]',
    intermediate: 'bg-[#d29922]',
    advanced: 'bg-[#f85149]',
  }
  return <span className={`w-3 h-3 rounded-full flex-shrink-0 ${colors[difficulty]}`} />
}
