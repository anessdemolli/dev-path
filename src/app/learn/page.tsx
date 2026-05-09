import Link from 'next/link'
import { tracks } from '@/data/lessons'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Learn',
  description: 'In-depth programming lessons with real code, exercises, and quizzes',
}

export default function LearnPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-[#e6edf3] mb-2">In-Depth Lessons</h1>
        <p className="text-[#8b949e] max-w-xl">
          Not links to docs. Actual lessons — with real explanations, syntax-highlighted code examples,
          quizzes, and exercises. Written to teach the concepts most tutorials skip.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {tracks.map((track) => (
          <Link
            key={track.slug}
            href={`/learn/${track.slug}`}
            className="group bg-[#161b22] border border-[#30363d] rounded-xl p-6 hover:border-[#58a6ff]/40 transition-all relative overflow-hidden"
          >
            <span
              className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl"
              style={{ background: track.color }}
            />
            <div className="flex items-start gap-4 mb-4">
              <span className="text-4xl">{track.icon}</span>
              <div>
                <h2 className="text-[#e6edf3] font-bold text-lg group-hover:text-[#58a6ff] transition-colors">
                  {track.language}
                </h2>
                <p className="text-xs text-[#6e7681]">{track.lessons.length} lessons</p>
              </div>
            </div>
            <p className="text-sm text-[#8b949e] mb-4 leading-relaxed">{track.description}</p>
            <div className="space-y-1.5">
              {track.lessons.slice(0, 3).map((lesson) => (
                <div key={lesson.id} className="flex items-center gap-2 text-xs text-[#6e7681]">
                  <span className="w-1 h-1 rounded-full bg-[#30363d]" />
                  {lesson.title}
                </div>
              ))}
              {track.lessons.length > 3 && (
                <div className="text-xs text-[#58a6ff]">
                  +{track.lessons.length - 3} more lessons →
                </div>
              )}
            </div>
          </Link>
        ))}

      </div>
    </div>
  )
}
