let recognition = null
let onResult = null
let onError = null
let onEnd = null
let hasSentResult = false

export function initSpeechRecognition(config) {
  onResult = config.onResult
  onError = config.onError
  onEnd = config.onEnd
  hasSentResult = false

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

  if (!SpeechRecognition) {
    onError?.('Speech recognition not supported in this browser')
    return null
  }

  recognition = new SpeechRecognition()
  recognition.continuous = false
  recognition.interimResults = true
  recognition.lang = 'en-US'

  recognition.onresult = (event) => {
    let finalTranscript = ''

    for (let i = event.resultIndex; i < event.results.length; i++) {
      if (event.results[i].isFinal) {
        finalTranscript += event.results[i][0].transcript
      }
    }

    if (finalTranscript && !hasSentResult) {
      hasSentResult = true
      onResult?.(finalTranscript, true)
    }
  }

  recognition.onerror = (event) => {
    const errorMessages = {
      'no-speech': 'No speech detected',
      'audio-capture': 'Microphone not found',
      'not-allowed': 'Microphone permission denied',
      'network': 'Network error',
    }
    onError?.(errorMessages[event.error] || `Error: ${event.error}`)
  }

  recognition.onend = () => {
    onEnd?.()
  }

  return recognition
}

export function startListening() {
  hasSentResult = false
  
  if (!recognition) {
    onError?.('Speech recognition not initialized')
    return false
  }

  try {
    recognition.start()
    return true
  } catch (error) {
    console.error('Failed to start recognition:', error)
    return false
  }
}

export function stopListening() {
  if (recognition) {
    recognition.stop()
  }
}

export function isRecognitionSupported() {
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition)
}