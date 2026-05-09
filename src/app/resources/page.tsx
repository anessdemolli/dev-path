import { globalResources } from '@/data/resources'
import { ResourceCard } from '@/components/resources/ResourceCard'
import { Badge } from '@/components/ui/Badge'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Resources',
  description: 'Curated books, courses, tools, and cheat sheets for programmers',
}

export default function ResourcesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-[#e6edf3] mb-2">Resources</h1>
        <p className="text-[#8b949e] max-w-xl">
          Handpicked books, platforms, tools, and cheat sheets — the best learning materials for
          every programmer, regardless of where you are in the journey.
        </p>
      </div>

      {/* Category sections */}
      <div className="space-y-14">
        {globalResources.map((category) => (
          <section key={category.id}>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">{category.icon}</span>
              <div>
                <h2 className="text-[#e6edf3] font-semibold text-lg">{category.title}</h2>
                <p className="text-[#6e7681] text-sm">{category.description}</p>
              </div>
              <Badge className="ml-auto text-xs flex-shrink-0">
                {category.resources.length} items
              </Badge>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {category.resources.map((res) => (
                <ResourceCard key={res.id} resource={res} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
