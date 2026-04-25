import { useState, useEffect } from 'react'

export default function Settings({ wakeWord, onSaveWakeWord, onClose, voiceSettings, onSaveVoiceSettings }) {
  const [wakeWordInput, setWakeWordInput] = useState('')
  const [selectedVoice, setSelectedVoice] = useState('')
  const [rate, setRate] = useState(1)
  const [pitch, setPitch] = useState(1)
  const [voices, setVoices] = useState([])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const loadVoices = () => {
        const synthVoices = window.speechSynthesis?.getVoices() || []
        setVoices(synthVoices)
      }
      
      loadVoices()
      
      if (window.speechSynthesis?.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices
      }
    }
  }, [])

  useEffect(() => {
    if (wakeWord) {
      setWakeWordInput(wakeWord)
    }
  }, [wakeWord])

  useEffect(() => {
    if (voiceSettings) {
      setSelectedVoice(voiceSettings.voice || '')
      setRate(voiceSettings.rate || 1)
      setPitch(voiceSettings.pitch || 1)
    }
  }, [voiceSettings])

  const handleSaveWakeWord = () => {
    const word = wakeWordInput.trim() || 'Hey Nova'
    onSaveWakeWord(word)
  }

  const handleSaveVoice = () => {
    onSaveVoiceSettings({
      voice: selectedVoice,
      rate,
      pitch,
    })
  }

  const handleSave = () => {
    handleSaveWakeWord()
    handleSaveVoice()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-space-dark border border-violet-500/20 rounded-2xl p-6 w-full max-w-md glow-violet max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Settings</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-violet-500/10 rounded-xl border border-violet-500/20">
            <label className="block text-sm font-medium text-white mb-2">
              Wake Word
            </label>
            <p className="text-xs text-slate-500 mb-3">
              When you say this word, Nova will start listening
            </p>
            <input
              type="text"
              value={wakeWordInput}
              onChange={(e) => setWakeWordInput(e.target.value)}
              placeholder="e.g., Hey Nova"
              className="w-full px-4 py-3 bg-black/30 border border-violet-500/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
            />
            <button
              onClick={handleSaveWakeWord}
              className="mt-2 w-full py-2 bg-violet-500/20 text-violet-300 text-sm rounded-lg hover:bg-violet-500/30 transition-all"
            >
              Save Wake Word
            </button>
          </div>

          <div className="p-4 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
            <label className="block text-sm font-medium text-white mb-3">
              Voice Settings
            </label>
            
            <div className="mb-4">
              <label className="text-xs text-slate-400 mb-2 block">Voice</label>
              <select
                value={selectedVoice}
                onChange={(e) => setSelectedVoice(e.target.value)}
                className="w-full px-4 py-3 bg-black/30 border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="">Default</option>
                {voices.map((voice, index) => (
                  <option key={index} value={voice.name}>
                    {voice.name} ({voice.lang})
                  </option>
                ))}
              </select>
              <button
                onClick={handleSaveVoice}
                className="mt-2 w-full py-2 bg-cyan-500/20 text-cyan-300 text-sm rounded-lg hover:bg-cyan-500/30 transition-all"
              >
                Save Voice
              </button>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-xs text-slate-400 mb-2">
                <span>Speed</span>
                <span>{rate.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={rate}
                onChange={(e) => setRate(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-400 mb-2">
                <span>Pitch</span>
                <span>{pitch.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={pitch}
                onChange={(e) => setPitch(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          <button
            onClick={handleSave}
            className="w-full py-3 bg-gradient-to-r from-violet-500 to-violet-400 text-white font-medium rounded-xl hover:from-violet-400 hover:to-violet-300 transition-all"
          >
            Save All Settings
          </button>
        </div>
      </div>
    </div>
  )
}