'use client'

import { notFound } from 'next/navigation'
import Link from 'next/link'
import { use } from 'react'
import { paths, getPath } from '@/data/paths'
import { useXP } from '@/hooks/useXP'
import { xpForNextLevel, getLevelTitle } from '@/lib/xp'

interface Props {
  params: Promise<{ slug: string }>
}

export default function PathDetailPage({ params }: Props) {
  const { slug } = use(params)
  const path = getPath(slug)
  if (!path) notFound()

  const { state, completeStep, isStepComplete, hydrated } = useXP()
  const totalSteps = path.phases.reduce((a, p) => a + p.steps.length, 0)
  const completedCount = path.phases
    .flatMap((p) => p.steps)
    .filter((s) => isStepComplete(s.id)).length
  const progressPct = Math.round((completedCount / totalSteps) * 100)

  const typeIcon: Record<string, string> = {
    read: '📖', watch: '▶️', practice: '⌨️', project: '🔨', challenge: '🎯',
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-[#6e7681] mb-8">
        <Link href="/paths" className="hover:text-[#8b949e]">Paths</Link>
        <span>/</span>
        <span className="text-[#e6edf3]">{path.title}</span>
      </nav>

      {/* Hero */}
      <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 sm:p-8 mb-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 rounded-t-xl" style={{ background: path.color }} />
        <div className="flex items-start gap-5">
          <span className="text-5xl">{path.icon}</span>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-[#e6edf3] mb-1">{path.title}</h1>
            <p className="text-[#8b949e] text-sm leading-relaxed mb-4">{path.description}</p>
            <div className="flex flex-wrap gap-4 text-xs text-[#6e7681]">
              <span>⏱ {path.duration}</span>
              <span className="text-[#d29922]">+{path.xpReward.toLocaleString()} XP</span>
              <span>💼 {path.avgSalary}</span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        {hydrated && (
          <div className="mt-6 pt-6 border-t border-[#21262d]">
            <div className="flex justify-between text-xs text-[#6e7681] mb-2">
              <span>{completedCount}/{totalSteps} steps completed</span>
              <span className="text-[#58a6ff] font-mono">{progressPct}%</span>
            </div>
            <div className="h-2 bg-[#21262d] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${progressPct}%`, background: path.color }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Two column: phases + sidebar */}
      <div className="grid lg:grid-cols-[1fr_240px] gap-8">
        {/* Phases */}
        <div className="space-y-8">
          {path.phases.map((phase, pi) => (
            <div key={phase.title}>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-mono text-[#6e7681] bg-[#21262d] px-2 py-0.5 rounded">
                  {phase.weeks}
                </span>
                <h2 className="text-[#e6edf3] font-semibold text-base">{phase.title}</h2>
              </div>

              <div className="space-y-2 pl-2 border-l border-[#30363d]">
                {phase.steps.map((step, si) => {
                  const done = isStepComplete(step.id)
                  return (
                    <div
                      key={step.id}
                      className={`flex items-center gap-3 bg-[#161b22] border rounded-lg px-4 py-3 transition-all ${
                        done ? 'border-[#238636]/40 bg-[#238636]/5' : 'border-[#30363d]'
                      }`}
                    >
                      {/* Complete button */}
                      <button
                        onClick={() => !done && completeStep(step.id, step.xp)}
                        className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                          done
                            ? 'bg-[#238636] border-[#238636] text-white'
                            : 'border-[#30363d] hover:border-[#58a6ff]'
                        }`}
                        title={done ? 'Completed!' : 'Mark as done'}
                      >
                        {done && (
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                            <path d="M8.5 2L4 7.5 1.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                          </svg>
                        )}
                      </button>

                      {/* Icon */}
                      <span className="text-base">{typeIcon[step.type]}</span>

                      {/* Text */}
                      <div className="flex-1 min-w-0">
                        {step.link ? (
                          <a
                            href={step.link.startsWith('/') ? step.link : step.link}
                            target={step.link.startsWith('/') ? undefined : '_blank'}
                            rel="noopener noreferrer"
                            className="text-sm text-[#8b949e] hover:text-[#58a6ff] transition-colors hover:underline"
                          >
                            {step.title}
                          </a>
                        ) : (
                          <span className="text-sm text-[#8b949e]">{step.title}</span>
                        )}
                      </div>

                      {/* XP */}
                      <span className="text-[10px] font-mono text-[#d29922] flex-shrink-0">
                        +{step.xp} XP
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* XP card */}
          {hydrated && (
            <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <p className="text-[10px] uppercase tracking-wider text-[#6e7681] mb-2">Your Progress</p>
              <div className="text-2xl font-mono font-bold text-[#58a6ff]">{state.xp.toLocaleString()}</div>
              <div className="text-xs text-[#6e7681]">XP · Level {state.level} {getLevelTitle(state.level)}</div>
              <div className="mt-3 h-1.5 bg-[#21262d] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1f6feb] rounded-full"
                  style={{ width: `${xpForNextLevel(state.xp).progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Outcomes */}
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <p className="text-[10px] uppercase tracking-wider text-[#6e7681] mb-3">What you&apos;ll learn</p>
            <ul className="space-y-1.5">
              {path.outcomes.map((o) => (
                <li key={o} className="text-xs text-[#8b949e] flex gap-2">
                  <span className="text-[#3fb950] flex-shrink-0">✓</span>
                  {o}
                </li>
              ))}
            </ul>
          </div>

          {/* Jobs */}
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <p className="text-[10px] uppercase tracking-wider text-[#6e7681] mb-3">Career Outcomes</p>
            <div className="flex flex-wrap gap-1.5">
              {path.jobs.map((job) => (
                <span key={job} className="text-[10px] px-2 py-0.5 rounded border border-[#30363d] text-[#8b949e]">
                  {job}
                </span>
              ))}
            </div>
            <p className="text-xs text-[#d29922] mt-3">💼 {path.avgSalary}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
