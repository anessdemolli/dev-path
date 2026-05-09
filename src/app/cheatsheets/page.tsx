import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cheat Sheets',
  description: 'Quick-reference syntax cards for every language',
}

interface SheetSection {
  title: string
  items: { label: string; code: string }[]
}

interface Sheet {
  slug: string
  name: string
  icon: string
  color: string
  sections: SheetSection[]
}

const sheets: Sheet[] = [
  {
    slug: 'git',
    name: 'Git',
    icon: '🔀',
    color: '#f05032',
    sections: [
      {
        title: 'Setup',
        items: [
          { label: 'Set username', code: 'git config --global user.name "Name"' },
          { label: 'Set email', code: 'git config --global user.email "you@example.com"' },
          { label: 'Init repo', code: 'git init' },
          { label: 'Clone', code: 'git clone <url>' },
        ],
      },
      {
        title: 'Staging & Committing',
        items: [
          { label: 'Check status', code: 'git status' },
          { label: 'Stage file', code: 'git add <file>' },
          { label: 'Stage all', code: 'git add .' },
          { label: 'Commit', code: 'git commit -m "message"' },
          { label: 'Stage + commit', code: 'git commit -am "message"' },
        ],
      },
      {
        title: 'Branching',
        items: [
          { label: 'List branches', code: 'git branch' },
          { label: 'Create branch', code: 'git branch <name>' },
          { label: 'Switch branch', code: 'git checkout <name>' },
          { label: 'Create + switch', code: 'git checkout -b <name>' },
          { label: 'Merge branch', code: 'git merge <name>' },
          { label: 'Delete branch', code: 'git branch -d <name>' },
        ],
      },
      {
        title: 'Remote',
        items: [
          { label: 'Add remote', code: 'git remote add origin <url>' },
          { label: 'Push', code: 'git push origin <branch>' },
          { label: 'Pull', code: 'git pull origin <branch>' },
          { label: 'Fetch', code: 'git fetch' },
          { label: 'List remotes', code: 'git remote -v' },
        ],
      },
      {
        title: 'History & Diff',
        items: [
          { label: 'View log', code: 'git log --oneline' },
          { label: 'Diff staged', code: 'git diff --staged' },
          { label: 'Diff branch', code: 'git diff main..feature' },
          { label: 'Blame', code: 'git blame <file>' },
          { label: 'Stash', code: 'git stash' },
          { label: 'Pop stash', code: 'git stash pop' },
        ],
      },
    ],
  },
  {
    slug: 'linux-bash',
    name: 'Linux / Bash',
    icon: '🐧',
    color: '#fcc624',
    sections: [
      {
        title: 'Navigation',
        items: [
          { label: 'Print working dir', code: 'pwd' },
          { label: 'List files', code: 'ls -la' },
          { label: 'Change dir', code: 'cd <dir>' },
          { label: 'Go home', code: 'cd ~' },
          { label: 'Go up', code: 'cd ..' },
        ],
      },
      {
        title: 'Files & Dirs',
        items: [
          { label: 'Create file', code: 'touch file.txt' },
          { label: 'Create dir', code: 'mkdir -p dir/sub' },
          { label: 'Copy', code: 'cp src dest' },
          { label: 'Move/rename', code: 'mv src dest' },
          { label: 'Delete file', code: 'rm file.txt' },
          { label: 'Delete dir', code: 'rm -rf dir/' },
          { label: 'Read file', code: 'cat file.txt' },
        ],
      },
      {
        title: 'Search',
        items: [
          { label: 'Find files', code: 'find . -name "*.js"' },
          { label: 'Search content', code: 'grep -r "term" .' },
          { label: 'Search + line', code: 'grep -n "term" file' },
          { label: 'Fast search', code: 'rg "term"' },
        ],
      },
      {
        title: 'Processes',
        items: [
          { label: 'List processes', code: 'ps aux' },
          { label: 'Interactive', code: 'htop' },
          { label: 'Kill by PID', code: 'kill -9 <pid>' },
          { label: 'Background run', code: 'command &' },
          { label: 'Foreground', code: 'fg' },
        ],
      },
      {
        title: 'Permissions',
        items: [
          { label: 'Change owner', code: 'chown user:group file' },
          { label: 'Change mode', code: 'chmod 755 file' },
          { label: 'Make executable', code: 'chmod +x script.sh' },
          { label: 'Run as root', code: 'sudo command' },
        ],
      },
    ],
  },
  {
    slug: 'javascript',
    name: 'JavaScript',
    icon: '⚡',
    color: '#f7df1e',
    sections: [
      {
        title: 'Variables',
        items: [
          { label: 'const (immutable ref)', code: 'const x = 42' },
          { label: 'let (block scope)', code: 'let y = "hello"' },
          { label: 'Destructuring', code: 'const { a, b } = obj' },
          { label: 'Array destructure', code: 'const [first, ...rest] = arr' },
          { label: 'Optional chain', code: 'obj?.prop?.nested' },
          { label: 'Nullish coalesce', code: 'val ?? "default"' },
        ],
      },
      {
        title: 'Functions',
        items: [
          { label: 'Arrow fn', code: 'const fn = (x) => x * 2' },
          { label: 'Default param', code: 'const fn = (x = 0) => x' },
          { label: 'Rest params', code: 'const fn = (...args) => args' },
          { label: 'Spread call', code: 'fn(...arr)' },
          { label: 'IIFE', code: '(() => { /* ... */ })()' },
        ],
      },
      {
        title: 'Array Methods',
        items: [
          { label: 'map', code: 'arr.map(x => x * 2)' },
          { label: 'filter', code: 'arr.filter(x => x > 0)' },
          { label: 'reduce', code: 'arr.reduce((acc, x) => acc + x, 0)' },
          { label: 'find', code: 'arr.find(x => x.id === id)' },
          { label: 'some / every', code: 'arr.some(x => x > 5)' },
          { label: 'flat', code: 'arr.flat(Infinity)' },
          { label: 'flatMap', code: 'arr.flatMap(x => [x, x])' },
        ],
      },
      {
        title: 'Async',
        items: [
          { label: 'Fetch JSON', code: 'const data = await fetch(url).then(r => r.json())' },
          { label: 'async fn', code: 'async function load() { ... }' },
          { label: 'try/catch', code: 'try { await fn() } catch(e) { }' },
          { label: 'Promise.all', code: 'await Promise.all([p1, p2])' },
          { label: 'Promise.allSettled', code: 'await Promise.allSettled([p1, p2])' },
        ],
      },
    ],
  },
  {
    slug: 'python',
    name: 'Python',
    icon: '🐍',
    color: '#3572A5',
    sections: [
      {
        title: 'Data Structures',
        items: [
          { label: 'List', code: 'lst = [1, 2, 3]' },
          { label: 'Dict', code: 'd = {"key": "val"}' },
          { label: 'Set', code: 's = {1, 2, 3}' },
          { label: 'Tuple', code: 't = (1, 2, 3)' },
          { label: 'List comp', code: '[x*2 for x in lst if x > 0]' },
          { label: 'Dict comp', code: '{k: v for k, v in d.items()}' },
        ],
      },
      {
        title: 'Functions',
        items: [
          { label: 'Function', code: 'def fn(x, y=0): return x + y' },
          { label: 'Lambda', code: 'fn = lambda x: x * 2' },
          { label: '*args', code: 'def fn(*args): ...' },
          { label: '**kwargs', code: 'def fn(**kwargs): ...' },
          { label: 'Type hints', code: 'def fn(x: int) -> str: ...' },
        ],
      },
      {
        title: 'File I/O',
        items: [
          { label: 'Read file', code: 'with open("f.txt") as f: data = f.read()' },
          { label: 'Write file', code: 'with open("f.txt", "w") as f: f.write(s)' },
          { label: 'Read lines', code: 'lines = f.readlines()' },
          { label: 'JSON load', code: 'import json; data = json.load(f)' },
          { label: 'JSON dump', code: 'json.dump(data, f, indent=2)' },
        ],
      },
      {
        title: 'Useful Builtins',
        items: [
          { label: 'Enumerate', code: 'for i, v in enumerate(lst): ...' },
          { label: 'Zip', code: 'for a, b in zip(l1, l2): ...' },
          { label: 'Map', code: 'list(map(fn, lst))' },
          { label: 'Filter', code: 'list(filter(fn, lst))' },
          { label: 'Sorted', code: 'sorted(lst, key=lambda x: x.val)' },
        ],
      },
    ],
  },
  {
    slug: 'typescript',
    name: 'TypeScript',
    icon: '🔷',
    color: '#3178c6',
    sections: [
      {
        title: 'Types',
        items: [
          { label: 'Type alias', code: 'type ID = string | number' },
          { label: 'Interface', code: 'interface User { name: string; age: number }' },
          { label: 'Optional prop', code: 'interface Cfg { timeout?: number }' },
          { label: 'Readonly', code: 'type ImmutableArr = Readonly<number[]>' },
          { label: 'Union', code: 'type Dir = "left" | "right" | "up" | "down"' },
          { label: 'Intersection', code: 'type AB = A & B' },
        ],
      },
      {
        title: 'Generics',
        items: [
          { label: 'Generic fn', code: 'function id<T>(x: T): T { return x }' },
          { label: 'Constrained', code: 'function len<T extends { length: number }>(x: T)' },
          { label: 'Partial', code: 'Partial<User> // all props optional' },
          { label: 'Required', code: 'Required<User> // all props required' },
          { label: 'Pick', code: 'Pick<User, "name" | "email">' },
          { label: 'Omit', code: 'Omit<User, "password">' },
          { label: 'Record', code: 'Record<string, number>' },
        ],
      },
      {
        title: 'Narrowing',
        items: [
          { label: 'typeof guard', code: 'if (typeof x === "string") { ... }' },
          { label: 'instanceof', code: 'if (x instanceof Date) { ... }' },
          { label: 'Discriminated union', code: 'if (shape.kind === "circle") { ... }' },
          { label: 'Type predicate', code: 'function isStr(x: unknown): x is string' },
          { label: 'Assertion', code: 'const el = doc.getElementById("id")!' },
        ],
      },
    ],
  },
]

