import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Career',
  description: 'CV templates, GitHub guide, interview prep, portfolio tips, and freelancing advice',
}

const sections = [
  {
    id: 'cv',
    title: 'CV / Resume',
    icon: '📄',
    color: '#58a6ff',
    items: [
      {
        title: 'Resume format for developers',
        desc: 'One page, clean layout, reverse chronological. ATS-friendly (no tables, no graphics). Skills section: list technologies, not proficiency bars.',
        links: [{ label: 'Jake\'s Resume template (LaTeX)', url: 'https://www.overleaf.com/latex/templates/jakes-resume/syzfjbzwjncs' }],
      },
      {
        title: 'What to put on a junior dev resume',
        desc: 'Projects > Experience (if no experience). 2–4 real projects with GitHub links and live demos. Include: what it does, what tech you used, what challenges you solved.',
        links: [],
      },
      {
        title: 'Skills to list',
        desc: 'List what you actually know. Group by type: Languages, Frameworks, Tools, Databases. Don\'t list "Microsoft Word" or vague soft skills.',
        links: [],
      },
      {
        title: 'Cover letter formula',
        desc: 'Para 1: Why this company specifically (not generic). Para 2: Your most relevant achievement. Para 3: One specific thing you\'d build/improve. Keep to 250 words.',
        links: [],
      },
    ],
  },
  {
    id: 'github',
    title: 'GitHub Presence',
    icon: '📦',
    color: '#3fb950',
    items: [
      {
        title: 'Profile README',
        desc: 'Create a repo named exactly your username. Add a README.md — it shows on your profile. Include: what you\'re learning, your top skills, contact links.',
        links: [{ label: 'Profile README generator', url: 'https://rahuldkjain.github.io/gh-profile-readme-generator/' }],
      },
      {
        title: 'Green contribution graph',
        desc: 'Commit something every day — even small improvements. A full green graph signals consistency. Real commits to real projects beat fake "commit everything at once" tricks.',
        links: [],
      },
      {
        title: 'How to write a great README',
        desc: 'Every project should have: project title, 1-line description, screenshot/gif, installation steps, usage, tech stack. This is often the first thing a recruiter sees.',
        links: [],
      },
      {
        title: 'Pin your best repos',
        desc: 'Pin exactly 6 repos on your profile. Choose your most impressive, most complete projects. Not tutorials, not forks — original work.',
        links: [],
      },
    ],
  },
  {
    id: 'interviews',
    title: 'Interview Prep',
    icon: '🧠',
    color: '#bc8cff',
    items: [
      {
        title: 'Technical interview format',
        desc: 'Most companies: 1 HR screen → 1–2 technical rounds (coding + system design) → final interview. Know what to expect and prepare accordingly.',
        links: [],
      },
      {
        title: 'Data structures & algorithms',
        desc: 'LeetCode 75 is enough for most companies. Focus: arrays, hashmaps, two pointers, sliding window, trees, BFS/DFS, dynamic programming basics.',
        links: [
          { label: 'LeetCode 75', url: 'https://leetcode.com/studyplan/leetcode-75/' },
          { label: 'Neetcode 150', url: 'https://neetcode.io/practice' },
        ],
      },
      {
        title: 'System design basics',
        desc: 'For senior/mid roles: know how to design a URL shortener, Twitter feed, or notification system. Key concepts: load balancing, caching, databases, message queues.',
        links: [{ label: 'System Design Primer (GitHub)', url: 'https://github.com/donnemartin/system-design-primer' }],
      },
      {
        title: 'Behavioral questions (STAR method)',
        desc: 'Situation → Task → Action → Result. Prepare 5 stories: a challenge you overcame, a conflict you resolved, a time you failed and learned, your biggest win, a time you led.',
        links: [],
      },
      {
        title: 'Questions to ask them',
        desc: 'Always ask: What does the onboarding process look like? What does success look like in 6 months? What\'s the biggest challenge the team faces right now? How is code reviewed?',
        links: [],
      },
    ],
  },
  {
    id: 'portfolio',
    title: 'Portfolio Building',
    icon: '💼',
    color: '#d29922',
    items: [
      {
        title: '3 projects > 10 projects',
        desc: 'Three polished, deployed, documented projects beat 10 incomplete tutorial clones. Each project should: solve a real problem, be live on the internet, and have a clean README.',
        links: [],
      },
      {
        title: 'The ideal portfolio project',
        desc: 'Has a real use case, uses a backend + frontend + database, is deployed (not just on GitHub), has auth if applicable, handles errors gracefully, looks good on mobile.',
        links: [],
      },
      {
        title: 'Show your thinking',
        desc: 'Write a short blog post or README section explaining: what problem you solved, what decisions you made and why, what you learned, what you\'d do differently.',
        links: [],
      },
      {
        title: 'Deploy everything',
        desc: 'Frontend → Vercel or Netlify. Backend → Railway, Render, or Fly.io. Database → Supabase or PlanetScale. No "runs on my local machine" projects in your portfolio.',
        links: [
          { label: 'Vercel (free)', url: 'https://vercel.com' },
          { label: 'Railway (free tier)', url: 'https://railway.app' },
        ],
      },
    ],
  },
  {
    id: 'freelancing',
    title: 'Freelancing Tips',
    icon: '💰',
    color: '#f85149',
    items: [
      {
        title: 'Where to find clients',
        desc: 'Cold outreach to local businesses (most don\'t have websites or have terrible ones). Upwork and Fiverr for first 5 reviews. LinkedIn DMs. Referrals from friends and family.',
        links: [
          { label: 'Upwork', url: 'https://www.upwork.com' },
          { label: 'Toptal (vetted)', url: 'https://www.toptal.com' },
        ],
      },
      {
        title: 'Pricing your work',
        desc: 'Start at $25–40/hr to get reviews. Move to $50–80/hr once you have 3+ reviews. Senior developers charge $100–200/hr. Project-based pricing avoids scope creep — get 50% upfront.',
        links: [],
      },
      {
        title: 'Contracts are essential',
        desc: 'Always use a contract. Include: scope of work, timeline, payment terms, revision limit, what happens on scope creep. Bonsai and AND.CO have free templates.',
        links: [{ label: 'Bonsai contracts', url: 'https://www.hellobonsai.com' }],
      },
      {
        title: 'The business side',
        desc: 'Track all income. Set aside 25–30% for taxes. Invoice on time. Use wave.com or FreshBooks for free invoicing. Build an emergency fund — freelance income is unpredictable.',
        links: [],
      },
    ],
  },
]

