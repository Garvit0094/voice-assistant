'use client'

export default function MicButton({ isListening, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 ${
        isListening
          ? 'bg-red-500 listening-pulse'
          : 'bg-gradient-to-br from-violet-500 to-violet-400 hover:from-violet-400 hover:to-violet-300'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'glow-violet hover:scale-105'}`}
    >
      {isListening && (
        <>
          <span className="absolute inset-0 rounded-full bg-red-500 animate-pulse-ring" />
          <span className="absolute inset-0 rounded-full bg-red-500 animate-pulse-ring" style={{ animationDelay: '0.5s' }} />
        </>
      )}

      {isListening ? (
        <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" fill="currentColor" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" fill="white" />
        </svg>
      ) : (
        <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v2a3 3 0 01-3 3z" />
        </svg>
      )}
    </button>
  )
}