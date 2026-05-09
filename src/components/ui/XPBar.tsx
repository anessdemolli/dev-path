'use client'

import { xpForNextLevel, getLevelTitle } from '@/lib/xp'
import { useXP } from '@/hooks/useXP'

export function XPBar() {
  const { state, hydrated } = useXP()
  if (!hydrated) return null

  const { current, needed, progress } = xpForNextLevel(state.xp)
  const title = getLevelTitle(state.level)

  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-3 flex items-center gap-4">
      {/* Level badge */}
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#1f6feb]/20 border border-[#1f6feb]/40 flex items-center justify-center font-mono font-bold text-[#58a6ff] text-sm">
        {state.level}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-medium text-[#e6edf3]">{title}</span>
          <span className="text-xs text-[#6e7681] font-mono">{state.xp.toLocaleString()} XP</span>
        </div>
        <div className="h-1.5 bg-[#21262d] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#1f6feb] rounded-full transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-1">
          <span className="text-[10px] text-[#6e7681]">
            {current} / {needed} to Level {state.level + 1}
          </span>
          {state.streak > 1 && (
            <span className="text-[10px] text-[#d29922] flex items-center gap-1">
              🔥 {state.streak}-day streak
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
