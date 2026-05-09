import { createHighlighter } from 'shiki'

let highlighterPromise: ReturnType<typeof createHighlighter> | null = null

export async function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ['github-dark'],
      langs: ['javascript', 'typescript', 'python', 'bash', 'sql', 'rust', 'go', 'css', 'html', 'json', 'c', 'cpp'],
    })
  }
  return highlighterPromise
}

export async function highlight(code: string, lang: string): Promise<string> {
  const highlighter = await getHighlighter()
  return highlighter.codeToHtml(code, {
    lang: lang as Parameters<Awaited<ReturnType<typeof createHighlighter>>['codeToHtml']>[1]['lang'],
    theme: 'github-dark',
  })
}
