let synthesis = null
let cachedVoices = []

export function initSpeechSynthesis() {
  if (typeof window === 'undefined') return null
  
  synthesis = window.speechSynthesis
  if (synthesis) {
    cachedVoices = synthesis.getVoices() || []
  }
  return synthesis
}

export function speak(text, options = {}) {
  if (!synthesis) {
    synthesis = initSpeechSynthesis()
  }

  if (!synthesis) {
    console.warn('Speech synthesis not supported')
    return false
  }

  synthesis.cancel()

  const utterance = new SpeechSynthesisUtterance(text)
  
  if (options && options.voice) {
    const selectedVoice = cachedVoices.find(v => v.name === options.voice)
    if (selectedVoice) {
      utterance.voice = selectedVoice
    }
  }
  
  utterance.rate = (options && options.rate) || 1
  utterance.pitch = (options && options.pitch) || 1
  utterance.volume = 1

  return new Promise((resolve, reject) => {
    utterance.onend = () => resolve()
    utterance.onerror = (e) => reject(e)
    synthesis.speak(utterance)
  })
}

export function stopSpeaking() {
  if (synthesis) {
    synthesis.cancel()
  }
}

export function isSpeaking() {
  if (!synthesis) {
    synthesis = initSpeechSynthesis()
  }
  return synthesis?.speaking || false
}

export function getVoices() {
  if (!synthesis) {
    synthesis = initSpeechSynthesis()
  }
  return cachedVoices
}