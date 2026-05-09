'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { useXP } from '@/hooks/useXP'
import { getLevelTitle } from '@/lib/xp'

const nav = [
  { href: '/', label: 'Roadmap' },
  { href: '/paths', label: 'Paths' },
  { href: '/learn', label: 'Learn' },
  { href: '/projects', label: 'Projects' },
  { href: '/challenges', label: 'Challenges' },
  { href: '/resources', label: 'Resources' },
  { href: '/cheatsheets', label: 'Cheat Sheets' },
  { href: '/career', label: 'Career' },
  { href: '/ai', label: '✦ AI Mentor', highlight: true },
]

export function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const { state, hydrated } = useXP()

  return (
    <header className="sticky top-0 z-50 border-b border-[#30363d] bg-[#161b22]/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14 gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0" onClick={() => setMenuOpen(false)}>
          <span className="text-[#58a6ff] font-mono font-bold text-base tracking-tight select-none whitespace-nowrap">
            {'<'}
            <span className="text-[#e6edf3]">Dev</span>
            Roadmap
            {'>'}
          </span>
        </Link>

        {/* Desktop Nav — scrollable if too many items */}
        <nav className="hidden lg:flex items-center gap-0.5 flex-1 overflow-x-auto no-scrollbar">
          {nav.map(({ href, label, highlight }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(href))
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap flex-shrink-0',
                  highlight
                    ? 'text-[#bc8cff] hover:text-[#d2a8ff] hover:bg-[#bc8cff]/10'
                    : active
                    ? 'text-[#e6edf3] bg-[#21262d]'
                    : 'text-[#8b949e] hover:text-[#e6edf3] hover:bg-[#21262d]'
                )}
              >
                {label}
              </Link>
            )
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* XP pill — desktop only */}
          {hydrated && state.xp > 0 && (
            <Link
              href="/certificates"
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1f6feb]/10 border border-[#1f6feb]/30 hover:border-[#1f6feb]/60 transition-colors whitespace-nowrap"
            >
              <span className="text-xs font-mono font-bold text-[#58a6ff]">Lv.{state.level}</span>
              <span className="text-xs text-[#6e7681] hidden md:inline">{state.xp.toLocaleString()} XP</span>
              {state.streak > 1 && (
                <span className="text-xs text-[#d29922]">🔥{state.streak}</span>
              )}
            </Link>
          )}

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-md text-[#8b949e] hover:text-[#e6edf3] hover:bg-[#21262d] transition-colors"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {/* Mobile nav — full dropdown */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#30363d] bg-[#161b22] max-h-[80vh] overflow-y-auto">
          <div className="px-3 py-3 space-y-0.5">
            {/* XP section on mobile */}
            {hydrated && state.xp > 0 && (
              <Link
                href="/certificates"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-md mb-2 bg-[#1f6feb]/10 border border-[#1f6feb]/20"
              >
                <div className="w-8 h-8 rounded-full bg-[#1f6feb]/20 border border-[#1f6feb]/40 flex items-center justify-center text-xs font-mono font-bold text-[#58a6ff]">
                  {state.level}
                </div>
                <div>
                  <p className="text-xs text-[#58a6ff] font-medium">{getLevelTitle(state.level)}</p>
                  <p className="text-[10px] text-[#6e7681]">{state.xp.toLocaleString()} XP{state.streak > 1 ? ` · 🔥${state.streak} streak` : ''}</p>
                </div>
              </Link>
            )}

            {nav.map(({ href, label, highlight }) => {
              const active = pathname === href || (href !== '/' && pathname.startsWith(href))
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    'flex items-center px-3 py-2.5 rounded-md text-sm transition-colors',
                    highlight
                      ? 'text-[#bc8cff]'
                      : active
                      ? 'text-[#e6edf3] bg-[#21262d]'
                      : 'text-[#8b949e] hover:text-[#e6edf3] hover:bg-[#21262d]/50'
                  )}
                >
                  {label}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </header>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
      <path d="M3.72 3.72a.75.75 0 011.06 0L8 6.94l3.22-3.22a.75.75 0 111.06 1.06L9.06 8l3.22 3.22a.75.75 0 11-1.06 1.06L8 9.06l-3.22 3.22a.75.75 0 01-1.06-1.06L6.94 8 3.72 4.78a.75.75 0 010-1.06z" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
      <path d="M1 2.75A.75.75 0 011.75 2h12.5a.75.75 0 010 1.5H1.75A.75.75 0 011 2.75zm0 5A.75.75 0 011.75 7h12.5a.75.75 0 010 1.5H1.75A.75.75 0 011 7.75zM1.75 12a.75.75 0 000 1.5h12.5a.75.75 0 000-1.5H1.75z" />
    </svg>
  )
}
