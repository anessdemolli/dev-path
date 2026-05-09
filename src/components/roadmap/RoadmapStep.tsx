'use client'

import { useState } from 'react'
import type { RoadmapStep as RoadmapStepType } from '@/types'
import { DifficultyBadge, Badge } from '@/components/ui/Badge'
import { resourceTypeIcon, totalWeeksLabel } from '@/lib/utils'

interface RoadmapStepProps {
  step: RoadmapStepType
  index: number
  isLast: boolean
}

export function RoadmapStep({ step, index, isLast }: RoadmapStepProps) {
  const [open, setOpen] = useState(index === 0)

  return (
    <div className="relative flex gap-4">
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-[19px] top-10 bottom-0 w-px bg-[#30363d]" />
      )}

      {/* Step number */}
      <div className="relative z-10 flex-shrink-0 w-10 h-10 rounded-full bg-[#21262d] border border-[#30363d] flex items-center justify-center text-xs font-mono font-bold text-[#8b949e]">
        {String(index + 1).padStart(2, '0')}
      </div>

      {/* Card */}
      <div className="flex-1 mb-6">
        <button
          onClick={() => setOpen((v) => !v)}
          className="w-full text-left bg-[#161b22] border border-[#30363d] rounded-lg px-5 py-4 hover:border-[#58a6ff]/30 transition-colors group"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="text-[#e6edf3] font-semibold text-sm group-hover:text-[#58a6ff] transition-colors mb-1">
                {step.title}
              </h3>
              <p className="text-[#8b949e] text-xs leading-relaxed line-clamp-2">{step.description}</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <DifficultyBadge difficulty={step.difficulty} />
              <span className="text-[#6e7681] text-xs font-mono">{totalWeeksLabel(step.estimatedWeeks)}</span>
              <ChevronIcon open={open} />
            </div>
          </div>
        </button>

        {/* Expanded content */}
        {open && (
          <div className="border border-t-0 border-[#30363d] rounded-b-lg bg-[#0d1117] px-5 py-4 space-y-4">
            {/* Topics grid */}
            <div>
              <h4 className="text-[11px] uppercase tracking-wider text-[#6e7681] mb-2 font-semibold">Topics</h4>
              <div className="flex flex-wrap gap-1.5">
                {step.topics.map((topic) => (
                  <Badge key={topic} className="text-[11px]">
                    {topic}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Resources */}
            {step.resources.length > 0 && (
              <div>
                <h4 className="text-[11px] uppercase tracking-wider text-[#6e7681] mb-2 font-semibold">Resources</h4>
                <div className="space-y-2">
                  {step.resources.map((resource) => (
                    <a
                      key={resource.id}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 group/res text-sm text-[#8b949e] hover:text-[#58a6ff] transition-colors"
                    >
                      <span className="text-base">{resourceTypeIcon(resource.type)}</span>
                      <span className="group-hover/res:underline">{resource.title}</span>
                      {resource.free && (
                        <Badge variant="green" className="text-[10px]">free</Badge>
                      )}
                      {resource.author && (
                        <span className="text-[#6e7681] text-xs">— {resource.author}</span>
                      )}
                      {resource.rating === 5 && (
                        <span className="text-[#d29922] text-xs">★ Top pick</span>
                      )}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="currentColor"
      className={`text-[#6e7681] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
    >
      <path d="M12.78 5.22a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06 0L3.22 6.28a.75.75 0 011.06-1.06L8 8.94l3.72-3.72a.75.75 0 011.06 0z" />
    </svg>
  )
}