export default function CheatSheetsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-[#e6edf3] mb-2">Cheat Sheets</h1>
        <p className="text-[#8b949e]">
          Quick-reference syntax cards. Click a section header to jump between languages.
        </p>
      </div>

      {/* Language tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {sheets.map((s) => (
          <a
            key={s.slug}
            href={`#${s.slug}`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm border border-[#30363d] bg-[#161b22] text-[#8b949e] hover:text-[#e6edf3] hover:border-[#58a6ff]/40 transition-all"
          >
            <span>{s.icon}</span>
            {s.name}
          </a>
        ))}
      </div>

      {/* Sheets */}
      <div className="space-y-16">
        {sheets.map((sheet) => (
          <section key={sheet.slug} id={sheet.slug} className="scroll-mt-20">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">{sheet.icon}</span>
              <h2 className="text-[#e6edf3] font-bold text-xl">{sheet.name}</h2>
              <span className="h-px flex-1 bg-[#30363d]" />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sheet.sections.map((section) => (
                <div
                  key={section.title}
                  className="bg-[#161b22] border border-[#30363d] rounded-lg overflow-hidden"
                >
                  <div
                    className="px-4 py-2.5 border-b border-[#30363d] text-xs font-semibold uppercase tracking-wider"
                    style={{ color: sheet.color }}
                  >
                    {section.title}
                  </div>
                  <div className="divide-y divide-[#21262d]">
                    {section.items.map((item) => (
                      <div key={item.label} className="px-4 py-2.5 flex flex-col gap-0.5">
                        <span className="text-[11px] text-[#6e7681]">{item.label}</span>
                        <code className="text-xs text-[#e6edf3] font-mono leading-relaxed break-all">
                          {item.code}
                        </code>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
