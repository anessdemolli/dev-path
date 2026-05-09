'use client'

import { use } from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { projects, getProject } from '@/data/projects'
import { useXP } from '@/hooks/useXP'

interface Props { params: Promise<{ id: string }> }

const difficultyColor = {
  beginner: 'text-[#3fb950] bg-[#3fb950]/10 border-[#3fb950]/20',
  intermediate: 'text-[#d29922] bg-[#d29922]/10 border-[#d29922]/20',
  advanced: 'text-[#f85149] bg-[#f85149]/10 border-[#f85149]/20',
}

export default function ProjectDetailPage({ params }: Props) {
  const { id } = use(params)
  const project = getProject(id)
  if (!project) notFound()

  const { completeProject, isProjectComplete, hydrated } = useXP()
  const done = hydrated && isProjectComplete(project.id)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <nav className="flex items-center gap-2 text-sm text-[#6e7681] mb-8">
        <Link href="/projects" className="hover:text-[#8b949e]">Projects</Link>
        <span>/</span>
        <span className="text-[#e6edf3]">{project.title}</span>
      </nav>

      {/* Hero */}
      <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 sm:p-8 mb-8">
        <div className="flex items-start gap-4 mb-4">
          <span className="text-5xl">{project.icon}</span>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <h1 className="text-2xl font-bold text-[#e6edf3]">{project.title}</h1>
              <span className={`text-xs px-2 py-0.5 rounded border font-medium ${difficultyColor[project.difficulty]}`}>
                {project.difficulty}
              </span>
            </div>
            <p className="text-[#8b949e] text-sm leading-relaxed">{project.description}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="text-xs px-2 py-0.5 rounded bg-[#21262d] border border-[#30363d] text-[#8b949e]">{t}</span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[#21262d]">
          <div className="flex gap-4 text-sm text-[#6e7681]">
            <span>⏱ {project.duration}</span>
            <span className="text-[#d29922]">+{project.xpReward} XP</span>
          </div>
          {!done ? (
            <button
              onClick={() => completeProject(project.id, project.xpReward)}
              className="px-4 py-2 bg-[#238636] hover:bg-[#2ea043] text-white rounded-md text-sm font-medium transition-colors"
            >
              Mark Complete +{project.xpReward} XP
            </button>
          ) : (
            <span className="px-4 py-2 bg-[#238636]/20 text-[#3fb950] rounded-md text-sm font-medium border border-[#238636]/40">
              ✓ Completed
            </span>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_260px] gap-8">
        {/* Main content */}
        <div className="space-y-8">
          {/* Steps */}
          <section>
            <h2 className="text-[#e6edf3] font-semibold text-lg mb-4">Step-by-Step Guide</h2>
            <div className="space-y-3">
              {project.steps.map((step, i) => (
                <div key={i} className="flex gap-3 bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#21262d] border border-[#30363d] text-xs font-mono font-bold text-[#6e7681] flex items-center justify-center">
                    {i + 1}
                  </span>
                  <p className="text-sm text-[#8b949e] leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </section>

          {/* What you learn */}
          <section>
            <h2 className="text-[#e6edf3] font-semibold text-lg mb-4">What You&apos;ll Learn</h2>
            <div className="grid sm:grid-cols-2 gap-2">
              {project.whatYouLearn.map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-[#8b949e]">
                  <span className="text-[#3fb950]">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </section>

          {/* Stretch goals */}
          <section>
            <h2 className="text-[#e6edf3] font-semibold text-lg mb-4">Stretch Goals</h2>
            <div className="space-y-2">
              {project.stretchGoals.map((goal) => (
                <div key={goal} className="flex items-center gap-2 text-sm text-[#8b949e]">
                  <span className="text-[#58a6ff]">→</span>
                  {goal}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Hints sidebar */}
        <div className="space-y-5">
          <div className="bg-[#161b22] border border-[#d29922]/30 rounded-lg p-4">
            <p className="text-[10px] uppercase tracking-wider text-[#d29922] mb-3">💡 Hints</p>
            <ul className="space-y-2">
              {project.hints.map((hint, i) => (
                <li key={i} className="text-xs text-[#8b949e] leading-relaxed pb-2 border-b border-[#21262d] last:border-0 last:pb-0">
                  {hint}
                </li>
              ))}
            </ul>
          </div>

          {/* Inspiration */}
          {project.inspiration && (
            <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <p className="text-[10px] uppercase tracking-wider text-[#6e7681] mb-2">Inspiration</p>
              <p className="text-xs text-[#8b949e]">{project.inspiration}</p>
            </div>
          )}

          {/* Other projects */}
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <p className="text-[10px] uppercase tracking-wider text-[#6e7681] mb-3">More Projects</p>
            <div className="space-y-2">
              {projects.filter((p) => p.id !== project.id).slice(0, 4).map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="flex items-center gap-2 text-xs text-[#8b949e] hover:text-[#58a6ff] transition-colors"
                >
                  <span>{p.icon}</span>
                  {p.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