export default function CareerPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-[#e6edf3] mb-2">Career Guide</h1>
        <p className="text-[#8b949e] max-w-xl">
          Everything you need to go from learning to getting paid. CVs, GitHub profiles, interview prep, portfolio strategy, and freelancing.
        </p>
      </div>

      {/* Section nav */}
      <div className="flex flex-wrap gap-2 mb-12">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm border border-[#30363d] bg-[#161b22] text-[#8b949e] hover:text-[#e6edf3] hover:border-[#58a6ff]/30 transition-all"
          >
            <span>{s.icon}</span>
            {s.title}
          </a>
        ))}
      </div>

      <div className="space-y-16">
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-20">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">{section.icon}</span>
              <h2 className="text-[#e6edf3] font-bold text-xl">{section.title}</h2>
              <span className="h-px flex-1 bg-[#30363d]" />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {section.items.map((item) => (
                <div
                  key={item.title}
                  className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 relative"
                >
                  <div
                    className="absolute left-0 top-4 bottom-4 w-0.5 rounded-full opacity-60"
                    style={{ background: section.color }}
                  />
                  <h3 className="text-[#e6edf3] font-medium text-sm mb-2 pl-3">{item.title}</h3>
                  <p className="text-[#8b949e] text-xs leading-relaxed pl-3">{item.desc}</p>
                  {item.links.length > 0 && (
                    <div className="mt-3 pl-3 flex flex-wrap gap-2">
                      {item.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[#58a6ff] hover:underline"
                        >
                          {link.label} →
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
