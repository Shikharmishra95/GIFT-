import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { giftConfig } from '../data/giftConfig'
import { soundManager } from '../utils/soundEffects'

const HEART_COLORS = [
  ['#FF84AB', '#E83E76'],
  ['#FFB4C8', '#F26B94'],
  ['#FFD08A', '#F49854'],
  ['#FF9BB4', '#D93B6B'],
  ['#FFE6EE', '#F7A2BE'],
]

export default function HeartTree({ onNext }) {
  // Generate a dense heart-shaped canopy of 3D-shaded hearts
  const canopyHearts = useMemo(() => {
    const pts = []
    // Parametric heart shape filled with jittered layers
    for (let i = 0; i < 68; i++) {
      const t = (i / 68) * Math.PI * 2
      const scale = 0.45 + ((i * 37) % 100) / 160
      // Standard heart curve
      const hx = 16 * Math.pow(Math.sin(t), 3)
      const hy = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      )
      const jitterX = (((i * 19) % 11) - 5) * 1.6
      const jitterY = (((i * 23) % 11) - 5) * 1.6
      const cx = 180 + hx * 6.4 * scale + jitterX
      const cy = 148 + hy * 6.1 * scale + jitterY
      const palette = HEART_COLORS[i % HEART_COLORS.length]
      pts.push({
        id: i,
        cx,
        cy,
        size: 16 + (i % 4) * 5,
        rotate: ((i * 29) % 40) - 20,
        delay: 1.05 + (i % 24) * 0.045,
        light: palette[0],
        dark: palette[1],
      })
    }
    return pts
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
      className="min-h-screen w-full flex flex-col items-center justify-between px-6 py-10 cursor-pointer select-none relative overflow-hidden"
    >
      <div className="w-full max-w-md flex flex-col items-center flex-1 justify-center">
        <svg viewBox="0 0 360 410" className="w-full max-w-[360px] h-auto overflow-visible">
          <defs>
            {HEART_COLORS.map(([light, dark], idx) => (
              <radialGradient key={idx} id={`treeHeart${idx}`} cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor={light} />
                <stop offset="100%" stopColor={dark} />
              </radialGradient>
            ))}
          </defs>

          {/* Growing Trunk and Branches */}
          <motion.path
            d="M180 395 L180 185"
            stroke="#7B3E2F"
            strokeWidth="12"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
          <motion.path
            d="M180 245 Q148 208 115 172 M180 230 Q215 196 248 164 M180 205 Q155 150 138 116 M180 200 Q206 146 226 116 M180 190 L180 120"
            fill="none"
            stroke="#7B3E2F"
            strokeWidth="5.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.45, duration: 0.8, ease: 'easeOut' }}
          />

          {/* Blooming 3D Hearts */}
          {canopyHearts.map((h, idx) => (
            <motion.g
              key={h.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: h.delay,
                type: 'spring',
                stiffness: 240,
                damping: 14,
              }}
              style={{ originX: `${h.cx}px`, originY: `${h.cy}px` }}
            >
              <g transform={`translate(${h.cx}, ${h.cy}) rotate(${h.rotate}) scale(${h.size / 24})`}>
                <path
                  d="M0 10 C0 10, -12 1, -12 -6 C-12 -11, -8 -14, -4 -14 C-1.5 -14, 0 -12, 0 -10.5 C0 -12, 1.5 -14, 4 -14 C8 -14, 12 -11, 12 -6 C12 1, 0 10, 0 10 Z"
                  fill={`url(#treeHeart${idx % HEART_COLORS.length})`}
                />
                <circle cx="-4.5" cy="-7.5" r="2.2" fill="#FFF" opacity="0.45" />
              </g>
            </motion.g>
          ))}
        </svg>

        {/* Bottom Text */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="text-center -mt-4"
        >
          <p className="font-mono text-xs text-[#9C6C74] tracking-wide">
            {giftConfig.heartTree.topTag}
          </p>
          <h2 className="mt-1 font-serif italic font-bold text-3xl sm:text-4xl text-[#A82145]">
            {giftConfig.heartTree.mainTitle}
          </h2>
          <p className="mt-1 font-hand text-xl text-[#5F3C41]">
            {giftConfig.heartTree.subtitle}
          </p>
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.45, 0.95, 0.45] }}
        transition={{ delay: 2, repeat: Infinity, duration: 1.9 }}
        className="font-mono text-xs text-[#916A70]"
      >
        tap anywhere to keep going
      </motion.p>
    </motion.div>
  )
}
