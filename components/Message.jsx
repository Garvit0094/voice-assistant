'use client'

export default function Message({ role, content, timestamp }) {
  const isUser = role === 'user'
  const time = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}>
      <div
        className={`max-w-[80%] px-4 py-3 rounded-2xl ${
          isUser
            ? 'message-user text-white rounded-br-md'
            : 'message-ai text-slate-100 rounded-bl-md border border-violet-500/10'
        }`}
      >
        <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">{content}</p>
        <p className={`text-xs mt-1 ${isUser ? 'text-white/60' : 'text-slate-500'}`}>
          {time}
        </p>
      </div>
    </div>
  )
}