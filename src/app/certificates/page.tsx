'use client'

import { useState } from 'react'
import { paths } from '@/data/paths'
import { useXP } from '@/hooks/useXP'
import { getLevelTitle } from '@/lib/xp'

function generateCertId(): string {
  return 'DR-' + Math.random().toString(36).substring(2, 10).toUpperCase()
}

function downloadCertificate(name: string, pathTitle: string, date: string, certId: string) {
  const canvas = document.createElement('canvas')
  canvas.width = 1200
  canvas.height = 800
  const ctx = canvas.getContext('2d')!

  // Background
  ctx.fillStyle = '#161b22'
  ctx.fillRect(0, 0, 1200, 800)

  // Border
  ctx.strokeStyle = '#58a6ff'
  ctx.lineWidth = 3
  ctx.strokeRect(30, 30, 1140, 740)

  ctx.strokeStyle = '#30363d'
  ctx.lineWidth = 1
  ctx.strokeRect(45, 45, 1110, 710)

  // Header
  ctx.fillStyle = '#58a6ff'
  ctx.font = 'bold 20px monospace'
  ctx.textAlign = 'center'
  ctx.fillText('<DevRoadmap />', 600, 100)

  ctx.fillStyle = '#e6edf3'
  ctx.font = 'bold 48px sans-serif'
  ctx.fillText('Certificate of Completion', 600, 190)

  // Divider
  ctx.fillStyle = '#30363d'
  ctx.fillRect(200, 215, 800, 1)

  // Body
  ctx.fillStyle = '#8b949e'
  ctx.font = '24px sans-serif'
  ctx.fillText('This certifies that', 600, 280)

  ctx.fillStyle = '#e6edf3'
  ctx.font = 'bold 52px sans-serif'
  ctx.fillText(name || 'Developer', 600, 360)

  ctx.fillStyle = '#8b949e'
  ctx.font = '24px sans-serif'
  ctx.fillText('has successfully completed the', 600, 420)

  ctx.fillStyle = '#58a6ff'
  ctx.font = 'bold 36px sans-serif'
  ctx.fillText(pathTitle, 600, 480)

  ctx.fillStyle = '#8b949e'
  ctx.font = '20px sans-serif'
  ctx.fillText('learning path on DevRoadmap', 600, 520)

  // Footer
  ctx.fillStyle = '#30363d'
  ctx.fillRect(200, 600, 800, 1)

  ctx.fillStyle = '#6e7681'
  ctx.font = '16px monospace'
  ctx.textAlign = 'left'
  ctx.fillText(`Date: ${date}`, 200, 640)
  ctx.textAlign = 'right'
  ctx.fillText(`ID: ${certId}`, 1000, 640)

  ctx.textAlign = 'center'
  ctx.fillStyle = '#3fb950'
  ctx.font = 'bold 16px sans-serif'
  ctx.fillText('✓ Verified at devroadmap.dev', 600, 685)

  // Download
  const link = document.createElement('a')
  link.download = `certificate-${pathTitle.toLowerCase().replace(/\s+/g, '-')}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}

export default function CertificatesPage() {
  const [name, setName] = useState('')
  const [selectedPath, setSelectedPath] = useState(paths[0].slug)
  const { state, hydrated } = useXP()

  const path = paths.find((p) => p.slug === selectedPath)!
  const certId = generateCertId()
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

  const preview = {
    name: name || 'Your Name',
    title: path.title,
    date,
    certId,
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-[#e6edf3] mb-2">Certificates</h1>
        <p className="text-[#8b949e]">
          Generate a downloadable certificate for completing a learning path. Share it on LinkedIn or your portfolio.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8">
        {/* Form */}
        <div className="space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#6e7681] mb-2">Your Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="w-full bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-2.5 text-sm text-[#e6edf3] placeholder-[#6e7681] focus:outline-none focus:border-[#58a6ff]/50 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#6e7681] mb-2">Learning Path</label>
            <select
              value={selectedPath}
              onChange={(e) => setSelectedPath(e.target.value)}
              className="w-full bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-2.5 text-sm text-[#e6edf3] focus:outline-none focus:border-[#58a6ff]/50 transition-colors"
            >
              {paths.map((p) => (
                <option key={p.slug} value={p.slug}>{p.icon} {p.title}</option>
              ))}
            </select>
          </div>

          {hydrated && (
            <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 space-y-2">
              <p className="text-xs text-[#6e7681] uppercase tracking-wider mb-2">Your Stats</p>
              <div className="flex justify-between text-sm">
                <span className="text-[#8b949e]">Level</span>
                <span className="text-[#e6edf3] font-mono">{state.level} — {getLevelTitle(state.level)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#8b949e]">Total XP</span>
                <span className="text-[#58a6ff] font-mono">{state.xp.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#8b949e]">Badges</span>
                <span className="text-[#e6edf3] font-mono">{state.badges.length}</span>
              </div>
            </div>
          )}

          <button
            onClick={() => downloadCertificate(preview.name, preview.title, preview.date, preview.certId)}
            disabled={!name.trim()}
            className="w-full py-3 bg-[#1f6feb] hover:bg-[#388bfd] disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
          >
            ⬇ Download Certificate (PNG)
          </button>

          <p className="text-xs text-[#6e7681] text-center">
            Certificate ID: <span className="font-mono text-[#8b949e]">{certId}</span>
          </p>
        </div>

        {/* Preview */}
        <div>
          <p className="text-xs uppercase tracking-wider text-[#6e7681] mb-3">Preview</p>
          <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8 text-center relative overflow-hidden">
            <div className="absolute inset-2 border border-[#30363d] rounded-lg pointer-events-none" />

            <p className="font-mono text-[#58a6ff] text-sm font-bold mb-4">{'<DevRoadmap />'}</p>
            <h2 className="text-[#e6edf3] font-bold text-lg mb-1">Certificate of Completion</h2>
            <div className="w-24 h-px bg-[#30363d] mx-auto mb-4" />
            <p className="text-[#8b949e] text-xs mb-1">This certifies that</p>
            <p className="text-[#e6edf3] font-bold text-2xl mb-1">{preview.name}</p>
            <p className="text-[#8b949e] text-xs mb-1">has successfully completed the</p>
            <p className="text-[#58a6ff] font-bold text-base mb-1">{preview.title}</p>
            <p className="text-[#8b949e] text-xs mb-6">learning path on DevRoadmap</p>

            <div className="w-full h-px bg-[#30363d] mb-3" />
            <div className="flex justify-between text-[10px] text-[#6e7681]">
              <span>{preview.date}</span>
              <span className="text-[#3fb950]">✓ Verified</span>
              <span>{preview.certId}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Badges earned */}
      {hydrated && state.badges.length > 0 && (
        <div className="mt-12">
          <h2 className="text-[#e6edf3] font-semibold text-lg mb-4">Your Badges</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {state.badges.map((badge) => (
              <div
                key={badge.id}
                className="bg-[#161b22] border border-[#30363d] rounded-lg p-3 text-center"
                title={badge.description}
              >
                <span className="text-2xl block mb-1">{badge.icon}</span>
                <span className="text-[10px] text-[#8b949e] block">{badge.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
