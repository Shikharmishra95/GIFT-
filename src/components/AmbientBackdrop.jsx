import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { giftConfig } from '../data/giftConfig'

const FLOATING_PETALS = [
  { id: 1, x: '12%', delay: 0, duration: 14, size: 12, drift: 26 },
  { id: 2, x: '28%', delay: 2.4, duration: 16, size: 10, drift: -20 },
  { id: 3, x: '48%', delay: 4.8, duration: 15, size: 14, drift: 22 },
  { id: 4, x: '68%', delay: 1.2, duration: 17, size: 11, drift: -24 },
  { id: 5, x: '86%', delay: 3.6, duration: 13, size: 13, drift: 18 },
]

const DRIFT_DIRECTIONS = [
  { fromX: -12, toX: 12, fromY: 8, toY: -10 },
  { fromX: 12, toX: -12, fromY: -8, toY: 10 },
  { fromX: -8, toX: 10, fromY: -10, toY: 8 },
]

export default function AmbientBackdrop({ darkPink = false }) {
  const photos = giftConfig.ambientPhotos
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % photos.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [photos.length])

  const drift = DRIFT_DIRECTIONS[idx % DRIFT_DIRECTIONS.length]

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      {/* Recognizable Dreamy Blurred Real Photos with Cinematic Pan & Ken Burns Zoom */}
      <AnimatePresence mode="sync">
        <motion.div
          key={photos[idx]}
          initial={{
            opacity: 0,
            scale: 1.05,
            x: drift.fromX,
            y: drift.fromY,
          }}
          animate={{
            opacity: 1,
            scale: 1.13,
            x: drift.toX,
            y: drift.toY,
          }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.9, ease: 'easeInOut' },
            scale: { duration: 7.2, ease: 'linear' },
            x: { duration: 7.2, ease: 'easeInOut' },
            y: { duration: 7.2, ease: 'easeInOut' },
          }}
          className="absolute inset-[-20px]"
        >
          <img
            src={photos[idx]}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center blur-[9px] saturate-[1.18] brightness-[1.03]"
          />
        </motion.div>
      </AnimatePresence>

      {/* Balanced Soft Warm Veil: Keeps Faces Clearly Visible While Foreground Cards Stay Crisp */}
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          darkPink
            ? 'bg-gradient-to-b from-[#D91B57]/68 via-[#F4296A]/62 to-[#B51447]/74'
            : 'bg-gradient-to-b from-[#FAF3EB]/58 via-[#FAF1EA]/46 to-[#F5DDE0]/62'
        }`}
      />

      {/* Soft Radial Highlight & Warm Edge Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: darkPink
            ? 'radial-gradient(circle at 50% 45%, rgba(255,190,210,0.12) 0%, rgba(110,10,45,0.35) 100%)'
            : 'radial-gradient(circle at 50% 42%, rgba(255,250,245,0.22) 0%, rgba(145,75,92,0.18) 100%)',
        }}
      />

      {/* Gentle Drifting Rose-Light Hearts / Petals */}
      {FLOATING_PETALS.map((p) => (
        <motion.span
          key={p.id}
          style={{ left: p.x, fontSize: p.size }}
          initial={{ y: '105vh', x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ['105vh', '-10vh'],
            x: [0, p.drift, -p.drift * 0.5],
            opacity: [0, 0.45, 0.45, 0],
            rotate: [0, 140, 260],
          }}
          transition={{
            repeat: Infinity,
            duration: p.duration,
            delay: p.delay,
            ease: 'linear',
          }}
          className={`absolute top-0 ${
            darkPink ? 'text-pink-100/60' : 'text-rose-400/55'
          }`}
        >
          ♡
        </motion.span>
      ))}
    </div>
  )
}
