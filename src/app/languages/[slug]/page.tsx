import { notFound } from 'next/navigation'
import Link from 'next/link'
import { languages, getLanguage } from '@/data/languages'
import { RoadmapStep } from '@/components/roadmap/RoadmapStep'
import { DifficultyBadge, Badge } from '@/components/ui/Badge'
import { totalWeeksLabel, resourceTypeIcon } from '@/lib/utils'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return languages.map((l) => ({ slug: l.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const lang = getLanguage(slug)
  if (!lang) return {}
  return {
    title: lang.name,
    description: lang.description,
  }
}

export default async function LanguagePage({ params }: Props) {
  const { slug } = await params
  const lang = getLanguage(slug)
  if (!lang) notFound()

  const allResources = lang.steps.flatMap((s) => s.resources)

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-[#6e7681] mb-8">
        <Link href="/" className="hover:text-[#8b949e] transition-colors">Home</Link>
        <span>/</span>
        <Link href="/languages" className="hover:text-[#8b949e] transition-colors">Languages</Link>
        <span>/</span>
        <span className="text-[#e6edf3]">{lang.name}</span>
      </nav>

      {/* Hero */}
      <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 sm:p-8 mb-8">
        <div className="flex items-start gap-5">
          <span className="text-5xl" role="img" aria-label={lang.name}>{lang.icon}</span>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <h1 className="text-2xl font-bold text-[#e6edf3]">{lang.name}</h1>
              <DifficultyBadge difficulty={lang.difficulty} />
              <Badge variant="blue">{lang.category}</Badge>
            </div>
            <p className="text-[#8b949e] text-sm leading-relaxed mb-4">{lang.description}</p>

            {/* Meta row */}
            <div className="flex flex-wrap gap-4 text-xs text-[#6e7681]">
              <span className="flex items-center gap-1.5">
                <span>⏱</span>
                {totalWeeksLabel(lang.totalWeeks)} total
              </span>
              <span className="flex items-center gap-1.5">
                <span>📋</span>
                {lang.steps.length} steps
              </span>
              <a
                href={lang.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#58a6ff] hover:underline"
              >
                <span>📄</span>
                Official Docs
              </a>
              {lang.repoUrl && (
                <a
                  href={lang.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#58a6ff] hover:underline"
                >
                  <span>📦</span>
                  Source Repo
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_280px] gap-8">
        {/* Left: Roadmap steps */}
        <div>
          <h2 className="text-[#e6edf3] font-semibold text-lg mb-6">Learning Path</h2>
          <div>
            {lang.steps.map((step, i) => (
              <RoadmapStep
                key={step.id}
                step={step}
                index={i}
                isLast={i === lang.steps.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Right: Sidebar */}
        <div className="space-y-6">
          {/* Use cases */}
          <SideCard title="Use Cases">
            <ul className="space-y-1.5">
              {lang.useCases.map((uc) => (
                <li key={uc} className="flex items-center gap-2 text-sm text-[#8b949e]">
                  <span className="text-[#3fb950] text-xs">✓</span>
                  {uc}
                </li>
              ))}
            </ul>
          </SideCard>

          {/* Prerequisites */}
          {lang.prerequisites.length > 0 && (
            <SideCard title="Prerequisites">
              <div className="flex flex-wrap gap-1.5">
                {lang.prerequisites.map((slug) => {
                  const pre = languages.find((l) => l.slug === slug)
                  return pre ? (
                    <Link key={slug} href={`/languages/${slug}`}>
                      <Badge className="text-xs cursor-pointer hover:border-[#58a6ff]/40 transition-colors">
                        {pre.icon} {pre.name}
                      </Badge>
                    </Link>
                  ) : null
                })}
              </div>
            </SideCard>
          )}

          {/* Popular projects */}
          <SideCard title="Project Ideas">
            <ul className="space-y-1.5">
              {lang.popularProjects.map((proj) => (
                <li key={proj} className="text-sm text-[#8b949e] flex items-center gap-2">
                  <span className="text-[#58a6ff] text-xs">→</span>
                  {proj}
                </li>
              ))}
            </ul>
          </SideCard>

          {/* All resources */}
          {allResources.length > 0 && (
            <SideCard title="All Resources">
              <div className="space-y-2">
                {allResources.map((res) => (
                  <a
                    key={res.id}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs text-[#8b949e] hover:text-[#58a6ff] transition-colors group"
                  >
                    <span>{resourceTypeIcon(res.type)}</span>
                    <span className="group-hover:underline leading-snug">{res.title}</span>
                    {res.free && <Badge variant="green" className="text-[9px]">free</Badge>}
                  </a>
                ))}
              </div>
            </SideCard>
          )}
        </div>
      </div>
    </div>
  )
}

function SideCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
      <h3 className="text-[11px] uppercase tracking-wider text-[#6e7681] font-semibold mb-3">{title}</h3>
      {children}
    </div>
  )
}
