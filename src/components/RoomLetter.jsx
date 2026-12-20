import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause } from 'lucide-react'
import { giftConfig } from '../data/giftConfig'
import { soundManager } from '../utils/soundEffects'

const WAVEFORM_BARS = [
  14, 24, 18, 30, 22, 12, 26, 34, 20, 16, 28, 32, 18, 22, 14, 28, 34, 24, 16, 26, 20, 30, 16, 22,
]

export default function RoomLetter({ onNext }) {
  const [opened, setOpened] = useState(false)
  const [isPlayingVoice, setIsPlayingVoice] = useState(false)
  const [remaining, setRemaining] = useState(giftConfig.audio.voiceNoteDurationSeconds)
  const voiceAudioRef = useRef(null)
  const fallbackTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (voiceAudioRef.current) {
        voiceAudioRef.current.pause()
      }
      if (fallbackTimerRef.current) {
        clearInterval(fallbackTimerRef.current)
      }
    }
  }, [])

  const openEnvelope = () => {
    if (opened) return
    soundManager.playChime()
    setOpened(true)
  }

  const toggleVoiceNote = () => {
    if (isPlayingVoice) {
      setIsPlayingVoice(false)
      if (voiceAudioRef.current) voiceAudioRef.current.pause()
      if (fallbackTimerRef.current) {
        clearInterval(fallbackTimerRef.current)
        fallbackTimerRef.current = null
      }
      return
    }

    soundManager.playPop()
    setIsPlayingVoice(true)

    // Try real MP3 first; fallback cleanly to smooth timer + gentle tones if file hasn't been added yet
    const audio = new Audio(giftConfig.audio.voiceNoteUrl)
    audio.onended = () => {
      setIsPlayingVoice(false)
      setRemaining(giftConfig.audio.voiceNoteDurationSeconds)
    }
    audio.ontimeupdate = () => {
      if (audio.duration && !Number.isNaN(audio.duration)) {
        setRemaining(Math.max(0, Math.ceil(audio.duration - audio.currentTime)))
      }
    }

    audio
      .play()
      .then(() => {
        voiceAudioRef.current = audio
      })
      .catch(() => {
        // Fallback animated playback preview when user hasn't dropped voice-note.mp3 yet
        if (fallbackTimerRef.current) clearInterval(fallbackTimerRef.current)
        fallbackTimerRef.current = setInterval(() => {
          setRemaining((prev) => {
            if (prev <= 1) {
              clearInterval(fallbackTimerRef.current)
              fallbackTimerRef.current = null
              setIsPlayingVoice(false)
              return giftConfig.audio.voiceNoteDurationSeconds
            }
            return prev - 1
          })
        }, 1000)
      })
  }

  const formatDuration = (secs) => {
    const m = Math.floor(secs / 60)
    const s = secs % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="w-full max-w-md mx-auto px-5 pt-10 pb-6 flex flex-col items-center text-center"
    >
      <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#B36C7B]">
        room 4 · the reading room
      </p>
      <h2 className="mt-1 font-serif font-bold text-2xl sm:text-3xl text-[#3A2426]">
        {!opened ? (
          <>
            A letter, sealed just for <span className="italic text-[#E23D6D]">you</span>.
          </>
        ) : (
          <>
            {giftConfig.senderName} wrote <span className="italic text-[#E23D6D]">you this</span>
          </>
        )}
      </h2>

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="sealed"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            onClick={openEnvelope}
            className="mt-8 flex flex-col items-center cursor-pointer group select-none"
          >
            {/* Kraft Envelope with Pink Wax Seal */}
            <div className="relative w-72 h-48 rounded-lg bg-gradient-to-br from-[#BD7F4E] to-[#985E33] shadow-xl overflow-hidden flex items-center justify-center border border-[#8B532B]">
              {/* Envelope flap lines */}
              <svg
                viewBox="0 0 288 192"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <polygon points="0,0 144,104 288,0" fill="#B07142" stroke="#8C5229" strokeWidth="1.5" />
                <line x1="0" y1="192" x2="112" y2="90" stroke="#8C5229" strokeWidth="1.3" opacity="0.7" />
                <line x1="288" y1="192" x2="176" y2="90" stroke="#8C5229" strokeWidth="1.3" opacity="0.7" />
              </svg>

              {/* Glossy Pink Wax Seal */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.92 }}
                className="relative z-10 mt-6 w-14 h-14 rounded-full bg-gradient-to-br from-[#FF5C8E] to-[#C81E56] border-2 border-[#FF8FB1]/60 shadow-lg flex items-center justify-center"
              >
                <span className="text-white text-lg drop-shadow">♥</span>
              </motion.div>
            </div>

            <p className="mt-4 font-mono text-xs text-[#8D646B]">
              Tap the seal to open it.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, type: 'spring' }}
            className="mt-5 w-full"
          >
            {/* Cream Ruled Letter Paper */}
            <div className="bg-[#FFFDF9] border border-[#E7D8C9] rounded-xl p-5 sm:p-6 text-left card-shadow relative">
              <p className="font-hand text-xl text-[#4A2C30] font-bold">
                {giftConfig.letter.greeting}
              </p>

              <div className="mt-3 space-y-3 font-hand text-lg leading-snug text-[#53353A]">
                {giftConfig.letter.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <p className="mt-4 text-right font-script text-3xl text-[#B32146]">
                {giftConfig.letter.signOff}
              </p>
            </div>

            {/* Personal Voice Note Player */}
            <div className="mt-4 bg-[#FFFDF9] border border-rose-200/80 rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm">
              <button
                type="button"
                onClick={toggleVoiceNote}
                aria-label={isPlayingVoice ? 'Pause voice note' : 'Play voice note'}
                className="w-10 h-10 rounded-full bg-[#F23F76] text-white flex items-center justify-center shrink-0 shadow hover:bg-[#DF2D63] active:scale-95 transition"
              >
                {isPlayingVoice ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
              </button>

              <div className="flex-1 text-left">
                <p className="font-mono text-[11px] font-bold text-[#4C2A2F]">
                  {giftConfig.audio.voiceNoteLabel}
                </p>
                {/* Animated Waveform Bars */}
                <div className="mt-1.5 flex items-center gap-[3px] h-5">
                  {WAVEFORM_BARS.map((height, idx) => (
                    <motion.span
                      key={idx}
                      animate={
                        isPlayingVoice
                          ? { height: [6, height * 0.65, 8, height * 0.55] }
                          : { height: Math.max(5, height * 0.38) }
                      }
                      transition={
                        isPlayingVoice
                          ? {
                              repeat: Infinity,
                              duration: 0.65 + (idx % 5) * 0.12,
                              ease: 'easeInOut',
                            }
                          : { duration: 0.25 }
                      }
                      className="w-[3px] rounded-full bg-[#E94B77]/80"
                    />
                  ))}
                </div>
              </div>

              <span className="font-mono text-[11px] text-[#8E656C] tabular-nums">
                {formatDuration(remaining)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                soundManager.playPop()
                onNext()
              }}
              className="mt-6 w-full max-w-[260px] py-3 rounded-full bg-[#F23F76] text-white font-semibold text-sm shadow-lg shadow-rose-300/50 hover:bg-[#E12C64] transition"
            >
              One last room →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
