import { useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'

const ROSE_PALETTE = [
  ['#F6B0C2', '#E57996', '#C94D72'],
  ['#FFD3BA', '#F29D7E', '#DA6B4E'],
  ['#FFF7F4', '#F6D5DB', '#E4A1B0'],
  ['#FAD0DD', '#EE88A8', '#D14F7A'],
]

function RoseSVG({ palette, size }) {
  const [outer, mid, inner] = palette
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="46" fill={outer} />
      <path
        d="M50 12 C68 12, 86 28, 84 48 C82 70, 62 84, 42 82 C22 80, 14 60, 18 40 C22 22, 36 12, 50 12 Z"
        fill={mid}
        opacity="0.9"
      />
      <path
        d="M50 22 C64 22, 74 34, 72 48 C70 64, 56 72, 44 70 C32 68, 26 54, 30 40 C34 28, 42 22, 50 22 Z"
        fill={inner}
        opacity="0.88"
      />
      <path
        d="M44 46 C46 36, 58 36, 60 46 C62 56, 48 62, 40 54 C36 48, 40 38, 50 38"
        stroke="#FFF6F7"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  )
}

export default function RoseTransition({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete()
    }, 2400)
    return () => clearTimeout(timer)
  }, [onComplete])

  // Dense grid of roses covering screen then parting outward from center
  const roses = useMemo(() => {
    const items = []
    const cols = 7
    const rows = 10
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c / (cols - 1)) * 100
        const y = (r / (rows - 1)) * 100
        const dx = x - 50
        const dy = y - 50
        const dist = Math.hypot(dx, dy)
        const palette = ROSE_PALETTE[(r * 3 + c) % ROSE_PALETTE.length]
        const size = 90 + ((r + c) % 3) * 28
        // Push outward when clearing
        const pushX = dx * 2.4
        const pushY = dy * 2.4
        items.push({
          id: `${r}-${c}`,
          x,
          y,
          dist,
          palette,
          size,
          pushX,
          pushY,
          rotate: ((r * 17 + c * 31) % 50) - 25,
        })
      }
    }
    return items
  }, [])

  return (
    <div className="fixed inset-0 z-50 overflow-hidden pointer-events-none flex items-center justify-center bg-[#FAF3EB]/40">
      {roses.map((rose) => {
        const bloomDelay = (rose.dist / 75) * 0.45
        return (
          <motion.div
            key={rose.id}
            style={{
              position: 'absolute',
              left: `${rose.x}%`,
              top: `${rose.y}%`,
              marginLeft: -rose.size / 2,
              marginTop: -rose.size / 2,
            }}
            initial={{ scale: 0, opacity: 0, rotate: rose.rotate - 20 }}
            animate={{
              scale: [0, 1.15, 1.05, 1.1],
              opacity: [0, 1, 1, 0],
              x: [0, 0, rose.pushX * 4],
              y: [0, 0, rose.pushY * 4],
              rotate: [rose.rotate - 20, rose.rotate, rose.rotate + 18],
            }}
            transition={{
              duration: 2.3,
              delay: bloomDelay * 0.5,
              times: [0, 0.35, 0.65, 1],
              ease: 'easeInOut',
            }}
          >
            <RoseSVG palette={rose.palette} size={rose.size} />
          </motion.div>
        )
      })}
    </div>
  )
}
