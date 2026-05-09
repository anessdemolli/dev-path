'use client'

import { use, useState } from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { challenges } from '@/data/challenges'
import { useXP } from '@/hooks/useXP'

interface Props { params: Promise<{ id: string }> }

type Lang = 'python' | 'javascript' | 'typescript'

const difficultyStyles = {
  easy: 'text-[#3fb950] bg-[#3fb950]/10 border-[#3fb950]/20',
  medium: 'text-[#d29922] bg-[#d29922]/10 border-[#d29922]/20',
  hard: 'text-[#f85149] bg-[#f85149]/10 border-[#f85149]/20',
}

export default function ChallengeDetailPage({ params }: Props) {
  const { id } = use(params)
  const challenge = challenges.find((c) => c.id === id)
  if (!challenge) notFound()

  const [lang, setLang] = useState<Lang>('javascript')
  const [showSolution, setShowSolution] = useState(false)
  const [showHints, setShowHints] = useState(false)

  const { completeChallenge, isChallengeComplete, hydrated } = useXP()
  const done = hydrated && isChallengeComplete(challenge.id)

  const solutionLang = lang === 'typescript' ? 'javascript' : lang

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <nav className="flex items-center gap-2 text-sm text-[#6e7681] mb-8">
        <Link href="/challenges" className="hover:text-[#8b949e]">Challenges</Link>
        <span>/</span>
        <span className="text-[#e6edf3]">{challenge.title}</span>
      </nav>

      {/* Problem header */}
      <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 mb-6">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <h1 className="text-xl font-bold text-[#e6edf3]">{challenge.title}</h1>
          <span className={`text-xs px-2 py-0.5 rounded border font-medium ${difficultyStyles[challenge.difficulty]}`}>
            {challenge.difficulty}
          </span>
          <span className="text-xs text-[#d29922] font-mono">+{challenge.xpReward} XP</span>
        </div>
        <p className="text-[#8b949e] text-sm leading-relaxed mb-4">{challenge.description}</p>

        {/* Examples */}
        <div>
          <p className="text-[10px] uppercase tracking-wider text-[#6e7681] mb-2">Examples</p>
          <div className="space-y-2">
            {challenge.examples.map((ex, i) => (
              <div key={i} className="bg-[#0d1117] border border-[#21262d] rounded-md p-3 font-mono text-xs">
                <span className="text-[#6e7681]">Input: </span>
                <span className="text-[#e6edf3]">{ex.input}</span>
                <br />
                <span className="text-[#6e7681]">Output: </span>
                <span className="text-[#3fb950]">{ex.output}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_260px] gap-6">
        {/* Code area */}
        <div>
          {/* Language selector */}
          <div className="flex gap-1 mb-3">
            {(['javascript', 'typescript', 'python'] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1.5 text-xs rounded-md border transition-all font-mono ${
                  lang === l
                    ? 'bg-[#21262d] border-[#58a6ff]/50 text-[#e6edf3]'
                    : 'border-[#30363d] text-[#8b949e] hover:text-[#e6edf3]'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Code block */}
          <div className="bg-[#0d1117] border border-[#30363d] rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#21262d]">
              <span className="text-xs text-[#6e7681] font-mono">starter code</span>
              <span className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </span>
            </div>
            <pre className="p-5 text-sm font-mono text-[#e6edf3] overflow-x-auto leading-relaxed">
              <code>{challenge.starterCode[lang]}</code>
            </pre>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 mt-4">
            {!done ? (
              <button
                onClick={() => completeChallenge(challenge.id, challenge.xpReward)}
                className="px-4 py-2 bg-[#238636] hover:bg-[#2ea043] text-white rounded-md text-sm font-medium transition-colors"
              >
                ✓ Mark Solved +{challenge.xpReward} XP
              </button>
            ) : (
              <span className="px-4 py-2 bg-[#238636]/20 text-[#3fb950] rounded-md text-sm font-medium border border-[#238636]/40">
                ✓ Solved!
              </span>
            )}
            <button
              onClick={() => setShowSolution((v) => !v)}
              className="px-4 py-2 border border-[#30363d] text-[#8b949e] hover:text-[#e6edf3] rounded-md text-sm transition-colors"
            >
              {showSolution ? 'Hide' : 'Show'} Solution
            </button>
          </div>

          {/* Solution */}
          {showSolution && (
            <div className="mt-4 bg-[#0d1117] border border-[#238636]/30 rounded-xl overflow-hidden">
              <div className="px-4 py-2.5 border-b border-[#21262d] text-xs text-[#3fb950] font-mono">
                solution ({solutionLang})
              </div>
              <pre className="p-5 text-sm font-mono text-[#e6edf3] overflow-x-auto leading-relaxed">
                <code>{challenge.solution[solutionLang as 'python' | 'javascript']}</code>
              </pre>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Hints */}
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg overflow-hidden">
            <button
              onClick={() => setShowHints((v) => !v)}
              className="w-full flex items-center justify-between px-4 py-3 text-sm"
            >
              <span className="text-[#d29922] font-medium">💡 Hints ({challenge.hints.length})</span>
              <span className="text-[#6e7681] text-xs">{showHints ? 'hide ↑' : 'show ↓'}</span>
            </button>
            {showHints && (
              <div className="px-4 pb-4 space-y-2 border-t border-[#21262d]">
                {challenge.hints.map((hint, i) => (
                  <p key={i} className="text-xs text-[#8b949e] leading-relaxed pt-2">
                    {i + 1}. {hint}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Tags */}
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <p className="text-[10px] uppercase tracking-wider text-[#6e7681] mb-2">Tags</p>
            <div className="flex flex-wrap gap-1.5">
              {challenge.tags.map((tag) => (
                <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-[#21262d] border border-[#30363d] text-[#8b949e]">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <p className="text-[10px] uppercase tracking-wider text-[#6e7681] mb-3">More Challenges</p>
            <div className="space-y-2">
              {challenges.filter((c) => c.id !== challenge.id).slice(0, 5).map((c) => (
                <Link
                  key={c.id}
                  href={`/challenges/${c.id}`}
                  className="flex items-center justify-between text-xs text-[#8b949e] hover:text-[#58a6ff] transition-colors"
                >
                  <span>{c.title}</span>
                  <span className={`text-[9px] ${
                    c.difficulty === 'easy' ? 'text-[#3fb950]' :
                    c.difficulty === 'medium' ? 'text-[#d29922]' : 'text-[#f85149]'
                  }`}>{c.difficulty}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
