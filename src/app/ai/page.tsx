'use client'

import { useState, useRef, useEffect } from 'react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const SYSTEM_PROMPT = `You are DevMentor, an expert programming tutor on DevRoadmap. You help learners:
- Explain code and concepts clearly, with examples
- Debug errors and explain why they happen
- Generate practice tasks tailored to the user's level
- Review code and suggest improvements
- Answer questions about any programming language

Be concise, practical, and encouraging. Use code examples when helpful. Format code in \`\`\` blocks.`

const quickActions = [
  { label: 'Explain this concept', prompt: 'Explain what a closure is in JavaScript with a real-world example.' },
  { label: 'Fix my bug', prompt: 'My Python code throws "TypeError: unsupported operand type(s) for +: \'int\' and \'str\'". What does this mean and how do I fix it?' },
  { label: 'Generate practice tasks', prompt: 'Give me 3 practice exercises for someone learning JavaScript arrays. Include easy, medium, and hard.' },
  { label: 'Code review', prompt: 'Review this Python function and tell me how to improve it:\n\ndef get_users(db):\n    users = []\n    for i in range(len(db)):\n        users.append(db[i])\n    return users' },
]

export default function AIPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [apiKey, setApiKey] = useState('')
  const [showKeyInput, setShowKeyInput] = useState(false)
  const [provider, setProvider] = useState<'anthropic' | 'openai'>('anthropic')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stored = localStorage.getItem('devroadmap_ai_key')
    const storedProvider = localStorage.getItem('devroadmap_ai_provider') as 'anthropic' | 'openai' | null
    if (stored) setApiKey(stored)
    if (storedProvider) setProvider(storedProvider)
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const saveKey = () => {
    localStorage.setItem('devroadmap_ai_key', apiKey)
    localStorage.setItem('devroadmap_ai_provider', provider)
    setShowKeyInput(false)
  }

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return
    if (!apiKey) { setShowKeyInput(true); return }

    const newMessages: Message[] = [...messages, { role: 'user', content: text }]
    setMessages(newMessages)
    setInput('')
    setLoading(true)

    try {
      let reply = ''

      if (provider === 'anthropic') {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
            'content-type': 'application/json',
            'anthropic-dangerous-direct-browser-access': 'true',
          },
          body: JSON.stringify({
            model: 'claude-3-5-haiku-20241022',
            max_tokens: 1024,
            system: SYSTEM_PROMPT,
            messages: newMessages,
          }),
        })
        const data = await res.json()
        reply = data.content?.[0]?.text ?? 'Sorry, something went wrong.'
      } else {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'content-type': 'application/json',
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              { role: 'system', content: SYSTEM_PROMPT },
              ...newMessages,
            ],
          }),
        })
        const data = await res.json()
        reply = data.choices?.[0]?.message?.content ?? 'Sorry, something went wrong.'
      }

      setMessages([...newMessages, { role: 'assistant', content: reply }])
    } catch (err) {
      setMessages([...newMessages, { role: 'assistant', content: '⚠️ Error connecting to AI. Check your API key and try again.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#e6edf3] mb-2">AI Mentor</h1>
          <p className="text-[#8b949e] text-sm">
            Ask anything — explain code, fix bugs, generate exercises, review your work.
          </p>
        </div>
        <button
          onClick={() => setShowKeyInput((v) => !v)}
          className="flex items-center gap-2 px-3 py-1.5 border border-[#30363d] rounded-md text-xs text-[#8b949e] hover:text-[#e6edf3] transition-colors"
        >
          {apiKey ? '🔑 Key set' : '🔑 Add API Key'}
        </button>
      </div>

      {/* API Key setup */}
      {showKeyInput && (
        <div className="bg-[#161b22] border border-[#d29922]/30 rounded-xl p-5 mb-6">
          <p className="text-sm text-[#e6edf3] font-medium mb-3">🔑 Connect your AI provider</p>
          <p className="text-xs text-[#8b949e] mb-4 leading-relaxed">
            Your API key is stored only in your browser (localStorage). It never leaves your device.
            Get a key from <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer" className="text-[#58a6ff] hover:underline">Anthropic</a> or{' '}
            <a href="https://platform.openai.com" target="_blank" rel="noopener noreferrer" className="text-[#58a6ff] hover:underline">OpenAI</a>.
          </p>
          <div className="flex gap-2 mb-3">
            {(['anthropic', 'openai'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setProvider(p)}
                className={`px-3 py-1.5 rounded-md text-xs border transition-all ${
                  provider === p
                    ? 'bg-[#21262d] border-[#58a6ff]/50 text-[#e6edf3]'
                    : 'border-[#30363d] text-[#8b949e]'
                }`}
              >
                {p === 'anthropic' ? '🟣 Anthropic API' : '🟢 GPT-4o mini (OpenAI)'}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={provider === 'anthropic' ? 'sk-ant-...' : 'sk-...'}
              className="flex-1 bg-[#0d1117] border border-[#30363d] rounded-md px-3 py-2 text-sm text-[#e6edf3] placeholder-[#6e7681] focus:outline-none focus:border-[#58a6ff]/50"
            />
            <button
              onClick={saveKey}
              className="px-4 py-2 bg-[#1f6feb] hover:bg-[#388bfd] text-white rounded-md text-sm font-medium transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      )}

      {/* Quick actions */}
      {messages.length === 0 && (
        <div className="grid sm:grid-cols-2 gap-3 mb-6">
          {quickActions.map((action) => (
            <button
              key={action.label}
              onClick={() => sendMessage(action.prompt)}
              className="text-left bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-3 hover:border-[#58a6ff]/40 transition-all group"
            >
              <p className="text-sm text-[#e6edf3] font-medium group-hover:text-[#58a6ff] transition-colors mb-1">
                {action.label}
              </p>
              <p className="text-xs text-[#6e7681] line-clamp-2">{action.prompt.slice(0, 80)}...</p>
            </button>
          ))}
        </div>
      )}

      {/* Chat messages */}
      {messages.length > 0 && (
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl mb-4 overflow-hidden">
          <div className="max-h-[500px] overflow-y-auto p-5 space-y-5">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm ${
                  msg.role === 'user' ? 'bg-[#1f6feb]/20 text-[#58a6ff]' : 'bg-[#21262d] text-[#e6edf3]'
                }`}>
                  {msg.role === 'user' ? '👤' : '🤖'}
                </div>
                <div className={`max-w-[85%] ${msg.role === 'user' ? 'text-right' : ''}`}>
                  <div className={`inline-block px-4 py-2.5 rounded-xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#1f6feb]/20 text-[#e6edf3] border border-[#1f6feb]/30'
                      : 'bg-[#21262d] text-[#e6edf3] border border-[#30363d]'
                  }`}>
                    <pre className="whitespace-pre-wrap font-sans">{msg.content}</pre>
                  </div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-[#21262d] flex items-center justify-center text-sm">🤖</div>
                <div className="bg-[#21262d] border border-[#30363d] rounded-xl px-4 py-2.5">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="w-1.5 h-1.5 bg-[#8b949e] rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </div>
      )}

      {/* Input */}
      <div className="flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendMessage(input))}
          placeholder={apiKey ? 'Ask anything — explain, debug, review...' : 'Add your API key above to start'}
          className="flex-1 bg-[#161b22] border border-[#30363d] rounded-xl px-4 py-3 text-sm text-[#e6edf3] placeholder-[#6e7681] focus:outline-none focus:border-[#58a6ff]/50 transition-colors"
        />
        <button
          onClick={() => sendMessage(input)}
          disabled={loading || !input.trim() || !apiKey}
          className="px-5 py-3 bg-[#1f6feb] hover:bg-[#388bfd] disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl text-sm font-medium transition-colors"
        >
          Send
        </button>
      </div>

      <p className="text-[11px] text-[#6e7681] mt-3 text-center">
        API key stored locally in your browser. Clear it anytime by clicking &quot;Key set&quot; above.
      </p>
    </div>
  )
}
