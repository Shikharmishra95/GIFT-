import { motion } from 'framer-motion'
import { giftConfig } from '../data/giftConfig'
import { soundManager } from '../utils/soundEffects'

export default function GiftIntro({ onOpen }) {
  const handleTap = () => {
    soundManager.startBackgroundMusic(giftConfig.audio.backgroundSongUrl)
    soundManager.playChime()
    onOpen()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.45 }}
      onClick={handleTap}
      className="min-h-screen w-full flex flex-col items-center justify-center px-6 cursor-pointer select-none relative overflow-hidden"
    >
      {/* Soft corner sparkle accents */}
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [0, 4, 0] }}
        transition={{ repeat: Infinity, duration: 3.8, ease: 'easeInOut' }}
        className="mb-6"
      >
        {/* Hand-drawn sketch gift box SVG */}
        <svg
          width="170"
          height="170"
          viewBox="0 0 180 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-md hover:scale-105 transition-transform duration-300"
        >
          {/* Ribbon bow loops */}
          <path
            d="M88 50 C72 22, 42 26, 48 48 C52 60, 74 56, 88 52 Z"
            fill="#F98FB0"
            stroke="#592232"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M92 50 C108 22, 138 26, 132 48 C128 60, 106 56, 92 52 Z"
            fill="#F98FB0"
            stroke="#592232"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="90" cy="52" r="7" fill="#F25C8A" stroke="#592232" strokeWidth="3" />

          {/* Box lid */}
          <rect
            x="28"
            y="54"
            width="124"
            height="26"
            rx="5"
            fill="#FFA7C2"
            stroke="#592232"
            strokeWidth="3.2"
          />
          {/* Box body */}
          <rect
            x="36"
            y="80"
            width="108"
            height="72"
            rx="6"
            fill="#FFC3D6"
            stroke="#592232"
            strokeWidth="3.2"
          />
          {/* Vertical ribbon */}
          <rect
            x="80"
            y="54"
            width="20"
            height="98"
            fill="#F25C8A"
            stroke="#592232"
            strokeWidth="2.8"
          />
          {/* Sketchy highlight lines */}
          <path d="M46 92 L58 92 M46 100 L52 100" stroke="#FFF4F7" strokeWidth="3" strokeLinecap="round" />
          <path d="M42 64 L66 64" stroke="#FFF4F7" strokeWidth="2.5" strokeLinecap="round" />
          {/* Little floating sparkles */}
          <path d="M22 44 L22 52 M18 48 L26 48" stroke="#E86A8D" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M156 38 L156 46 M152 42 L160 42" stroke="#E86A8D" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="font-script text-4xl sm:text-5xl text-[#642535] text-center"
      >
        {giftConfig.intro.giftLabel}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.45, 0.9, 0.45] }}
        transition={{ delay: 0.5, repeat: Infinity, duration: 2.2 }}
        className="mt-3 font-mono text-xs sm:text-sm tracking-wide text-[#8A5A63]"
      >
        {giftConfig.intro.giftHint}
      </motion.p>
    </motion.div>
  )
}
