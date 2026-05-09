export interface LearningPath {
  slug: string
  title: string
  tagline: string
  icon: string
  color: string
  duration: string
  xpReward: number
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  prerequisites: string[]
  description: string
  outcomes: string[]
  phases: PathPhase[]
  jobs: string[]
  avgSalary: string
}

export interface PathPhase {
  title: string
  weeks: string
  steps: PathStep[]
}

export interface PathStep {
  id: string
  title: string
  type: 'read' | 'watch' | 'practice' | 'project' | 'challenge'
  xp: number
  link?: string
  desc?: string
}

export const paths: LearningPath[] = [
  {
    slug: 'beginner-programmer',
    title: 'Beginner Programmer',
    tagline: 'Zero to writing real code',
    icon: '🌱',
    color: '#3fb950',
    duration: '8–12 weeks',
    xpReward: 1000,
    difficulty: 'beginner',
    prerequisites: [],
    description: 'Start from absolute zero. Learn how computers work, write your first programs, and build a foundation that will last your entire career.',
    outcomes: [
      'Understand how computers and programs work',
      'Write and run Python scripts',
      'Solve basic algorithmic problems',
      'Use Git to track your code',
      'Build 3 small real projects',
    ],
    jobs: ['Junior Developer (with more study)', 'Automation Tester', 'Technical Support'],
    avgSalary: 'Foundation for all developer roles',
    phases: [
      {
        title: 'Phase 1 — How Computers Work',
        weeks: 'Week 1–2',
        steps: [
          { id: 'bp-1', title: 'CS50 Week 0: Scratch', type: 'watch', xp: 50, link: 'https://cs50.harvard.edu/x', desc: 'Computational thinking without code' },
          { id: 'bp-2', title: 'Binary, bits, and bytes', type: 'read', xp: 30, link: 'https://code.org/curriculum/course3/1/Teacher' },
          { id: 'bp-3', title: 'How the internet works (30 min)', type: 'watch', xp: 30, link: 'https://www.youtube.com/watch?v=7_LPdttKXPc' },
          { id: 'bp-4', title: 'Install Python + VS Code', type: 'practice', xp: 40 },
        ],
      },
      {
        title: 'Phase 2 — Python Basics',
        weeks: 'Week 3–5',
        steps: [
          { id: 'bp-5', title: 'Variables, types, operators', type: 'read', xp: 50, link: 'https://docs.python.org/3/tutorial/' },
          { id: 'bp-6', title: 'Functions and loops', type: 'practice', xp: 60 },
          { id: 'bp-7', title: 'Lists and dictionaries', type: 'practice', xp: 60 },
          { id: 'bp-8', title: 'Project: Number guessing game', type: 'project', xp: 100 },
          { id: 'bp-9', title: 'Project: Simple calculator', type: 'project', xp: 100 },
        ],
      },
      {
        title: 'Phase 3 — Developer Workflow',
        weeks: 'Week 6–8',
        steps: [
          { id: 'bp-10', title: 'Git fundamentals', type: 'practice', xp: 70, link: 'https://git-scm.com/book' },
          { id: 'bp-11', title: 'Command line basics', type: 'practice', xp: 50 },
          { id: 'bp-12', title: 'Push your first repo to GitHub', type: 'project', xp: 80 },
          { id: 'bp-13', title: 'Project: Text-based adventure game', type: 'project', xp: 150 },
        ],
      },
    ],
  },
  {
    slug: 'frontend-developer',
    title: 'Frontend Developer',
    tagline: 'Build everything users see and interact with',
    icon: '🎨',
    color: '#61dafb',
    duration: '16–24 weeks',
    xpReward: 2500,
    difficulty: 'intermediate',
    prerequisites: ['Basic computer skills'],
    description: 'Master HTML, CSS, JavaScript, and React to build modern, beautiful, responsive web interfaces. This is the most in-demand developer role.',
    outcomes: [
      'Build pixel-perfect responsive UIs',
      'Write modern JavaScript & TypeScript',
      'Build React apps with hooks and state management',
      'Work with APIs and real data',
      'Deploy to production with Vercel/Netlify',
    ],
    jobs: ['Frontend Developer', 'UI Developer', 'React Developer', 'Web Developer'],
    avgSalary: '$65k–$120k',
    phases: [
      {
        title: 'Phase 1 — HTML & CSS',
        weeks: 'Week 1–4',
        steps: [
          { id: 'fe-1', title: 'HTML structure & semantic elements', type: 'read', xp: 50, link: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
          { id: 'fe-2', title: 'CSS box model & selectors', type: 'read', xp: 50 },
          { id: 'fe-3', title: 'Flexbox Froggy', type: 'practice', xp: 60, link: 'https://flexboxfroggy.com' },
          { id: 'fe-4', title: 'CSS Grid Garden', type: 'practice', xp: 60, link: 'https://cssgridgarden.com' },
          { id: 'fe-5', title: 'Project: Build your portfolio page', type: 'project', xp: 200 },
        ],
      },
      {
        title: 'Phase 2 — JavaScript',
        weeks: 'Week 5–10',
        steps: [
          { id: 'fe-6', title: 'JS fundamentals (javascript.info)', type: 'read', xp: 80, link: 'https://javascript.info' },
          { id: 'fe-7', title: 'DOM manipulation & events', type: 'practice', xp: 70 },
          { id: 'fe-8', title: 'Fetch API & async/await', type: 'practice', xp: 80 },
          { id: 'fe-9', title: 'Project: Weather app using OpenWeather API', type: 'project', xp: 200 },
          { id: 'fe-10', title: 'Project: Todo list with localStorage', type: 'project', xp: 150 },
        ],
      },
      {
        title: 'Phase 3 — React & TypeScript',
        weeks: 'Week 11–18',
        steps: [
          { id: 'fe-11', title: 'React docs: Learn section', type: 'read', xp: 100, link: 'https://react.dev/learn' },
          { id: 'fe-12', title: 'TypeScript basics', type: 'read', xp: 80 },
          { id: 'fe-13', title: 'State management with useContext', type: 'practice', xp: 80 },
          { id: 'fe-14', title: 'Next.js App Router fundamentals', type: 'read', xp: 80, link: 'https://nextjs.org/docs' },
          { id: 'fe-15', title: 'Project: Full blog with Next.js', type: 'project', xp: 300 },
          { id: 'fe-16', title: 'Deploy to Vercel', type: 'practice', xp: 100 },
        ],
      },
    ],
  },
  {
    slug: 'backend-developer',
    title: 'Backend Developer',
    tagline: 'Power the logic behind every app',
    icon: '⚙️',
    color: '#3572A5',
    duration: '20–28 weeks',
    xpReward: 3000,
    difficulty: 'intermediate',
    prerequisites: ['Basic programming knowledge'],
    description: 'Build APIs, work with databases, handle authentication, and architect scalable server-side systems that power real applications.',
    outcomes: [
      'Build REST and GraphQL APIs',
      'Design and query relational databases',
      'Implement authentication and authorization',
      'Deploy with Docker and cloud services',
      'Write production-ready, tested code',
    ],
    jobs: ['Backend Developer', 'API Developer', 'Node.js Developer', 'Python Developer'],
    avgSalary: '$75k–$130k',
    phases: [
      {
        title: 'Phase 1 — Python & Core Concepts',
        weeks: 'Week 1–6',
        steps: [
          { id: 'be-1', title: 'Python fundamentals', type: 'read', xp: 100, link: 'https://docs.python.org/3/tutorial/' },
          { id: 'be-2', title: 'HTTP protocol & REST concepts', type: 'read', xp: 60 },
          { id: 'be-3', title: 'SQL — SELECT, JOIN, aggregate', type: 'practice', xp: 80, link: 'https://sqlzoo.net' },
          { id: 'be-4', title: 'Project: Command-line todo app', type: 'project', xp: 150 },
        ],
      },
      {
        title: 'Phase 2 — APIs & Databases',
        weeks: 'Week 7–16',
        steps: [
          { id: 'be-5', title: 'FastAPI or Express.js basics', type: 'read', xp: 100 },
          { id: 'be-6', title: 'PostgreSQL with an ORM', type: 'practice', xp: 100 },
          { id: 'be-7', title: 'Authentication: JWT & sessions', type: 'practice', xp: 100 },
          { id: 'be-8', title: 'Project: REST API with auth', type: 'project', xp: 300 },
          { id: 'be-9', title: 'Project: URL shortener', type: 'project', xp: 200 },
        ],
      },
      {
        title: 'Phase 3 — Production & DevOps',
        weeks: 'Week 17–24',
        steps: [
          { id: 'be-10', title: 'Docker fundamentals', type: 'read', xp: 100 },
          { id: 'be-11', title: 'CI/CD with GitHub Actions', type: 'practice', xp: 100 },
          { id: 'be-12', title: 'Deploy to Railway / Render', type: 'practice', xp: 80 },
          { id: 'be-13', title: 'Project: Full API with Docker deploy', type: 'project', xp: 400 },
        ],
      },
    ],
  },
  {
    slug: 'python-automation',
    title: 'Python Automation',
    tagline: 'Automate the boring stuff — and the interesting stuff',
    icon: '🤖',
    color: '#f7df1e',
    duration: '8–12 weeks',
    xpReward: 1500,
    difficulty: 'beginner',
    prerequisites: ['Basic Python'],
    description: 'Use Python to automate repetitive tasks, scrape websites, manipulate files, send emails, and build bots. Save yourself thousands of hours.',
    outcomes: [
      'Automate file and folder operations',
      'Scrape websites with BeautifulSoup & Playwright',
      'Work with Excel, PDFs, and emails via Python',
      'Build Telegram and Discord bots',
      'Schedule tasks and run scripts on a server',
    ],
    jobs: ['Automation Engineer', 'QA Automation', 'DevOps Engineer', 'Data Engineer'],
    avgSalary: '$60k–$110k',
    phases: [
      {
        title: 'Phase 1 — File & System Automation',
        weeks: 'Week 1–3',
        steps: [
          { id: 'pa-1', title: 'os, pathlib — work with files', type: 'read', xp: 60 },
          { id: 'pa-2', title: 'shutil — move, copy, archive', type: 'practice', xp: 60 },
          { id: 'pa-3', title: 'Project: Folder organizer script', type: 'project', xp: 150 },
          { id: 'pa-4', title: 'Project: Bulk file renamer', type: 'project', xp: 120 },
        ],
      },
      {
        title: 'Phase 2 — Web Scraping',
        weeks: 'Week 4–7',
        steps: [
          { id: 'pa-5', title: 'requests + BeautifulSoup basics', type: 'read', xp: 80, link: 'https://www.crummy.com/software/BeautifulSoup/bs4/doc/' },
          { id: 'pa-6', title: 'Playwright for JS-rendered pages', type: 'read', xp: 100 },
          { id: 'pa-7', title: 'Project: News headline scraper', type: 'project', xp: 150 },
          { id: 'pa-8', title: 'Project: Job listing scraper', type: 'project', xp: 200 },
        ],
      },
      {
        title: 'Phase 3 — Bots & Scheduling',
        weeks: 'Week 8–12',
        steps: [
          { id: 'pa-9', title: 'Discord bot with discord.py', type: 'practice', xp: 120 },
          { id: 'pa-10', title: 'Telegram bot with python-telegram-bot', type: 'practice', xp: 120 },
          { id: 'pa-11', title: 'Schedule tasks with cron / APScheduler', type: 'practice', xp: 80 },
          { id: 'pa-12', title: 'Project: Price tracker with alerts', type: 'project', xp: 250 },
        ],
      },
    ],
  },
  {
    slug: 'cybersecurity-basics',
    title: 'Cybersecurity Basics',
    tagline: 'Learn to think like an attacker to defend like a pro',
    icon: '🔒',
    color: '#f85149',
    duration: '12–16 weeks',
    xpReward: 2000,
    difficulty: 'intermediate',
    prerequisites: ['Basic networking', 'Basic Linux'],
    description: 'Understand how attacks work, practice in legal sandboxes, learn defensive security, and start your path toward ethical hacking and security engineering.',
    outcomes: [
      'Understand common attacks (XSS, SQLi, MITM, phishing)',
      'Use Kali Linux and security tools',
      'Solve beginner CTF challenges',
      'Understand networks and protocols',
      'Read and write basic security reports',
    ],
    jobs: ['Security Analyst', 'Penetration Tester', 'SOC Analyst', 'Security Engineer'],
    avgSalary: '$70k–$140k',
    phases: [
      {
        title: 'Phase 1 — Foundations',
        weeks: 'Week 1–4',
        steps: [
          { id: 'cs-1', title: 'Networking fundamentals (TCP/IP, DNS, HTTP)', type: 'read', xp: 80 },
          { id: 'cs-2', title: 'Linux command line for hackers', type: 'practice', xp: 80, link: 'https://overthewire.org/wargames/bandit/' },
          { id: 'cs-3', title: 'OverTheWire: Bandit (first 10 levels)', type: 'challenge', xp: 150 },
          { id: 'cs-4', title: 'TryHackMe: Pre-security path', type: 'practice', xp: 100, link: 'https://tryhackme.com/path/outline/presecurity' },
        ],
      },
      {
        title: 'Phase 2 — Attacks & Defenses',
        weeks: 'Week 5–10',
        steps: [
          { id: 'cs-5', title: 'Web vulnerabilities: OWASP Top 10', type: 'read', xp: 100, link: 'https://owasp.org/www-project-top-ten/' },
          { id: 'cs-6', title: 'SQL injection practice (DVWA)', type: 'challenge', xp: 150 },
          { id: 'cs-7', title: 'XSS & CSRF attacks', type: 'practice', xp: 100 },
          { id: 'cs-8', title: 'TryHackMe: Jr Penetration Tester', type: 'practice', xp: 200, link: 'https://tryhackme.com/path/outline/jrpenetrationtester' },
        ],
      },
      {
        title: 'Phase 3 — CTF & Real Skills',
        weeks: 'Week 11–16',
        steps: [
          { id: 'cs-9', title: 'Solve 5 HackTheBox Starting Point machines', type: 'challenge', xp: 300, link: 'https://www.hackthebox.com' },
          { id: 'cs-10', title: 'Write a basic penetration test report', type: 'project', xp: 200 },
          { id: 'cs-11', title: 'Set up a home lab with VMs', type: 'practice', xp: 150 },
        ],
      },
    ],
  },
  {
    slug: 'ai-engineer',
    title: 'AI Engineer',
    tagline: 'Build products with AI — not just use them',
    icon: '🧠',
    color: '#bc8cff',
    duration: '20–28 weeks',
    xpReward: 3500,
    difficulty: 'advanced',
    prerequisites: ['Python', 'Basic math (algebra, stats)'],
    description: 'Go from using AI tools to building them. Learn ML fundamentals, deep learning, LLM integration, and how to ship AI-powered products.',
    outcomes: [
      'Understand ML algorithms and when to use them',
      'Train and fine-tune neural networks',
      'Build apps with OpenAI, Anthropic, and Ollama',
      'Use LangChain, vector databases, and RAG',
      'Deploy ML models to production',
    ],
    jobs: ['AI Engineer', 'ML Engineer', 'LLM Developer', 'Data Scientist'],
    avgSalary: '$100k–$200k',
    phases: [
      {
        title: 'Phase 1 — Math & Python for ML',
        weeks: 'Week 1–5',
        steps: [
          { id: 'ai-1', title: 'Linear algebra essentials (3Blue1Brown)', type: 'watch', xp: 80, link: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab' },
          { id: 'ai-2', title: 'Statistics & probability basics', type: 'read', xp: 80 },
          { id: 'ai-3', title: 'NumPy, Pandas, Matplotlib', type: 'practice', xp: 100 },
          { id: 'ai-4', title: 'Project: Data analysis on a real dataset', type: 'project', xp: 200 },
        ],
      },
      {
        title: 'Phase 2 — Machine Learning',
        weeks: 'Week 6–14',
        steps: [
          { id: 'ai-5', title: 'fast.ai Practical Deep Learning (free)', type: 'watch', xp: 200, link: 'https://course.fast.ai' },
          { id: 'ai-6', title: 'scikit-learn: classification & regression', type: 'practice', xp: 100 },
          { id: 'ai-7', title: 'Neural networks from scratch (Andrej Karpathy)', type: 'watch', xp: 150, link: 'https://www.youtube.com/@AndrejKarpathy' },
          { id: 'ai-8', title: 'Project: Train an image classifier', type: 'project', xp: 300 },
        ],
      },
      {
        title: 'Phase 3 — LLMs & AI Products',
        weeks: 'Week 15–24',
        steps: [
          { id: 'ai-9', title: 'OpenAI / Anthropic API fundamentals', type: 'read', xp: 100 },
          { id: 'ai-10', title: 'RAG systems with vector databases', type: 'practice', xp: 150 },
          { id: 'ai-11', title: 'LangChain / LlamaIndex', type: 'read', xp: 120 },
          { id: 'ai-12', title: 'Project: Build an AI chatbot with your own docs', type: 'project', xp: 400 },
          { id: 'ai-13', title: 'Project: AI code reviewer', type: 'project', xp: 400 },
        ],
      },
    ],
  },
  {
    slug: 'full-stack-developer',
    title: 'Full Stack Developer',
    tagline: 'Own the entire product — front to back',
    icon: '🚀',
    color: '#58a6ff',
    duration: '32–48 weeks',
    xpReward: 5000,
    difficulty: 'advanced',
    prerequisites: ['HTML/CSS basics helpful'],
    description: 'The complete package. Build the UI, the API, the database, handle auth, and deploy it all yourself. This is what lets you ship complete products solo.',
    outcomes: [
      'Build complete web apps from scratch',
      'Design and implement relational databases',
      'Implement auth, payments, and real-time features',
      'Deploy and manage production infrastructure',
      'Lead technical decisions on a team',
    ],
    jobs: ['Full Stack Developer', 'Software Engineer', 'Technical Co-Founder', 'Indie Developer'],
    avgSalary: '$80k–$150k',
    phases: [
      {
        title: 'Phase 1 — Frontend (Weeks 1–16)',
        weeks: 'Week 1–16',
        steps: [
          { id: 'fs-1', title: 'Complete Frontend Developer path', type: 'read', xp: 1000, link: '/paths/frontend-developer' },
        ],
      },
      {
        title: 'Phase 2 — Backend (Weeks 17–32)',
        weeks: 'Week 17–32',
        steps: [
          { id: 'fs-2', title: 'Complete Backend Developer path', type: 'read', xp: 1000, link: '/paths/backend-developer' },
        ],
      },
      {
        title: 'Phase 3 — Integration & Deployment',
        weeks: 'Week 33–44',
        steps: [
          { id: 'fs-3', title: 'Next.js full-stack app with Prisma + Postgres', type: 'project', xp: 500 },
          { id: 'fs-4', title: 'Auth with NextAuth.js', type: 'practice', xp: 150 },
          { id: 'fs-5', title: 'Stripe payments integration', type: 'practice', xp: 150 },
          { id: 'fs-6', title: 'Real-time with WebSockets / Pusher', type: 'practice', xp: 150 },
          { id: 'fs-7', title: 'Project: Build and ship a SaaS product', type: 'project', xp: 1000 },
        ],
      },
    ],
  },
]

export const getPath = (slug: string) => paths.find((p) => p.slug === slug)
