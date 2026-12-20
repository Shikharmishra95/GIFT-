import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { giftConfig } from '../data/giftConfig'
import { soundManager } from '../utils/soundEffects'

export default function BowArrowGame({ onNext }) {
  const containerRef = useRef(null)
  const [pull, setPull] = useState({ active: false, dx: 0, dy: 0 })
  const [arrow, setArrow] = useState(null) // { x, y, vx, vy, angle }
  const [hit, setHit] = useState(false)
  const [burstHearts, setBurstHearts] = useState([])

  // Target heart position inside 340x520 SVG coordinate space
  const target = { x: 170, y: 128 }
  const bowAnchor = { x: 170, y: 405 }

  // Animation loop for flying arrow
  useEffect(() => {
    if (!arrow || hit) return
    let animId
    const step = () => {
      setArrow((prev) => {
        if (!prev) return null
        const nx = prev.x + prev.vx
        const ny = prev.y + prev.vy
        const nvy = prev.vy + 0.14 // subtle gravity
        const angle = Math.atan2(nvy, prev.vx) * (180 / Math.PI) + 90

        const distToHeart = Math.hypot(nx - target.x, ny - target.y)
        if (distToHeart < 48) {
          soundManager.playChime()
          setHit(true)
          setBurstHearts(
            Array.from({ length: 16 }, (_, i) => {
              const a = (i / 16) * Math.PI * 2
              const speed = 55 + (i % 3) * 28
              return {
                id: i,
                x: Math.cos(a) * speed,
                y: Math.sin(a) * speed,
                size: 12 + (i % 4) * 4,
              }
            })
          )
          return null
        }

        // Missed offscreen -> reset bow so user can try again
        if (nx < -40 || nx > 380 || ny < -60 || ny > 560) {
          return null
        }
        return { x: nx, y: ny, vx: prev.vx, vy: nvy, angle }
      })
      animId = requestAnimationFrame(step)
    }
    animId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(animId)
  }, [arrow, hit])

  const toSvgCoords = (clientX, clientY) => {
    const svg = containerRef.current
    if (!svg) return { x: bowAnchor.x, y: bowAnchor.y }
    const rect = svg.getBoundingClientRect()
    return {
      x: ((clientX - rect.left) / rect.width) * 340,
      y: ((clientY - rect.top) / rect.height) * 520,
    }
  }

  const handlePointerDown = (e) => {
    if (hit || arrow) return
    e.currentTarget.setPointerCapture(e.pointerId)
    soundManager.playPop()
    setPull({ active: true, dx: 0, dy: 24 })
  }

  const handlePointerMove = (e) => {
    if (!pull.active) return
    const pt = toSvgCoords(e.clientX, e.clientY)
    const rawDx = pt.x - bowAnchor.x
    const rawDy = pt.y - bowAnchor.y
    // Clamp pull distance
    const dist = Math.hypot(rawDx, rawDy)
    const maxDist = 78
    const scale = dist > maxDist ? maxDist / dist : 1
    setPull({
      active: true,
      dx: rawDx * scale,
      dy: Math.max(10, rawDy * scale),
    })
  }

  const handlePointerUp = () => {
    if (!pull.active) return
    const power = Math.hypot(pull.dx, pull.dy)
    if (power < 16) {
      setPull({ active: false, dx: 0, dy: 0 })
      return
    }
    // Launch upward toward opposite vector of pull (with gentle aim assist)
    const speed = Math.min(18, Math.max(10.5, power * 0.25))
    const angleRad = Math.atan2(-pull.dy, -pull.dx)
    const vx = Math.cos(angleRad) * speed
    const vy = Math.sin(angleRad) * speed
    soundManager.playPop()
    setArrow({
      x: bowAnchor.x + pull.dx * 0.5,
      y: bowAnchor.y + pull.dy * 0.5,
      vx,
      vy,
      angle: (angleRad * 180) / Math.PI + 90,
    })
    setPull({ active: false, dx: 0, dy: 0 })
  }

  const stringMidX = bowAnchor.x + pull.dx
  const stringMidY = bowAnchor.y + pull.dy
  const aimAngle = pull.active
    ? (Math.atan2(-pull.dy, -pull.dx) * 180) / Math.PI + 90
    : 0

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={hit ? onNext : undefined}
      className={`min-h-screen w-full flex flex-col items-center justify-center px-4 py-8 select-none relative overflow-hidden ${
        hit ? 'cursor-pointer' : ''
      }`}
    >
      <p className="font-mono text-xs sm:text-sm text-[#9C6570] tracking-wide mb-2 text-center">
        {giftConfig.bowGame.topPrompt}
      </p>

      <div className="relative w-full max-w-[340px]">
        <svg
          ref={containerRef}
          viewBox="0 0 340 520"
          className="w-full h-auto touch-none"
        >
          <defs>
            <radialGradient id="heartGlow" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#FF9BB8" />
              <stop offset="55%" stopColor="#F84B84" />
              <stop offset="100%" stopColor="#C92158" />
            </radialGradient>
            <radialGradient id="halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF88AC" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#FF88AC" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Heart Target or Revealed Message */}
          {!hit ? (
            <g>
              <circle cx={target.x} cy={target.y} r="75" fill="url(#halo)" />
              <motion.g
                animate={{ scale: [1, 1.07, 1], y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut' }}
                style={{ originX: '170px', originY: '128px' }}
              >
                <path
                  d="M170 166 C170 166, 126 138, 126 110 C126 95, 138 86, 151 86 C160 86, 167 91, 170 97 C173 91, 180 86, 189 86 C202 86, 214 95, 214 110 C214 138, 170 166, 170 166 Z"
                  fill="url(#heartGlow)"
                />
                {/* Glossy highlight */}
                <ellipse
                  cx="148"
                  cy="104"
                  rx="8"
                  ry="5"
                  transform="rotate(-25 148 104)"
                  fill="#FFD5E2"
                  opacity="0.65"
                />
              </motion.g>
            </g>
          ) : (
            <g>
              {burstHearts.map((bh) => (
                <motion.text
                  key={bh.id}
                  x={target.x}
                  y={target.y}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                  animate={{ x: bh.x, y: bh.y, opacity: 0, scale: 1.3 }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                  fontSize={bh.size}
                  textAnchor="middle"
                  fill="#F24B80"
                >
                  ♥
                </motion.text>
              ))}
            </g>
          )}

          {/* Aim dotted guide when pulling */}
          {pull.active && (
            <line
              x1={stringMidX}
              y1={stringMidY}
              x2={bowAnchor.x - pull.dx * 3.2}
              y2={bowAnchor.y - pull.dy * 3.2}
              stroke="#E67A97"
              strokeWidth="2"
              strokeDasharray="5 6"
              opacity="0.55"
            />
          )}

          {/* Interactive Bow at bottom */}
          <g
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="cursor-grab active:cursor-grabbing"
          >
            {/* Invisible generous hit area */}
            <rect x="75" y="340" width="190" height="160" fill="transparent" />

            {/* Bow limbs */}
            <path
              d="M114 402 Q170 364 226 402"
              fill="none"
              stroke="#5D2B22"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            {/* Bowstring */}
            <path
              d={`M114 402 L${stringMidX} ${stringMidY} L226 402`}
              fill="none"
              stroke="#A37B78"
              strokeWidth="2"
            />

            {/* Loaded arrow while aiming or idle */}
            {!arrow && !hit && (
              <g
                transform={`translate(${stringMidX}, ${stringMidY}) rotate(${aimAngle})`}
              >
                <line x1="0" y1="0" x2="0" y2="-54" stroke="#4F241D" strokeWidth="2.6" />
                {/* Heart arrowhead */}
                <path
                  d="M0 -64 C0 -64, -7 -56, -7 -52 C-7 -49, -4 -47, -2 -47 C-1 -47, 0 -48, 0 -49 C0 -48, 1 -47, 2 -47 C4 -47, 7 -49, 7 -52 C7 -56, 0 -64, 0 -64 Z"
                  fill="#F23F76"
                />
                {/* Fletching */}
                <path d="M-5 3 L0 -5 L5 3" fill="none" stroke="#E86A8D" strokeWidth="2" />
              </g>
            )}
          </g>

          {/* Flying Arrow */}
          {arrow && (
            <g transform={`translate(${arrow.x}, ${arrow.y}) rotate(${arrow.angle})`}>
              <line x1="0" y1="12" x2="0" y2="-38" stroke="#4F241D" strokeWidth="2.8" />
              <path
                d="M0 -48 C0 -48, -7 -40, -7 -36 C-7 -33, -4 -31, -2 -31 C-1 -31, 0 -32, 0 -33 C0 -32, 1 -31, 2 -31 C4 -31, 7 -33, 7 -36 C7 -40, 0 -48, 0 -48 Z"
                fill="#F23F76"
              />
            </g>
          )}
        </svg>

        {/* Hit Reveal Overlay */}
        <AnimatePresence>
          {hit && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="absolute top-28 inset-x-0 text-center px-4"
            >
              <h2 className="font-serif italic font-bold text-3xl sm:text-4xl text-[#9B1D42]">
                {giftConfig.bowGame.revealQuote}
              </h2>
              <p className="mt-2 font-hand text-xl text-[#7A4450]">
                {giftConfig.bowGame.signature}
              </p>
              <motion.p
                animate={{ opacity: [0.45, 0.95, 0.45] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
                className="mt-12 font-mono text-xs text-[#916A70]"
              >
                tap to keep going
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {!hit && (
          <p className="text-center font-mono text-[11px] tracking-[0.22em] text-[#9A6D74] -mt-6">
            PULL &amp; LET GO
          </p>
        )}
      </div>
    </motion.div>
  )
}
