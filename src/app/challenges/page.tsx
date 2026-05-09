'use client'

import { useState } from 'react'
import { challenges, type ChallengeDifficulty } from '@/data/challenges'
import { useXP } from '@/hooks/useXP'
import Link from 'next/link'

const tabs: { value: string; label: string; icon: string; color: string }[] = [
  { value: 'all', label: 'All', icon: '🗂️', color: '' },
  { value: 'easy', label: 'Easy', icon: '🟢', color: 'text-[#3fb950]' },
  { value: 'medium', label: 'Medium', icon: '🟡', color: 'text-[#d29922]' },
  { value: 'hard', label: 'Hard', icon: '🔴', color: 'text-[#f85149]' },
]

const difficultyStyles: Record<ChallengeDifficulty, string> = {
  easy: 'text-[#3fb950] bg-[#3fb950]/10 border-[#3fb950]/20',
  medium: 'text-[#d29922] bg-[#d29922]/10 border-[#d29922]/20',
  hard: 'text-[#f85149] bg-[#f85149]/10 border-[#f85149]/20',
}

const xpByDifficulty = { easy: 20, medium: 50, hard: 100 }

export default function ChallengesPage() {
  const [filter, setFilter] = useState('all')
  const { isChallengeComplete, completeChallenge, hydrated } = useXP()

  const filtered = filter === 'all' ? challenges : challenges.filter((c) => c.difficulty === filter)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-bold text-[#e6edf3]">Mini Challenges</h1>
          <span className="text-xs px-2 py-0.5 rounded-full bg-[#1f6feb]/20 text-[#58a6ff] border border-[#1f6feb]/30">
            Daily updated
          </span>
        </div>
        <p className="text-[#8b949e] max-w-xl">
          Solve coding challenges to earn XP. Easy warms you up, medium tests your skills, hard will push your limits.
          Each challenge includes hints and a solution to learn from.
        </p>
      </div>

      {/* Difficulty tabs */}
      <div className="flex gap-2 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm border transition-all ${
              filter === tab.value
                ? 'bg-[#21262d] border-[#58a6ff]/50 text-[#e6edf3]'
                : 'border-[#30363d] text-[#8b949e] hover:text-[#e6edf3]'
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Challenge list */}
      <div className="space-y-3">
        {filtered.map((challenge, i) => {
          const done = hydrated && isChallengeComplete(challenge.id)
          return (
            <Link
              key={challenge.id}
              href={`/challenges/${challenge.id}`}
              className={`group flex items-center gap-4 bg-[#161b22] border rounded-lg px-5 py-4 hover:border-[#58a6ff]/40 transition-all ${
                done ? 'border-[#238636]/40' : 'border-[#30363d]'
              }`}
            >
              {/* Number */}
              <span className="w-8 text-center text-xs font-mono text-[#6e7681]">{String(i + 1).padStart(2, '0')}</span>

              {/* Done indicator */}
              <span className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center ${
                done ? 'bg-[#238636] border-[#238636] text-white' : 'border-[#30363d]'
              }`}>
                {done && (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M1.5 5L4 7.5L8.5 2" />
                  </svg>
                )}
              </span>

              {/* Title */}
              <div className="flex-1 min-w-0">
                <span className="text-sm text-[#e6edf3] font-medium group-hover:text-[#58a6ff] transition-colors">
                  {challenge.title}
                </span>
                <div className="flex gap-2 mt-0.5">
                  {challenge.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-[10px] text-[#6e7681]">#{tag}</span>
                  ))}
                </div>
              </div>

              {/* Difficulty + XP */}
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className={`text-xs px-2 py-0.5 rounded border font-medium ${difficultyStyles[challenge.difficulty]}`}>
                  {challenge.difficulty}
                </span>
                <span className="text-xs text-[#d29922] font-mono">+{challenge.xpReward} XP</span>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Summary */}
      {hydrated && (
        <div className="mt-8 bg-[#161b22] border border-[#30363d] rounded-lg p-4 flex items-center gap-4">
          <span className="text-2xl">🎯</span>
          <div>
            <p className="text-sm text-[#e6edf3] font-medium">
              {challenges.filter((c) => isChallengeComplete(c.id)).length} / {challenges.length} challenges solved
            </p>
            <p className="text-xs text-[#6e7681]">
              {challenges.filter((c) => isChallengeComplete(c.id)).reduce((a, c) => a + c.xpReward, 0)} XP earned from challenges
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
