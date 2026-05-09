import type { Resource } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { resourceTypeIcon } from '@/lib/utils'

export function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex gap-3 bg-[#161b22] border border-[#30363d] rounded-lg p-4 hover:border-[#58a6ff]/40 transition-all duration-200"
    >
      <span className="text-xl flex-shrink-0 mt-0.5">{resourceTypeIcon(resource.type)}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-start gap-2 mb-1 flex-wrap">
          <h3 className="text-[#e6edf3] text-sm font-medium group-hover:text-[#58a6ff] transition-colors leading-snug">
            {resource.title}
          </h3>
          {resource.free && <Badge variant="green" className="text-[10px] flex-shrink-0">free</Badge>}
          {!resource.free && <Badge variant="amber" className="text-[10px] flex-shrink-0">paid</Badge>}
        </div>
        {resource.author && (
          <p className="text-[#6e7681] text-xs mb-1">{resource.author}</p>
        )}
        {resource.description && (
          <p className="text-[#8b949e] text-xs leading-relaxed line-clamp-2">{resource.description}</p>
        )}
        {resource.rating === 5 && (
          <span className="mt-2 inline-block text-[11px] text-[#d29922]">★ Highly recommended</span>
        )}
      </div>
    </a>
  )
}
