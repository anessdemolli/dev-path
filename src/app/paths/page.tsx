import Link from 'next/link'
import { paths } from '@/data/paths'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Learning Paths',
  description: 'Structured career paths for developers — frontend, backend, AI, cybersecurity, and more',
}

const difficultyColor = {
  beginner: { text: 'text-[#3fb950]', bg: 'bg-[#3fb950]/10', border: 'border-[#3fb950]/20' },
  intermediate: { text: 'text-[#d29922]', bg: 'bg-[#d29922]/10', border: 'border-[#d29922]/20' },
  advanced: { text: 'text-[#f85149]', bg: 'bg-[#f85149]/10', border: 'border-[#f85149]/20' },
}

export default function PathsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-[#e6edf3] mb-2">Learning Paths</h1>
        <p className="text-[#8b949e] max-w-xl">
          Career-focused roadmaps. Each path has phases, step-by-step lessons, real projects, and XP rewards.
          Pick the one that matches what you want to build.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {paths.map((path) => {
          const dc = difficultyColor[path.difficulty]
          const totalSteps = path.phases.reduce((a, p) => a + p.steps.length, 0)
          return (
            <Link
              key={path.slug}
              href={`/paths/${path.slug}`}
              className="group relative bg-[#161b22] border border-[#30363d] rounded-xl p-6 hover:border-[#58a6ff]/40 transition-all duration-200 flex flex-col"
            >
              {/* Top color bar */}
              <span
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl opacity-80 group-hover:opacity-100 transition-opacity"
                style={{ background: path.color }}
              />

              {/* Icon + difficulty */}
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl">{path.icon}</span>
                <span className={`text-xs px-2 py-0.5 rounded border font-medium ${dc.text} ${dc.bg} ${dc.border}`}>
                  {path.difficulty}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-[#e6edf3] font-bold text-lg mb-1 group-hover:text-[#58a6ff] transition-colors">
                {path.title}
              </h2>
              <p className="text-[#6e7681] text-sm mb-4 leading-relaxed">{path.tagline}</p>

              {/* Stats */}
              <div className="flex flex-wrap gap-4 text-xs text-[#8b949e] mb-4">
                <span>⏱ {path.duration}</span>
                <span>📋 {totalSteps} steps</span>
                <span className="text-[#d29922]">+{path.xpReward.toLocaleString()} XP</span>
              </div>

              {/* Jobs */}
              <div className="mt-auto pt-4 border-t border-[#21262d]">
                <p className="text-[10px] uppercase tracking-wider text-[#6e7681] mb-1.5">Career outcomes</p>
                <p className="text-xs text-[#8b949e]">{path.jobs.slice(0, 2).join(' · ')}</p>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
