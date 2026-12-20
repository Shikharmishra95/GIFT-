import { useState, useRef, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import { giftConfig } from '../data/giftConfig'
import { soundManager } from '../utils/soundEffects'

function ScratchCard({ exhibit, isCleared, onClear }) {
  const canvasRef = useRef(null)
  const isDrawingRef = useRef(false)
  const lastPointRef = useRef(null)
  const strokeCountRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const w = canvas.width
    const h = canvas.height

    if (isCleared) {
      ctx.clearRect(0, 0, w, h)
      return
    }

    strokeCountRef.current = 0
    ctx.globalCompositeOperation = 'source-over'

    const grad = ctx.createLinearGradient(0, 0, w, h)
    grad.addColorStop(0, '#E8C688')
    grad.addColorStop(0.5, '#D7A95E')
    grad.addColorStop(1, '#C59145')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, w, h)

    for (let i = 0; i < 450; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(110,72,20,0.08)'
      ctx.fillRect((i * 73) % w, (i * 137) % h, 2, 2)
    }

    ctx.fillStyle = '#53340E'
    ctx.textAlign = 'center'
    ctx.font = 'italic 600 22px "Playfair Display", Georgia, serif'
    ctx.fillText('Scratch to reveal', w / 2, h / 2 - 8)
    ctx.font = '12px "Plus Jakarta Sans", sans-serif'
    ctx.fillStyle = 'rgba(83, 52, 14, 0.78)'
    ctx.fillText('Rub across with your finger', w / 2, h / 2 + 18)
  }, [exhibit.id, isCleared])

  const checkProgress = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || isCleared) return
    const ctx = canvas.getContext('2d')
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data
    let transparent = 0
    let total = 0
    for (let i = 3; i < imgData.length; i += 16) {
      total++
      if (imgData[i] < 40) transparent++
    }
    if (transparent / total >= 0.5) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      soundManager.playChime()
      onClear(exhibit.id)
    }
  }, [exhibit.id, isCleared, onClear])

  const getPos = (e) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    }
  }

  const scratchAt = (pos) => {
    const canvas = canvasRef.current
    if (!canvas || isCleared) return
    const ctx = canvas.getContext('2d')
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 48

    ctx.beginPath()
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y)
      ctx.lineTo(pos.x, pos.y)
    } else {
      ctx.arc(pos.x, pos.y, 24, 0, Math.PI * 2)
    }
    ctx.stroke()
    if (!lastPointRef.current) ctx.fill()

    lastPointRef.current = pos
    strokeCountRef.current += 1
    if (strokeCountRef.current % 12 === 0) checkProgress()
  }

  const handlePointerDown = (e) => {
    if (isCleared) return
    e.currentTarget.setPointerCapture(e.pointerId)
    isDrawingRef.current = true
    lastPointRef.current = null
    scratchAt(getPos(e))
  }

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || isCleared) return
    scratchAt(getPos(e))
  }

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return
    isDrawingRef.current = false
    lastPointRef.current = null
    checkProgress()
  }

  return (
    <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden bg-rose-50 select-none">
      <img
        src={exhibit.src}
        alt={exhibit.title}
        className="w-full h-full object-cover pointer-events-none"
      />
      <canvas
        ref={canvasRef}
        width={340}
        height={453}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`absolute inset-0 w-full h-full touch-none transition-opacity duration-500 ${
          isCleared ? 'opacity-0 pointer-events-none' : 'opacity-100 cursor-crosshair'
        }`}
      />
    </div>
  )
}

export default function RoomGallery({ onNext }) {
  const exhibits = giftConfig.galleryExhibits
  const [index, setIndex] = useState(0)
  const [clearedIds, setClearedIds] = useState({})
  const current = exhibits[index]

  const handleClear = useCallback((id) => {
    setClearedIds((prev) => ({ ...prev, [id]: true }))
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="w-full max-w-md mx-auto px-5 pt-8 pb-5 flex flex-col items-center text-center relative z-10"
    >
      <p className="font-sans text-xs font-medium tracking-wider text-[#9A4B5E]">
        Room 1 · The Gallery
      </p>
      <h2 className="mt-1 font-serif font-bold text-2xl sm:text-3xl text-[#3A2426]">
        Our <span className="italic text-[#D8295C]">photos</span>
      </h2>
      <p className="mt-1 font-sans text-xs text-[#7D535B]">
        Every memory is covered in gold. Rub across to reveal it.
      </p>

      {/* Glass-paper Gold-framed Exhibit Card */}
      <div className="mt-5 w-full max-w-[300px] bg-[#FFFDF9]/92 backdrop-blur-md p-3 pb-4 rounded-xl border-2 border-[#DFBC7D] card-shadow">
        <ScratchCard
          exhibit={current}
          isCleared={Boolean(clearedIds[current.id])}
          onClear={handleClear}
        />

        <div className="mt-3.5">
          <h3 className="font-serif italic text-lg text-[#4B2930] flex items-center justify-center gap-1.5">
            {clearedIds[current.id] ? (
              <>
                <Sparkles className="w-3.5 h-3.5 text-[#D89B3C]" />
                {current.title}
              </>
            ) : (
              'Hidden memory'
            )}
          </h3>
          <p className="mt-0.5 font-sans text-[11px] text-[#8D656D]">
            {current.subtitle}
          </p>
        </div>

        {/* Dots + Prev/Next */}
        <div className="mt-3 flex items-center justify-center gap-3 text-[#7D565E]">
          <button
            type="button"
            onClick={() => {
              soundManager.playPop()
              setIndex((i) => (i - 1 + exhibits.length) % exhibits.length)
            }}
            aria-label="Previous photo"
            className="p-1.5 rounded-full hover:bg-rose-50 active:scale-90 transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {exhibits.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                aria-label={`Exhibit ${idx + 1}`}
                onClick={() => {
                  soundManager.playPop()
                  setIndex(idx)
                }}
                className={`h-2 rounded-full transition-all ${
                  idx === index
                    ? 'w-5 bg-[#E63268]'
                    : clearedIds[ex.id]
                    ? 'w-2 bg-[#D9A754]'
                    : 'w-2 bg-rose-200'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              soundManager.playPop()
              setIndex((i) => (i + 1) % exhibits.length)
            }}
            aria-label="Next photo"
            className="p-1.5 rounded-full hover:bg-rose-50 active:scale-90 transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => {
          soundManager.playPop()
          onNext()
        }}
        className="mt-6 w-full max-w-[260px] py-3 rounded-full bg-[#E63268] text-white font-semibold text-sm shadow-lg shadow-rose-400/35 hover:bg-[#D02358] transition"
      >
        Keep walking
      </motion.button>
    </motion.div>
  )
}
