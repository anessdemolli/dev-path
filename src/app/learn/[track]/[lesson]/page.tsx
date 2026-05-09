import { notFound } from 'next/navigation'
import Link from 'next/link'
import { tracks, getTrack, getLesson } from '@/data/lessons'
import { CodeBlock } from '@/components/ui/CodeBlock'
import type { Metadata } from 'next'
import type { LessonSection } from '@/data/lessons/types'

interface Props {
  params: Promise<{ track: string; lesson: string }>
}

export async function generateStaticParams() {
  const params: { track: string; lesson: string }[] = []
  for (const track of tracks) {
    for (const lesson of track.lessons) {
      params.push({ track: track.slug, lesson: lesson.slug })
    }
  }
  return params
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { track, lesson } = await params
  const l = getLesson(track, lesson)
  return l ? { title: l.title, description: l.description } : {}
}

export default async function LessonPage({ params }: Props) {
  const { track: trackSlug, lesson: lessonSlug } = await params
  const track = getTrack(trackSlug)
  const lesson = getLesson(trackSlug, lessonSlug)
  if (!track || !lesson) notFound()

  const lessonIndex = track.lessons.findIndex((l) => l.slug === lessonSlug)
  const prevLesson = lessonIndex > 0 ? track.lessons[lessonIndex - 1] : null
  const nextLesson = lessonIndex < track.lessons.length - 1 ? track.lessons[lessonIndex + 1] : null

  const difficultyColor = {
    beginner: 'text-[#3fb950] bg-[#3fb950]/10 border-[#3fb950]/20',
    intermediate: 'text-[#d29922] bg-[#d29922]/10 border-[#d29922]/20',
    advanced: 'text-[#f85149] bg-[#f85149]/10 border-[#f85149]/20',
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-[#6e7681] mb-6 flex-wrap">
        <Link href="/learn" className="hover:text-[#8b949e]">Learn</Link>
        <span>/</span>
        <Link href={`/learn/${trackSlug}`} className="hover:text-[#8b949e]">{track.language}</Link>
        <span>/</span>
        <span className="text-[#e6edf3] truncate max-w-[200px]">{lesson.title}</span>
      </nav>

      {/* Lesson header */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className={`text-xs px-2 py-0.5 rounded border font-medium ${difficultyColor[lesson.difficulty]}`}>
            {lesson.difficulty}
          </span>
          <span className="text-xs text-[#6e7681]">⏱ {lesson.readingTime} min read</span>
          <span className="text-xs text-[#d29922]">+{lesson.xp} XP</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#e6edf3] leading-tight mb-3">
          {lesson.title}
        </h1>
        <p className="text-[#8b949e] leading-relaxed">{lesson.description}</p>
      </div>

      {/* Lesson content */}
      <div className="lesson-content space-y-1">
        {lesson.sections.map((section, i) => (
          <SectionRenderer key={i} section={section} />
        ))}
      </div>

      {/* Key takeaways */}
      <div className="mt-10 bg-[#161b22] border border-[#1f6feb]/30 rounded-xl p-6">
        <h2 className="text-[#e6edf3] font-bold text-lg mb-4 flex items-center gap-2">
          <span>🎯</span> Key Takeaways
        </h2>
        <ul className="space-y-2.5">
          {lesson.keyTakeaways.map((point, i) => (
            <li key={i} className="flex gap-3 text-sm text-[#8b949e] leading-relaxed">
              <span className="text-[#58a6ff] flex-shrink-0 mt-0.5">✓</span>
              {point}
            </li>
          ))}
        </ul>
      </div>

      {/* Tags */}
      <div className="mt-6 flex flex-wrap gap-2">
        {lesson.tags.map((tag) => (
          <span key={tag} className="text-xs px-2 py-0.5 rounded bg-[#21262d] border border-[#30363d] text-[#6e7681]">
            #{tag}
          </span>
        ))}
      </div>

      {/* Navigation */}
      <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:justify-between">
        {prevLesson ? (
          <Link
            href={`/learn/${trackSlug}/${prevLesson.slug}`}
            className="flex items-center gap-2 px-4 py-3 bg-[#161b22] border border-[#30363d] rounded-lg hover:border-[#58a6ff]/40 transition-all group text-left"
          >
            <span className="text-[#6e7681]">←</span>
            <div>
              <div className="text-[10px] text-[#6e7681] uppercase tracking-wider">Previous</div>
              <div className="text-sm text-[#8b949e] group-hover:text-[#58a6ff] transition-colors line-clamp-1">{prevLesson.title}</div>
            </div>
          </Link>
        ) : <div />}

        {nextLesson ? (
          <Link
            href={`/learn/${trackSlug}/${nextLesson.slug}`}
            className="flex items-center gap-2 px-4 py-3 bg-[#161b22] border border-[#30363d] rounded-lg hover:border-[#58a6ff]/40 transition-all group text-right sm:ml-auto"
          >
            <div>
              <div className="text-[10px] text-[#6e7681] uppercase tracking-wider">Next Lesson</div>
              <div className="text-sm text-[#8b949e] group-hover:text-[#58a6ff] transition-colors line-clamp-1">{nextLesson.title}</div>
            </div>
            <span className="text-[#6e7681]">→</span>
          </Link>
        ) : (
          <Link
            href={`/learn/${trackSlug}`}
            className="flex items-center gap-2 px-4 py-3 bg-[#238636]/10 border border-[#238636]/30 rounded-lg hover:border-[#238636]/60 transition-all text-right sm:ml-auto"
          >
            <div>
              <div className="text-[10px] text-[#3fb950] uppercase tracking-wider">Track Complete!</div>
              <div className="text-sm text-[#3fb950]">Back to {track.language} →</div>
            </div>
          </Link>
        )}
      </div>
    </div>
  )
}

async function SectionRenderer({ section }: { section: LessonSection }) {
  switch (section.type) {
    case 'text':
      return (
        <div className="py-3">
          {section.title && (
            <h2 className="text-[#e6edf3] font-bold text-xl mb-3 mt-2">{section.title}</h2>
          )}
          <p className="text-[#8b949e] leading-relaxed text-[15px]" dangerouslySetInnerHTML={{
            __html: (section.content ?? '')
              .replace(/\*\*(.+?)\*\*/g, '<strong class="text-[#e6edf3] font-semibold">$1</strong>')
              .replace(/`(.+?)`/g, '<code class="px-1.5 py-0.5 rounded bg-[#21262d] border border-[#30363d] text-[#e6edf3] font-mono text-[0.875em]">$1</code>')
          }} />
        </div>
      )

    case 'code':
      return (
        <div className="py-1">
          {section.title && (
            <h3 className="text-[#e6edf3] font-semibold text-base mb-2">{section.title}</h3>
          )}
          <CodeBlock
            code={section.code ?? ''}
            lang={section.lang ?? 'javascript'}
            filename={section.filename}
          />
        </div>
      )

    case 'callout': {
      const styles = {
        info: 'border-[#1f6feb]/40 bg-[#1f6feb]/5',
        warning: 'border-[#d29922]/40 bg-[#d29922]/5',
        tip: 'border-[#238636]/40 bg-[#238636]/5',
        danger: 'border-[#f85149]/40 bg-[#f85149]/5',
      }
      const iconMap = { info: 'ℹ️', warning: '⚠️', tip: '💡', danger: '🚨' }
      const v = (section.variant ?? 'info') as keyof typeof styles
      return (
        <div className={`my-4 border rounded-xl p-5 ${styles[v]}`}>
          <div className="flex gap-2 items-start">
            <span className="text-lg flex-shrink-0">{iconMap[v]}</span>
            <div>
              {section.title && (
                <p className="font-semibold text-[#e6edf3] mb-1">{section.title}</p>
              )}
              <p className="text-[#8b949e] text-sm leading-relaxed whitespace-pre-line"
                dangerouslySetInnerHTML={{
                  __html: (section.content ?? '')
                    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-[#e6edf3]">$1</strong>')
                    .replace(/`(.+?)`/g, '<code class="px-1 rounded bg-[#21262d] text-[#e6edf3] font-mono text-[0.875em]">$1</code>')
                }} />
            </div>
          </div>
        </div>
      )
    }

    case 'quiz':
      return <QuizBlock section={section} />

    case 'exercise':
      return (
        <div className="my-4 bg-[#161b22] border border-[#bc8cff]/30 rounded-xl p-5">
          <div className="flex gap-2 mb-3">
            <span className="text-lg">🏋️</span>
            <h3 className="text-[#e6edf3] font-semibold">Exercise: {section.title}</h3>
          </div>
          <p className="text-[#8b949e] text-sm leading-relaxed whitespace-pre-line mb-3">
            {section.task}
          </p>
          {section.hint && (
            <details className="group">
              <summary className="text-xs text-[#d29922] cursor-pointer hover:text-[#e3b341]">
                💡 Show hint
              </summary>
              <p className="text-xs text-[#8b949e] mt-2 pl-4 border-l border-[#d29922]/30">
                {section.hint}
              </p>
            </details>
          )}
        </div>
      )

    default:
      return null
  }
}

function QuizBlock({ section }: { section: LessonSection }) {
  // Client component for interactivity would go here
  // For SSR, render as a static reveal
  return (
    <div className="my-4 bg-[#161b22] border border-[#30363d] rounded-xl p-5">
      <div className="flex gap-2 mb-3">
        <span className="text-lg">🧠</span>
        <h3 className="text-[#e6edf3] font-semibold">Knowledge Check</h3>
      </div>
      <p className="text-[#8b949e] text-sm leading-relaxed whitespace-pre-line mb-4">
        {section.question}
      </p>
      <div className="space-y-2 mb-4">
        {section.choices?.map((choice, i) => (
          <div
            key={i}
            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-sm ${
              i === section.answer
                ? 'border-[#238636]/50 bg-[#238636]/10 text-[#3fb950]'
                : 'border-[#30363d] text-[#8b949e]'
            }`}
          >
            <span className="font-mono text-xs flex-shrink-0">
              {i === section.answer ? '✓' : String.fromCharCode(65 + i)}
            </span>
            {choice}
          </div>
        ))}
      </div>
      {section.hint && (
        <p className="text-xs text-[#6e7681] border-t border-[#21262d] pt-3">
          💡 {section.hint}
        </p>
      )}
    </div>
  )
}
