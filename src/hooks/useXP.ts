'use client'

import { useState, useEffect, useCallback } from 'react'
import {
  XPState,
  defaultXPState,
  STORAGE_KEY,
  getLevel,
  BADGE_DEFINITIONS,
} from '@/lib/xp'

function load(): XPState {
  if (typeof window === 'undefined') return defaultXPState
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? { ...defaultXPState, ...JSON.parse(stored) } : defaultXPState
  } catch {
    return defaultXPState
  }
}

function save(state: XPState) {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function useXP() {
  const [state, setState] = useState<XPState>(defaultXPState)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const loaded = load()
    // Check streak
    const today = new Date().toDateString()
    let streak = loaded.streak
    if (loaded.lastLoginDate) {
      const lastDate = new Date(loaded.lastLoginDate)
      const diffDays = Math.floor((Date.now() - lastDate.getTime()) / 86400000)
      if (diffDays === 1) streak += 1
      else if (diffDays > 1) streak = 1
    } else {
      streak = 1
    }
    const updated = { ...loaded, streak, lastLoginDate: today }
    setState(updated)
    save(updated)
    setHydrated(true)
  }, [])

  const addXP = useCallback((amount: number, reason?: string) => {
    setState((prev) => {
      const newXP = prev.xp + amount
      const newLevel = getLevel(newXP)
      const newBadges = [...prev.badges]

      // Check badge unlocks
      const earnedIds = new Set(prev.badges.map((b) => b.id))
      for (const def of BADGE_DEFINITIONS) {
        if (earnedIds.has(def.id)) continue
        let earned = false
        if (def.id === 'xp-1000' && newXP >= 1000) earned = true
        if (def.id === 'xp-5000' && newXP >= 5000) earned = true
        if (def.id === 'level-5' && newLevel >= 5) earned = true
        if (def.id === 'level-10' && newLevel >= 10) earned = true
        if (def.id === 'streak-3' && prev.streak >= 3) earned = true
        if (def.id === 'streak-7' && prev.streak >= 7) earned = true
        if (def.id === 'streak-30' && prev.streak >= 30) earned = true
        if (earned) newBadges.push({ ...def, earnedAt: new Date().toISOString() })
      }

      const updated: XPState = { ...prev, xp: newXP, level: newLevel, badges: newBadges }
      save(updated)
      return updated
    })
  }, [])

  const completeStep = useCallback((stepId: string, xpAmount: number) => {
    setState((prev) => {
      if (prev.completedSteps.includes(stepId)) return prev
      const newBadges = [...prev.badges]
      const earnedIds = new Set(prev.badges.map((b) => b.id))
      if (!earnedIds.has('first-step')) {
        newBadges.push({ ...BADGE_DEFINITIONS[0], earnedAt: new Date().toISOString() })
      }
      const updated: XPState = {
        ...prev,
        xp: prev.xp + xpAmount,
        level: getLevel(prev.xp + xpAmount),
        completedSteps: [...prev.completedSteps, stepId],
        badges: newBadges,
      }
      save(updated)
      return updated
    })
  }, [])

  const completeChallenge = useCallback((challengeId: string, xpAmount: number) => {
    setState((prev) => {
      if (prev.completedChallenges.includes(challengeId)) return prev
      const newBadges = [...prev.badges]
      const earnedIds = new Set(prev.badges.map((b) => b.id))
      const totalChallenges = prev.completedChallenges.length + 1
      if (!earnedIds.has('first-challenge')) {
        newBadges.push({ ...BADGE_DEFINITIONS.find((b) => b.id === 'first-challenge')!, earnedAt: new Date().toISOString() })
      }
      if (totalChallenges >= 10 && !earnedIds.has('challenges-10')) {
        newBadges.push({ ...BADGE_DEFINITIONS.find((b) => b.id === 'challenges-10')!, earnedAt: new Date().toISOString() })
      }
      const updated: XPState = {
        ...prev,
        xp: prev.xp + xpAmount,
        level: getLevel(prev.xp + xpAmount),
        completedChallenges: [...prev.completedChallenges, challengeId],
        badges: newBadges,
      }
      save(updated)
      return updated
    })
  }, [])

  const completeProject = useCallback((projectId: string, xpAmount: number) => {
    setState((prev) => {
      if (prev.completedProjects.includes(projectId)) return prev
      const updated: XPState = {
        ...prev,
        xp: prev.xp + xpAmount,
        level: getLevel(prev.xp + xpAmount),
        completedProjects: [...prev.completedProjects, projectId],
      }
      save(updated)
      return updated
    })
  }, [])

  const isStepComplete = useCallback((id: string) => state.completedSteps.includes(id), [state])
  const isChallengeComplete = useCallback((id: string) => state.completedChallenges.includes(id), [state])
  const isProjectComplete = useCallback((id: string) => state.completedProjects.includes(id), [state])

  return {
    state,
    hydrated,
    addXP,
    completeStep,
    completeChallenge,
    completeProject,
    isStepComplete,
    isChallengeComplete,
    isProjectComplete,
  }
}
