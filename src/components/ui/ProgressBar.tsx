import { cn } from '@/lib/utils'

interface ProgressBarProps {
  value: number
  max?: number
  label?: string
  className?: string
  color?: 'blue' | 'green' | 'amber'
}

export function ProgressBar({ value, max = 100, label, className, color = 'blue' }: ProgressBarProps) {
  const percent = Math.round((value / max) * 100)
  const colors = {
    blue: 'bg-[#1f6feb]',
    green: 'bg-[#238636]',
    amber: 'bg-[#d29922]',
  }

  return (
    <div className={cn('space-y-1', className)}>
      {label && (
        <div className="flex justify-between text-xs text-[#8b949e]">
          <span>{label}</span>
          <span>{percent}%</span>
        </div>
      )}
      <div className="h-1.5 w-full rounded-full bg-[#21262d] overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-700', colors[color])}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
