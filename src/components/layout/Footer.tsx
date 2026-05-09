export function Footer() {
  return (
    <footer className="border-t border-[#30363d] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#6e7681] text-sm">
        <p>
          <span className="font-mono text-[#58a6ff]">{'<'}</span>
          DevRoadmap
          <span className="font-mono text-[#58a6ff]">{'/>'}</span>
          {' '}— open source programming learning paths
        </p>
        <div className="flex items-center gap-4">
          <a href="https://github.com" className="hover:text-[#8b949e] transition-colors">
            Contribute on GitHub
          </a>
          <span className="text-[#30363d]">·</span>
          <span>Built with Next.js + TypeScript</span>
        </div>
      </div>
    </footer>
  )
}
