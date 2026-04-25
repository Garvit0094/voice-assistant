'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Header from '@/components/Header'
import ChatContainer from '@/components/ChatContainer'
import MicButton from '@/components/MicButton'
import Settings from '@/components/Settings'
import { initSpeechRecognition, startListening, stopListening, isRecognitionSupported } from '@/lib/speechRecognition'
import { speak } from '@/lib/speechSynthesis'

const DEFAULT_WAKE_WORD = 'Hey Nova'

export default function Home() {
  const [messages, setMessages] = useState([])
  const [isListening, setIsListening] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [error, setError] = useState(null)
  const [recognitionSupported, setRecognitionSupported] = useState(true)
  const [apiKeyConfigured, setApiKeyConfigured] = useState(null)
  const [wakeWord, setWakeWord] = useState(null)
  const [showSettings, setShowSettings] = useState(false)
  const [wakeWordActive, setWakeWordActive] = useState(false)
  const [wakeWordInitialized, setWakeWordInitialized] = useState(false)
  const [voiceSettings, setVoiceSettings] = useState(null)
  const errorRef = useRef(null)
  const wakeRecognitionRef = useRef(null)
  const isListeningRef = useRef(false)
  const isLoadingRef = useRef(false)
  const wakeWordRef = useRef(DEFAULT_WAKE_WORD)
  const voiceEnabledRef = useRef(true)
  const voiceSettingsRef = useRef(null)
  const wakeWordActiveRef = useRef(false)
  const sendToAIRef = useRef(null)

  useEffect(() => {
    errorRef.current = error
  }, [error])

  useEffect(() => {
    isListeningRef.current = isListening
  }, [isListening])

  useEffect(() => {
    isLoadingRef.current = isLoading
  }, [isLoading])

  useEffect(() => {
    voiceEnabledRef.current = voiceEnabled
  }, [voiceEnabled])

  useEffect(() => {
    voiceSettingsRef.current = voiceSettings
  }, [voiceSettings])

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    setRecognitionSupported(!!SpeechRecognition)

    if (SpeechRecognition && !wakeWordInitialized && sendToAIRef.current) {
      setTimeout(() => initWakeWord(), 500)
    }
  }, [])

  const initWakeWord = useCallback(async () => {
    if (wakeWordInitialized || !recognitionSupported || !sendToAIRef.current) return

    try {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      if (!SpeechRecognition) return

      const wakeRecognition = new SpeechRecognition()
      wakeRecognition.continuous = true
      wakeRecognition.interimResults = true
      wakeRecognition.lang = 'en-US'
      wakeRecognition.maxAlternatives = 1

      wakeRecognition.onresult = (event) => {
        let transcript = ''
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            transcript += event.results[i][0].transcript
          }
        }
        transcript = transcript.toLowerCase().trim()
        
        const currentWakeWord = wakeWordRef.current || DEFAULT_WAKE_WORD
        if (!isListeningRef.current && !isLoadingRef.current && transcript.includes(currentWakeWord.toLowerCase())) {
          if (voiceEnabledRef.current) {
            speak('Yes, how can I help you?', voiceSettingsRef.current || undefined).catch(() => {})
          }
          
          setTimeout(() => {
            errorRef.current = null
            initSpeechRecognition({
              onResult: (transcript) => {
                if (transcript && sendToAIRef.current) {
                  sendToAIRef.current(transcript)
                }
              },
              onError: (err) => {
                errorRef.current = err
                setError(err)
                setIsListening(false)
                isListeningRef.current = false
              },
              onEnd: () => {
                setIsListening(false)
                isListeningRef.current = false
              },
            })
            startListening()
            setIsListening(true)
            isListeningRef.current = true
          }, voiceEnabledRef.current ? 1500 : 0)
        }
      }

      wakeRecognition.onerror = () => {}

      wakeRecognition.onend = () => {
        if (wakeWordActiveRef.current && !isListeningRef.current && !isLoadingRef.current && wakeRecognitionRef.current) {
          try {
            wakeRecognitionRef.current.start()
          } catch {}
        }
      }

      wakeRecognitionRef.current = wakeRecognition
      wakeWordActiveRef.current = true
      setWakeWordActive(true)

      await wakeRecognition.start()
      setWakeWordInitialized(true)
    } catch (e) {
      console.error('Failed to start wake word listener:', e)
    }
  }, [recognitionSupported, wakeWordInitialized])

  useEffect(() => {
    const storedVoice = localStorage.getItem('nova_voice_settings')
    if (storedVoice) {
      const parsed = JSON.parse(storedVoice)
      setVoiceSettings(parsed)
      voiceSettingsRef.current = parsed
    }

    const stored = localStorage.getItem('nova_wake_word')
    const savedWakeWord = stored || DEFAULT_WAKE_WORD
    setWakeWord(savedWakeWord)
    wakeWordRef.current = savedWakeWord
  }, [])

  useEffect(() => {
    const checkApiKey = async () => {
      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: [] }),
        })
        const data = await response.json()
        if (data.error && data.error.includes('API key')) {
          setApiKeyConfigured(false)
        } else {
          setApiKeyConfigured(true)
        }
      } catch {
        setApiKeyConfigured(false)
      }
    }
    checkApiKey()
  }, [])

  const handleWakeWordDetected = useCallback(() => {
    if (isListeningRef.current || isLoadingRef.current) return
    
    if (voiceEnabledRef.current) {
      speak('Yes, how can I help you?', voiceSettingsRef.current || undefined).catch(() => {})
    }
    
    setTimeout(() => {
      errorRef.current = null
      initSpeechRecognition({
        onResult: (transcript) => {
          if (transcript && sendToAIRef.current) {
            sendToAIRef.current(transcript)
          }
        },
        onError: (err) => {
          errorRef.current = err
          setError(err)
          setIsListening(false)
          isListeningRef.current = false
        },
        onEnd: () => {
          setIsListening(false)
          isListeningRef.current = false
        },
      })
      startListening()
      setIsListening(true)
      isListeningRef.current = true
    }, voiceEnabledRef.current ? 1500 : 0)
  }, [])

  const sendToAI = useCallback(async (text) => {
    if (!text.trim() || text.trim().length === 0) return
    if (errorRef.current) return

    const userMessage = {
      role: 'user',
      content: text.trim(),
      timestamp: Date.now(),
    }

    setMessages((prev) => [...prev, userMessage])

    setIsLoading(true)
    isLoadingRef.current = true
    setError(null)

    try {
      const conversationHistory = [
        ...messages.map((m) => ({ role: m.role, content: m.content })),
        { role: 'user', content: text.trim() },
      ]

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversationHistory }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get response')
      }

      const aiMessage = {
        role: 'assistant',
        content: data.message,
        timestamp: Date.now(),
      }

      setMessages((prev) => [...prev, aiMessage])

      if (voiceEnabledRef.current) {
        speak(data.message, voiceSettingsRef.current || undefined).catch(console.error)
      }
    } catch (err) {
      errorRef.current = err.message
      setError(err.message)
      console.error('AI error:', err)
    } finally {
      setIsLoading(false)
      isLoadingRef.current = false
    }
  }, [messages])

  sendToAIRef.current = sendToAI

  const handleMicClick = useCallback(() => {
    if (isListening) {
      stopListening()
      setIsListening(false)
      isListeningRef.current = false
    } else {
      if (!recognitionSupported) {
        setError('Speech recognition is not supported in this browser')
        return
      }

      errorRef.current = null

      initSpeechRecognition({
        onResult: (transcript) => {
          if (transcript) {
            sendToAI(transcript)
          }
        },
        onError: (err) => {
          errorRef.current = err
          setError(err)
          setIsListening(false)
          isListeningRef.current = false
        },
        onEnd: () => {
          setIsListening(false)
          isListeningRef.current = false
        },
      })

      const started = startListening()
      setIsListening(started)
      isListeningRef.current = started
    }
  }, [isListening, recognitionSupported, sendToAI])

  const handleToggleVoice = useCallback(() => {
    setVoiceEnabled((prev) => !prev)
  }, [])

  const handleOpenSettings = useCallback(() => {
    setShowSettings(true)
  }, [])

  const handleToggleWakeWord = useCallback(() => {
    if (wakeWordActiveRef.current) {
      if (wakeRecognitionRef.current) {
        try {
          wakeRecognitionRef.current.stop()
        } catch {}
        wakeRecognitionRef.current = null
      }
      wakeWordActiveRef.current = false
      setWakeWordActive(false)
      setWakeWordInitialized(false)
    } else {
      initWakeWord()
    }
  }, [initWakeWord])

  const handleSaveWakeWord = useCallback((newWakeWord) => {
    localStorage.setItem('nova_wake_word', newWakeWord)
    setWakeWord(newWakeWord)
    wakeWordRef.current = newWakeWord
    
    if (wakeRecognitionRef.current) {
      try {
        wakeRecognitionRef.current.stop()
      } catch {}
      wakeRecognitionRef.current = null
    }
  }, [])

  const handleSaveVoiceSettings = useCallback((newVoiceSettings) => {
    localStorage.setItem('nova_voice_settings', JSON.stringify(newVoiceSettings))
    setVoiceSettings(newVoiceSettings)
    voiceSettingsRef.current = newVoiceSettings
  }, [])

  const handleCloseSettings = useCallback(() => {
    setShowSettings(false)
  }, [])

  return (
    <main className="flex flex-col h-screen">
      <Header 
        voiceEnabled={voiceEnabled} 
        onToggleVoice={handleToggleVoice}
        onOpenSettings={handleOpenSettings}
        wakeWordActive={wakeWordActive}
        onToggleWakeWord={handleToggleWakeWord}
      />

      {error && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40 px-4 py-2 bg-red-500/20 border border-red-500/30 rounded-full">
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      {apiKeyConfigured === false && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40 px-4 py-2 bg-amber-500/20 border border-amber-500/30 rounded-full">
          <p className="text-sm text-amber-400">⚠️ API key not configured</p>
        </div>
      )}

      {wakeWordActive && wakeWord && (
        <div className="fixed top-20 right-4 z-40 px-3 py-1.5 bg-violet-500/20 border border-violet-500/30 rounded-full">
          <p className="text-xs text-violet-400">Listening for "{wakeWord}"</p>
        </div>
      )}

      <div className="flex-1 overflow-hidden flex flex-col">
        <ChatContainer messages={messages} isLoading={isLoading} />
      </div>

      <div className="fixed bottom-0 left-0 right-0 pb-6 pt-4 glass">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-3">
          {isListening && (
            <p className="text-sm text-violet-400 animate-pulse">Listening...</p>
          )}

          <MicButton
            isListening={isListening}
            onClick={handleMicClick}
            disabled={isLoading || !recognitionSupported}
          />

          <p className="text-xs text-slate-500">
            {isLoading
              ? 'Getting response...'
              : recognitionSupported
              ? 'Tap to speak'
              : 'Speech recognition not supported'}
          </p>
        </div>
      </div>

      {showSettings && (
        <Settings
          wakeWord={wakeWord}
          onSaveWakeWord={handleSaveWakeWord}
          onClose={handleCloseSettings}
          voiceSettings={voiceSettings}
          onSaveVoiceSettings={handleSaveVoiceSettings}
        />
      )}
    </main>
  )
}