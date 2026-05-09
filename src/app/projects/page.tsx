'use client'

import { useState } from 'react'
import Link from 'next/link'
import { projects, type ProjectDifficulty, type ProjectCategory } from '@/data/projects'
import { useXP } from '@/hooks/useXP'

const difficultyColor = {
  beginner: 'text-[#3fb950] bg-[#3fb950]/10 border-[#3fb950]/20',
  intermediate: 'text-[#d29922] bg-[#d29922]/10 border-[#d29922]/20',
  advanced: 'text-[#f85149] bg-[#f85149]/10 border-[#f85149]/20',
}

const categories: { value: string; label: string; icon: string }[] = [
  { value: 'all', label: 'All', icon: '🗂️' },
  { value: 'web', label: 'Web', icon: '🌐' },
  { value: 'python', label: 'Python', icon: '🐍' },
  { value: 'api', label: 'API', icon: '⚡' },
  { value: 'cli', label: 'CLI', icon: '⌨️' },
  { value: 'ai', label: 'AI', icon: '🧠' },
  { value: 'game', label: 'Game', icon: '🎮' },
]

export default function ProjectsPage() {
  const [filter, setFilter] = useState('all')
  const { isProjectComplete, completeProject, hydrated } = useXP()

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-[#e6edf3] mb-2">Real Projects</h1>
        <p className="text-[#8b949e] max-w-xl">
          Build something real. Each project includes a description, step-by-step guide, hints, and stretch goals.
          Theory teaches you — projects make you a developer.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setFilter(cat.value)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm border transition-all ${
              filter === cat.value
                ? 'bg-[#21262d] border-[#58a6ff]/50 text-[#e6edf3]'
                : 'border-[#30363d] text-[#8b949e] hover:text-[#e6edf3] hover:border-[#58a6ff]/30'
            }`}
          >
            <span>{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Project grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((project) => {
          const done = hydrated && isProjectComplete(project.id)
          return (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className={`group relative bg-[#161b22] border rounded-xl p-5 hover:border-[#58a6ff]/40 transition-all flex flex-col ${
                done ? 'border-[#238636]/40' : 'border-[#30363d]'
              }`}
            >
              {done && (
                <span className="absolute top-3 right-3 text-[#3fb950] text-xs flex items-center gap-1">
                  <span className="w-2 h-2 bg-[#3fb950] rounded-full" />
                  Done
                </span>
              )}

              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{project.icon}</span>
                <span className={`text-xs px-2 py-0.5 rounded border font-medium ${difficultyColor[project.difficulty]}`}>
                  {project.difficulty}
                </span>
              </div>

              <h3 className="text-[#e6edf3] font-semibold mb-1 group-hover:text-[#58a6ff] transition-colors">
                {project.title}
              </h3>
              <p className="text-[#6e7681] text-xs mb-4 leading-relaxed flex-1">
                {project.tagline}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.slice(0, 4).map((t) => (
                  <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-[#21262d] text-[#8b949e] border border-[#30363d]">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#21262d]">
                <span className="text-xs text-[#6e7681]">⏱ {project.duration}</span>
                <span className="text-xs text-[#d29922] font-mono">+{project.xpReward} XP</span>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
