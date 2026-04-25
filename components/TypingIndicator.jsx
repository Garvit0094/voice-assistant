'use client'

export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-4 py-3 animate-fade-in">
      <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce-dot" style={{ animationDelay: '0ms' }} />
      <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce-dot" style={{ animationDelay: '160ms' }} />
      <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce-dot" style={{ animationDelay: '320ms' }} />
    </div>
  )
}