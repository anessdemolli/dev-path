// XP / Level System — stored in localStorage

export interface XPState {
  xp: number
  level: number
  streak: number
  lastLoginDate: string | null
  completedSteps: string[]
  completedChallenges: string[]
  completedProjects: string[]
  badges: Badge[]
}

export interface Badge {
  id: string
  title: string
  description: string
  icon: string
  earnedAt: string
}

export const LEVEL_THRESHOLDS = [
  0, 100, 250, 500, 850, 1300, 1900, 2650, 3550, 4600, 5800,
  7200, 8800, 10600, 12600, 14800, 17200, 19800, 22600, 25600, 30000,
]

export const BADGE_DEFINITIONS: Omit<Badge, 'earnedAt'>[] = [
  { id: 'first-step', title: 'First Step', description: 'Complete your first lesson', icon: '👶' },
  { id: 'streak-3', title: '3-Day Streak', description: 'Learn 3 days in a row', icon: '🔥' },
  { id: 'streak-7', title: 'Week Warrior', description: '7-day streak', icon: '⚡' },
  { id: 'streak-30', title: 'Month Master', description: '30-day streak', icon: '🌙' },
  { id: 'level-5', title: 'Rising Star', description: 'Reach Level 5', icon: '⭐' },
  { id: 'level-10', title: 'Dedicated Dev', description: 'Reach Level 10', icon: '💎' },
  { id: 'first-project', title: 'Builder', description: 'Complete your first project', icon: '🔨' },
  { id: 'projects-5', title: 'Prolific Builder', description: 'Complete 5 projects', icon: '🏗️' },
  { id: 'first-challenge', title: 'Challenger', description: 'Solve your first challenge', icon: '🎯' },
  { id: 'challenges-10', title: 'Code Warrior', description: 'Solve 10 challenges', icon: '⚔️' },
  { id: 'xp-1000', title: 'Thousand Club', description: 'Earn 1000 XP', icon: '🎖️' },
  { id: 'xp-5000', title: 'Elite Coder', description: 'Earn 5000 XP', icon: '🏆' },
]

export function getLevel(xp: number): number {
  let level = 1
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_THRESHOLDS[i]) level = i + 1
    else break
  }
  return level
}

export function xpForNextLevel(xp: number): { current: number; needed: number; progress: number } {
  const level = getLevel(xp)
  const currentThreshold = LEVEL_THRESHOLDS[level - 1] ?? 0
  const nextThreshold = LEVEL_THRESHOLDS[level] ?? LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1]
  const current = xp - currentThreshold
  const needed = nextThreshold - currentThreshold
  return { current, needed, progress: Math.round((current / needed) * 100) }
}

export function getLevelTitle(level: number): string {
  const titles = [
    '', 'Newbie', 'Apprentice', 'Learner', 'Coder', 'Developer',
    'Engineer', 'Senior Dev', 'Architect', 'Expert', 'Master',
    'Grandmaster', 'Legend', 'Mythic', 'Immortal', 'Transcendent',
    'Sage', 'Oracle', 'Deity', 'Ascendant', 'Godlike',
  ]
  return titles[Math.min(level, titles.length - 1)] ?? 'Legend'
}

export const defaultXPState: XPState = {
  xp: 0,
  level: 1,
  streak: 0,
  lastLoginDate: null,
  completedSteps: [],
  completedChallenges: [],
  completedProjects: [],
  badges: [],
}

export const STORAGE_KEY = 'devroadmap_xp'
