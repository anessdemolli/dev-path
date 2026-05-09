import Link from 'next/link'
import { languages } from '@/data/languages'
import { LanguageCard } from '@/components/roadmap/LanguageCard'
import { Badge } from '@/components/ui/Badge'

const stats = [
  { label: 'Languages', value: languages.length },
  { label: 'Learning steps', value: languages.reduce((a, l) => a + l.steps.length, 0) },
  { label: 'Curated resources', value: '50+' },
  { label: 'Free content', value: '100%' },
]

const tracks = [
  {
    id: 'frontend',
    title: 'Frontend Developer',
    desc: 'Build beautiful, interactive web UIs',
    slugs: ['html-css', 'javascript', 'typescript', 'react-nextjs'],
    color: '#61dafb',
  },
  {
    id: 'backend',
    title: 'Backend Developer',
    desc: 'APIs, databases, and server-side logic',
    slugs: ['javascript', 'python', 'sql', 'go'],
    color: '#3fb950',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack',
    desc: 'Front to back — the complete picture',
    slugs: ['html-css', 'javascript', 'typescript', 'react-nextjs', 'sql'],
    color: '#58a6ff',
  },
  {
    id: 'systems',
    title: 'Systems Engineer',
    desc: 'Low-level, high-performance programming',
    slugs: ['c-cpp', 'rust', 'go'],
    color: '#dea584',
  },
]

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-20">
      {/* Hero */}
      <section className="text-center space-y-6 py-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#30363d] bg-[#161b22] text-xs text-[#8b949e] mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#3fb950] animate-pulse" />
          Open source — free forever
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-[#e6edf3] tracking-tight leading-tight">
          Your programming{' '}
          <span className="text-[#58a6ff]">learning path</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-2xl mx-auto leading-relaxed">
          Structured roadmaps for every programming language — with curated books, cheat sheets,
          and resources handpicked for each step of the journey.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/languages"
            className="px-5 py-2.5 bg-[#1f6feb] hover:bg-[#388bfd] text-white rounded-md font-medium text-sm transition-colors"
          >
            Browse Languages
          </Link>
          <Link
            href="/resources"
            className="px-5 py-2.5 bg-[#21262d] hover:bg-[#30363d] text-[#e6edf3] border border-[#30363d] rounded-md font-medium text-sm transition-colors"
          >
            All Resources
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 text-center">
            <div className="text-3xl font-bold text-[#58a6ff] font-mono mb-1">{stat.value}</div>
            <div className="text-[#8b949e] text-xs">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Learning Tracks */}
      <section>
        <SectionHeader
          title="Learning Tracks"
          subtitle="Start here if you know what you want to build"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tracks.map((track) => (
            <div
              key={track.id}
              className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 relative overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: track.color }}
              />
              <h3 className="text-[#e6edf3] font-semibold text-sm mb-1">{track.title}</h3>
              <p className="text-[#6e7681] text-xs mb-4">{track.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {track.slugs.map((slug) => {
                  const lang = languages.find((l) => l.slug === slug)
                  return lang ? (
                    <Link key={slug} href={`/languages/${slug}`}>
                      <Badge className="text-[10px] cursor-pointer">
                        {lang.icon} {lang.name}
                      </Badge>
                    </Link>
                  ) : null
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* All Languages */}
      <section>
        <SectionHeader
          title="All Languages & Frameworks"
          subtitle="Every path, sorted from foundation to advanced"
          action={<Link href="/languages" className="text-[#58a6ff] text-sm hover:underline">View all →</Link>}
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {languages.map((lang, i) => (
            <LanguageCard key={lang.slug} language={lang} index={i} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#161b22] border border-[#30363d] rounded-xl p-8 text-center space-y-4">
        <h2 className="text-[#e6edf3] text-2xl font-bold">Start learning today</h2>
        <p className="text-[#8b949e] max-w-lg mx-auto text-sm leading-relaxed">
          Every resource is free or clearly marked as paid. No fluff — just the best materials to
          take you from zero to working developer.
        </p>
        <Link
          href="/resources"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1f6feb] hover:bg-[#388bfd] text-white rounded-md font-medium text-sm transition-colors"
        >
          Browse Resources
        </Link>
      </section>
    </div>
  )
}

function SectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: string
  action?: React.ReactNode
}) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div>
        <h2 className="text-[#e6edf3] text-xl font-bold">{title}</h2>
        {subtitle && <p className="text-[#6e7681] text-sm mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}
