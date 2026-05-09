import { notFound } from 'next/navigation'
import Link from 'next/link'
import { tracks, getTrack } from '@/data/lessons'
import type { Metadata } from 'next'

interface Props { params: Promise<{ track: string }> }

export async function generateStaticParams() {
  return tracks.map((t) => ({ track: t.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { track } = await params
  const t = getTrack(track)
  return t ? { title: `${t.language} Lessons` } : {}
}

const difficultyColor = {
  beginner: 'text-[#3fb950]',
  intermediate: 'text-[#d29922]',
  advanced: 'text-[#f85149]',
}

export default async function TrackPage({ params }: Props) {
  const { track: slug } = await params
  const track = getTrack(slug)
  if (!track) notFound()

  const totalXP = track.lessons.reduce((a, l) => a + l.xp, 0)
  const totalMinutes = track.lessons.reduce((a, l) => a + l.readingTime, 0)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <nav className="flex items-center gap-2 text-sm text-[#6e7681] mb-8">
        <Link href="/learn" className="hover:text-[#8b949e]">Learn</Link>
        <span>/</span>
        <span className="text-[#e6edf3]">{track.language}</span>
      </nav>

      {/* Track header */}
      <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 sm:p-8 mb-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 rounded-t-xl" style={{ background: track.color }} />
        <div className="flex items-start gap-5">
          <span className="text-5xl">{track.icon}</span>
          <div>
            <h1 className="text-2xl font-bold text-[#e6edf3] mb-1">{track.language} — Deep Dives</h1>
            <p className="text-[#8b949e] text-sm mb-4 leading-relaxed">{track.description}</p>
            <div className="flex flex-wrap gap-4 text-xs text-[#6e7681]">
              <span>📋 {track.lessons.length} lessons</span>
              <span>⏱ {totalMinutes} min total</span>
              <span className="text-[#d29922]">+{totalXP} XP available</span>
            </div>
          </div>
        </div>
      </div>

      {/* Lesson list */}
      <div className="space-y-3">
        {track.lessons.map((lesson, i) => (
          <Link
            key={lesson.id}
            href={`/learn/${slug}/${lesson.slug}`}
            className="group flex items-center gap-4 bg-[#161b22] border border-[#30363d] rounded-lg px-5 py-4 hover:border-[#58a6ff]/40 transition-all"
          >
            <span className="text-xs font-mono text-[#6e7681] w-6 flex-shrink-0">
              {String(i + 1).padStart(2, '0')}
            </span>

            <div className="flex-1 min-w-0">
              <h3 className="text-[#e6edf3] font-medium text-sm group-hover:text-[#58a6ff] transition-colors mb-1 leading-snug">
                {lesson.title}
              </h3>
              <p className="text-xs text-[#6e7681] line-clamp-1">{lesson.description}</p>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0 text-xs">
              <span className={difficultyColor[lesson.difficulty]}>{lesson.difficulty}</span>
              <span className="text-[#6e7681]">⏱ {lesson.readingTime}m</span>
              <span className="text-[#d29922]">+{lesson.xp} XP</span>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="text-[#6e7681]">
                <path d="M6.22 3.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 010-1.06z" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
