import { highlight } from '@/lib/highlight'

interface CodeBlockProps {
  code: string
  lang?: string
  filename?: string
  showLineNumbers?: boolean
}

export async function CodeBlock({ code, lang = 'typescript', filename }: CodeBlockProps) {
  const html = await highlight(code.trim(), lang)

  return (
    <div className="rounded-xl overflow-hidden border border-[#30363d] my-4 text-sm">
      {/* Chrome bar */}
      <div className="flex items-center justify-between bg-[#161b22] px-4 py-2.5 border-b border-[#30363d]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>
        {filename && (
          <span className="text-[11px] font-mono text-[#6e7681]">{filename}</span>
        )}
        <span className="text-[11px] font-mono text-[#6e7681]">{lang}</span>
      </div>
      <div
        className="overflow-x-auto [&>pre]:!bg-[#0d1117] [&>pre]:!m-0 [&>pre]:p-5 [&>pre]:leading-relaxed"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}

// Inline code variant (no async, just styled)
export function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="px-1.5 py-0.5 rounded bg-[#161b22] border border-[#30363d] text-[#e6edf3] font-mono text-[0.875em]">
      {children}
    </code>
  )
}
