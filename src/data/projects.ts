export type ProjectDifficulty = 'beginner' | 'intermediate' | 'advanced'
export type ProjectCategory = 'web' | 'python' | 'cli' | 'api' | 'ai' | 'game' | 'security'

export interface Project {
  id: string
  title: string
  tagline: string
  icon: string
  difficulty: ProjectDifficulty
  category: ProjectCategory
  xpReward: number
  duration: string
  tech: string[]
  description: string
  whatYouLearn: string[]
  steps: string[]
  hints: string[]
  stretchGoals: string[]
  inspiration?: string
}

export const projects: Project[] = [
  {
    id: 'calculator',
    title: 'Calculator',
    tagline: 'Your first real JavaScript project',
    icon: '🔢',
    difficulty: 'beginner',
    category: 'web',
    xpReward: 150,
    duration: '1–2 days',
    tech: ['HTML', 'CSS', 'JavaScript'],
    description: 'Build a fully working calculator in the browser. It sounds simple but forces you to handle events, DOM manipulation, and state.',
    whatYouLearn: ['Event listeners', 'DOM manipulation', 'State management basics', 'CSS Grid for layouts'],
    steps: [
      'Create the HTML layout with buttons and a display',
      'Style it with CSS Grid to look like a real calculator',
      'Handle button clicks and build the input string',
      'Evaluate the expression safely (no eval!)',
      'Handle edge cases: divide by zero, decimal points, etc.',
    ],
    hints: [
      'Store the current expression as a string and display it',
      'Use a separate variable for the result vs. in-progress input',
      'Use CSS Grid: grid-template-columns: repeat(4, 1fr)',
    ],
    stretchGoals: ['Add keyboard support', 'Add a history panel', 'Add scientific mode (sin, cos, sqrt)'],
  },
  {
    id: 'login-system',
    title: 'Login System',
    tagline: 'Auth is the #1 skill every backend dev needs',
    icon: '🔑',
    difficulty: 'intermediate',
    category: 'api',
    xpReward: 350,
    duration: '3–5 days',
    tech: ['Node.js', 'Express', 'PostgreSQL', 'bcrypt', 'JWT'],
    description: 'Build a complete authentication system: registration, login, password hashing, JWT tokens, and protected routes. This pattern is in every real app.',
    whatYouLearn: ['Password hashing with bcrypt', 'JWT creation and verification', 'Protected API routes', 'Database schema design', 'HTTP cookies vs localStorage'],
    steps: [
      'Set up Express server with PostgreSQL connection',
      'Create users table with email, password_hash columns',
      'Build POST /register — hash password, insert user',
      'Build POST /login — verify password, return JWT',
      'Build a protected GET /me route that verifies the token',
      'Add logout by clearing the token on the client',
    ],
    hints: [
      'Never store plain-text passwords — always bcrypt.hash()',
      'Set JWT expiry: jwt.sign(payload, secret, { expiresIn: "7d" })',
      'Use httpOnly cookies for tokens — more secure than localStorage',
    ],
    stretchGoals: ['Add email verification', 'Add "forgot password" flow', 'Add OAuth (Google login)', 'Add rate limiting on login'],
  },
  {
    id: 'discord-bot',
    title: 'Discord Bot',
    tagline: 'Build something your whole server will actually use',
    icon: '🤖',
    difficulty: 'intermediate',
    category: 'python',
    xpReward: 300,
    duration: '2–4 days',
    tech: ['Python', 'discord.py', 'asyncio'],
    description: 'Create a real Discord bot that responds to commands, plays music, or runs mini-games. Discord bots are one of the best ways to learn async Python.',
    whatYouLearn: ['Python async/await', 'Event-driven programming', 'Working with APIs', 'Deploying a long-running process'],
    steps: [
      'Create a Discord application at discord.com/developers',
      'Install discord.py and set up bot token in .env',
      'Create the bot client and add a basic ping/pong command',
      'Add slash commands using the app_commands decorator',
      'Add a fun command (joke, quote, weather, etc.)',
      'Deploy to Railway or a free VPS',
    ],
    hints: [
      'Never hard-code your bot token — use python-dotenv',
      'Use @bot.event for on_message, @bot.command for commands',
      'discord.py requires Python 3.8+',
    ],
    stretchGoals: ['Add a leveling/XP system for server members', 'Add music playback with yt-dlp', 'Add moderation commands', 'Connect to an external API'],
  },
  {
    id: 'portfolio',
    title: 'Developer Portfolio',
    tagline: 'The project that gets you hired',
    icon: '💼',
    difficulty: 'beginner',
    category: 'web',
    xpReward: 200,
    duration: '3–7 days',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    description: 'Build a professional portfolio that showcases your work. This is the single most important project you can build — it opens real doors.',
    whatYouLearn: ['Next.js App Router', 'Static site generation', 'Responsive design', 'Deployment to Vercel', 'SEO basics'],
    steps: [
      'Plan sections: Hero, About, Skills, Projects, Contact',
      'Set up Next.js with Tailwind CSS',
      'Build the hero section with your name and tagline',
      'Add a projects section with cards linking to GitHub/live',
      'Add a contact form (use Resend or Formspree for email)',
      'Deploy to Vercel and connect a custom domain',
    ],
    hints: [
      'Keep it minimal — clean > complex',
      'Show 3–4 real projects, not 10 mediocre ones',
      'Add your GitHub, LinkedIn, and email clearly',
    ],
    stretchGoals: ['Add a blog section', 'Animate with Framer Motion', 'Add dark/light mode toggle', 'Track visitors with Plausible analytics'],
  },
  {
    id: 'ai-chatbot',
    title: 'AI Chatbot',
    tagline: 'Build what everyone is talking about',
    icon: '💬',
    difficulty: 'intermediate',
    category: 'ai',
    xpReward: 400,
    duration: '3–6 days',
    tech: ['Next.js', 'TypeScript', 'OpenAI API / Anthropic API', 'Tailwind CSS'],
    description: 'Build a full-stack AI chatbot with streaming responses, conversation history, and a clean UI. This is the most in-demand skill right now.',
    whatYouLearn: ['Calling LLM APIs', 'Streaming responses to the UI', 'Managing conversation state', 'System prompts and context', 'Building chat UIs'],
    steps: [
      'Set up Next.js with an API route for chat',
      'Integrate the OpenAI or Anthropic API',
      'Stream the response back to the client',
      'Build the chat UI: message list + input box',
      'Add conversation history (last N messages as context)',
      'Add a system prompt to give the bot a persona',
    ],
    hints: [
      'Use the Vercel AI SDK — it handles streaming beautifully',
      'Limit conversation history to ~10 messages to save tokens',
      'Store your API key in .env.local — never commit it',
    ],
    stretchGoals: ['Add markdown rendering for code blocks', 'Let users choose the model/temperature', 'Add RAG with your own documents', 'Add voice input/output'],
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    tagline: 'CRUD + charts — a classic full-stack project',
    icon: '💰',
    difficulty: 'intermediate',
    category: 'web',
    xpReward: 300,
    duration: '4–7 days',
    tech: ['React', 'TypeScript', 'Supabase', 'Chart.js'],
    description: 'Build a full-stack expense tracker with categories, charts, and user accounts. This covers everything: CRUD, auth, data viz, and deployment.',
    whatYouLearn: ['Full-stack CRUD operations', 'Supabase (Postgres + Auth)', 'Data visualization with charts', 'Date handling and filtering'],
    steps: [
      'Design the data model: expenses (id, user_id, amount, category, date, note)',
      'Set up Supabase project with auth',
      'Build add/edit/delete expense forms',
      'Show expenses in a filterable table',
      'Add a chart: spending by category (pie or bar)',
      'Deploy to Vercel',
    ],
    hints: [
      'Supabase Row Level Security ensures users only see their own data',
      'Use date-fns for date manipulation',
      'recharts is easier to set up than Chart.js in React',
    ],
    stretchGoals: ['Add monthly budget limits with warnings', 'Export to CSV', 'Add recurring expenses', 'SMS alerts when over budget (Twilio)'],
  },
  {
    id: 'web-scraper',
    title: 'Web Scraper',
    tagline: 'Extract any data from any website',
    icon: '🕷️',
    difficulty: 'beginner',
    category: 'python',
    xpReward: 200,
    duration: '1–3 days',
    tech: ['Python', 'requests', 'BeautifulSoup', 'pandas'],
    description: 'Build a scraper that extracts real data from a website and saves it to a CSV. A fundamental automation skill every Python developer needs.',
    whatYouLearn: ['HTTP requests with Python', 'HTML parsing', 'Data extraction and cleaning', 'Saving to CSV / Excel'],
    steps: [
      'Choose a target site (Hacker News, Books to Scrape, etc.)',
      'Inspect the HTML structure in DevTools',
      'Fetch the page with requests.get()',
      'Parse with BeautifulSoup to extract titles, prices, etc.',
      'Handle pagination to get multiple pages',
      'Save results to a CSV with pandas',
    ],
    hints: [
      'Start with books.toscrape.com — it was built for practice',
      'Add time.sleep(1) between requests to be polite',
      'Use a User-Agent header to avoid blocks',
    ],
    stretchGoals: ['Use Playwright for JS-heavy sites', 'Schedule the scraper with cron', 'Send results by email', 'Store in a database instead of CSV'],
  },
  {
    id: 'cli-tool',
    title: 'CLI Tool',
    tagline: 'Build the tools you wish existed',
    icon: '⌨️',
    difficulty: 'intermediate',
    category: 'cli',
    xpReward: 250,
    duration: '2–4 days',
    tech: ['Python or Node.js', 'argparse / commander.js'],
    description: 'Build a useful command-line tool that solves a real problem. CLIs are used by millions of developers daily — building one teaches you architecture and UX.',
    whatYouLearn: ['Argument parsing', 'stdin/stdout piping', 'Config files', 'Publishing to npm or PyPI'],
    steps: [
      'Decide what problem your tool solves',
      'Parse arguments with argparse (Python) or commander.js (Node)',
      'Implement the core functionality',
      'Add help text and error messages',
      'Make it executable and add to PATH',
      'Publish to npm or PyPI',
    ],
    hints: [
      'Ideas: markdown to HTML converter, image resizer, code formatter, readme generator',
      'Rich (Python) or chalk (Node) make beautiful terminal output',
      'Test with subprocess in Python or child_process in Node',
    ],
    stretchGoals: ['Add a config file (~/.config/yourtool)', 'Add interactive prompts with inquirer', 'Add shell completion', 'Write tests'],
  },
]

export const getProject = (id: string) => projects.find((p) => p.id === id)
export const getProjectsByDifficulty = (d: ProjectDifficulty) => projects.filter((p) => p.difficulty === d)
export const getProjectsByCategory = (c: ProjectCategory) => projects.filter((p) => p.category === c)
