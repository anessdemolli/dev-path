import { cn, difficultyColor } from '@/lib/utils'
import type { Difficulty } from '@/types'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'blue' | 'green' | 'amber' | 'red' | 'purple'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: 'text-[#8b949e] bg-[#21262d] border-[#30363d]',
    blue: 'text-[#58a6ff] bg-[#1f6feb]/10 border-[#1f6feb]/30',
    green: 'text-[#3fb950] bg-[#238636]/10 border-[#238636]/30',
    amber: 'text-[#d29922] bg-[#d29922]/10 border-[#d29922]/30',
    red: 'text-[#f85149] bg-[#f85149]/10 border-[#f85149]/30',
    purple: 'text-[#bc8cff] bg-[#bc8cff]/10 border-[#bc8cff]/30',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const variant = { beginner: 'green', intermediate: 'amber', advanced: 'red' } as const
  const label = difficulty.charAt(0).toUpperCase() + difficulty.slice(1)
  return <Badge variant={variant[difficulty]}>{label}</Badge>
}
