<div align="center">

# 🚀 DevRoadmap

### *The platform where real developers are made.*

**A free, open-source learning platform that teaches programming the right way —**
**not just links to docs, but actual lessons, real code, and hands-on projects.**

<br/>

![Next.js](https://img.shields.io/badge/Next.js_15-black?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38bdf8?style=for-the-badge&logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

<br/>

> 💡 **Why this exists:** Most learning platforms either give you a list of YouTube links, charge $200/month, or teach you hello world and call it a day. DevRoadmap is built to actually get people from zero to job-ready — with structured paths, deep-dive lessons, real projects, and a gamified XP system to keep you going.

</div>

---

## 🎯 What is DevRoadmap?

DevRoadmap is a **free programming learning platform** built with Next.js. It covers everything from your first line of HTML to advanced Rust systems programming — all in one place, all in-depth, all free.

It was built because learning to code is hard enough without having to search 15 different websites to understand one concept. Everything you need is here:

- 📖 **Real lessons** — not just docs links. Deep dives with syntax-highlighted code, quizzes, and exercises
- 🗺️ **Structured roadmaps** — for 9 languages with step-by-step learning paths
- 🎮 **XP & Level system** — earn XP, level up (20 levels), unlock badges, track your streak
- 💼 **Career tracks** — 7 job-ready paths from Beginner to AI Engineer
- 🏗️ **Real projects** — not todo apps. Build Discord bots, AI chatbots, web scrapers
- ⚡ **Coding challenges** — from easy to hard, with hints and full solutions
- 🤖 **AI Mentor** — bring your own API key, ask anything
- 🏆 **Certificates** — downloadable proof of your progress
- 📚 **Resources** — curated books, tools, and platforms (no filler)
- 📄 **Cheat sheets** — quick reference for every language

---

## 📊 Project Progress

| Area | Progress | Status |
|------|----------|--------|
| 🎨 **Frontend / UI** | `████████░░` **82%** | Core pages done, missing search & user profiles |
| ⚙️ **Backend / Database** | `█░░░░░░░░░` **12%** | Data layer done, needs real DB & auth |
| 📖 **Lesson Content** | `███████░░░` **70%** | 22 deep-dive lessons across 7 languages |
| 🗺️ **Roadmap Data** | `█████████░` **90%** | 9 languages fully mapped |
| 🚀 **Deployment** | `██████████` **100%** | Live on Vercel |

### ✅ What's Built
- Full responsive UI with GitHub dark theme
- 17 pages including roadmap, learn, paths, projects, challenges, career, certificates, AI mentor
- 22 real lessons across JavaScript, TypeScript, Python, CSS, Go, Rust, SQL
- XP system with 20 levels, 12 badges, and streak tracking (localStorage)
- Syntax-highlighted code blocks via Shiki
- Downloadable certificate generator (Canvas API)
- Fully static — blazing fast, no backend needed for most features

### 🔨 What's Coming
- [ ] User accounts & authentication (Supabase + NextAuth)
- [ ] Cloud-synced progress (so it persists across devices)
- [ ] Search across all lessons and resources
- [ ] Community features — share progress, ask questions
- [ ] More lesson tracks (React, Node.js, Docker)
- [ ] Interactive code playground (run code in the browser)
- [ ] Light mode

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 15** | App Router, SSG, server components |
| **TypeScript** | Full type safety across the codebase |
| **Tailwind CSS v4** | Styling with GitHub dark palette |
| **Shiki** | Syntax highlighting (github-dark theme) |
| **Canvas API** | Certificate generation |
| **localStorage** | XP, progress, and streak persistence |

---

## 🚀 Running Locally

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/anessdemolli/dev-path.git
cd dev-path

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — that's it.

### Other Commands

```bash
# Production build
npm run build

# Start production server
npm start

# Type check
npx tsc --noEmit

# Lint
npm run lint
```

### AI Mentor Setup (optional)

The AI Mentor requires your own API key — it's stored only in your browser, never on any server.

1. Go to `/ai` on the site
2. Click **"Add API Key"**
3. Choose your provider and paste your key:
   - **Anthropic API**: get a key at [console.anthropic.com](https://console.anthropic.com)
   - **OpenAI**: get a key at [platform.openai.com](https://platform.openai.com)

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Home — language roadmap
│   ├── learn/              # In-depth lessons
│   ├── paths/              # Career learning paths
│   ├── projects/           # Real project guides
│   ├── challenges/         # Coding challenges
│   ├── career/             # Career guide & salaries
│   ├── certificates/       # XP-based certificates
│   ├── ai/                 # AI Mentor chat
│   ├── resources/          # Books, tools, platforms
│   └── cheatsheets/        # Language cheat sheets
├── components/
│   ├── layout/             # Header, Footer
│   └── ui/                 # CodeBlock, Badge, XPBar, etc.
├── data/
│   ├── languages.ts        # 9 language roadmaps
│   ├── paths.ts            # 7 career tracks
│   ├── projects.ts         # 8 real projects
│   ├── challenges.ts       # 8 coding challenges
│   ├── resources.ts        # Curated resources
│   └── lessons/            # 22 deep-dive lessons
│       ├── javascript.ts
│       ├── typescript.ts
│       ├── python.ts
│       ├── css.ts
│       ├── go.ts
│       ├── rust.ts
│       └── sql.ts
├── hooks/
│   └── useXP.ts            # XP, levels, badges, streak
└── lib/
    ├── xp.ts               # XP thresholds and badge definitions
    └── highlight.ts        # Shiki syntax highlighter setup
```

---

## 🌍 Languages Covered

| Language | Roadmap | Deep Lessons | Cheat Sheet |
|----------|---------|--------------|-------------|
| HTML & CSS | ✅ | ✅ (CSS track) | ✅ |
| JavaScript | ✅ | ✅ 4 lessons | ✅ |
| TypeScript | ✅ | ✅ 3 lessons | ✅ |
| Python | ✅ | ✅ 3 lessons | ✅ |
| Go | ✅ | ✅ 3 lessons | ✅ |
| Rust | ✅ | ✅ 2 lessons | ✅ |
| SQL | ✅ | ✅ 3 lessons | ✅ |
| React / Next.js | ✅ | 🔜 coming | ✅ |
| C / C++ | ✅ | 🔜 coming | ✅ |

---

## 🤝 Contributing

Contributions are welcome! Whether it's:
- Adding new lessons
- Fixing typos or code bugs
- Improving the UI
- Adding new languages

```bash
# Fork the repo, create a branch, make your changes, open a PR
git checkout -b feature/my-new-lesson
git commit -m "add: Node.js async lesson"
git push origin feature/my-new-lesson
```

---

## 📄 License

MIT — free to use, fork, modify, and share.

---

<div align="center">

**Built with ❤️ to make programming education free and actually good.**

*If this helped you, give it a ⭐ — it means a lot.*

</div>
