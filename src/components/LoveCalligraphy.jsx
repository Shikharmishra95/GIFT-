import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { giftConfig } from '../data/giftConfig'
import { soundManager } from '../utils/soundEffects'

export default function LoveCalligraphy({ onNext }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1700)
    return () => clearTimeout(t)
  }, [])

  const handleNext = () => {
    soundManager.playChime()
    onNext()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={handleNext}
      className="min-h-screen w-full text-white flex flex-col items-center justify-center px-6 cursor-pointer select-none relative z-10 overflow-hidden"
    >
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 0.92, y: 0 }}
        transition={{ delay: 0.15 }}
        className="font-sans text-xs sm:text-sm tracking-widest text-pink-100 mb-3 relative z-10"
      >
        {giftConfig.calligraphy.topLine}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 text-center"
      >
        <h1 className="font-script text-7xl sm:text-8xl md:text-9xl text-white drop-shadow-[0_6px_24px_rgba(90,0,30,0.45)] leading-none">
          {giftConfig.calligraphy.mainPhrase}
        </h1>
        <svg viewBox="0 0 320 26" className="w-60 sm:w-72 mx-auto mt-1 overflow-visible">
          <motion.path
            d="M14 14 Q160 2 306 16"
            fill="none"
            stroke="#FFE08C"
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.8, duration: 0.85, ease: 'easeInOut' }}
          />
        </svg>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.35, duration: 0.6 }}
        className="mt-5 font-serif italic text-lg sm:text-xl text-pink-50 text-center relative z-10"
      >
        {giftConfig.calligraphy.bottomLine}
      </motion.p>

      {ready && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.45, 0.95, 0.45] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="mt-14 font-sans text-xs tracking-wider text-pink-100/90 relative z-10"
        >
          Tap anywhere to continue
        </motion.p>
      )}
    </motion.div>
  )
}
