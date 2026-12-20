import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Eye } from 'lucide-react'
import { giftConfig } from '../data/giftConfig'
import { soundManager } from '../utils/soundEffects'

// Deterministic solvable shuffle (not already solved)
function createShuffledTiles() {
  const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8]
  // Swap pairs cleanly so it takes ~4-8 fun moves to restore
  const swaps = [
    [0, 4],
    [1, 3],
    [2, 7],
    [5, 8],
    [6, 1],
  ]
  for (const [a, b] of swaps) {
    ;[arr[a], arr[b]] = [arr[b], arr[a]]
  }
  return arr
}

export default function RoomPuzzle({ onNext }) {
  const [tiles, setTiles] = useState(() => createShuffledTiles())
  const [selectedIdx, setSelectedIdx] = useState(null)
  const [dragIdx, setDragIdx] = useState(null)
  const [moves, setMoves] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [peeking, setPeeking] = useState(false)

  const solved = tiles.every((tile, idx) => tile === idx)

  useEffect(() => {
    if (solved) return
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(interval)
  }, [solved])

  useEffect(() => {
    if (solved) {
      soundManager.playChime()
    }
  }, [solved])

  const swapPositions = (a, b) => {
    if (a === b || solved) return
    soundManager.playPop()
    setTiles((prev) => {
      const next = [...prev]
      ;[next[a], next[b]] = [next[b], next[a]]
      return next
    })
    setMoves((m) => m + 1)
  }

  const handleTileTap = (posIdx) => {
    if (solved) return
    if (selectedIdx === null) {
      soundManager.playPop()
      setSelectedIdx(posIdx)
    } else if (selectedIdx === posIdx) {
      setSelectedIdx(null)
    } else {
      swapPositions(selectedIdx, posIdx)
      setSelectedIdx(null)
    }
  }

  const formatTime = (secs) => {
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
        room 2 · the restoration desk
      </p>
      <h2 className="mt-1 font-serif font-bold text-2xl sm:text-3xl text-[#3A2426]">
        This photo <span className="italic text-[#E23D6D]">fell apart.</span>
      </h2>
      <p className="mt-1 font-mono text-xs text-[#8E656C] max-w-xs">
        Nine pieces. Tap two to swap them, or drag one where you want it.
      </p>

      {/* 3x3 Puzzle Frame */}
      <div className="mt-5 relative w-full max-w-[300px] aspect-square bg-white p-2 rounded-xl border border-rose-200 card-shadow">
        <div
          className={`w-full h-full grid grid-cols-3 grid-rows-3 ${
            solved ? 'gap-0' : 'gap-1'
          } transition-all duration-500 rounded-lg overflow-hidden`}
        >
          {tiles.map((tileId, posIdx) => {
            const row = Math.floor(tileId / 3)
            const col = tileId % 3
            const isSelected = selectedIdx === posIdx
            return (
              <div
                key={tileId}
                draggable={!solved}
                onDragStart={() => setDragIdx(posIdx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragIdx !== null) {
                    swapPositions(dragIdx, posIdx)
                    setDragIdx(null)
                    setSelectedIdx(null)
                  }
                }}
                onClick={() => handleTileTap(posIdx)}
                style={{
                  backgroundImage: `url(${giftConfig.puzzlePhoto})`,
                  backgroundSize: '300% 300%',
                  backgroundPosition: `${col * 50}% ${row * 50}%`,
                }}
                className={`w-full h-full cursor-pointer transition-transform duration-150 select-none ${
                  isSelected
                    ? 'ring-4 ring-[#F23F76] scale-95 z-10 shadow-md'
                    : 'hover:brightness-105'
                } ${solved ? 'rounded-none' : 'rounded-[4px]'}`}
              />
            )
          })}
        </div>

        {/* Hold to Peek Overlay */}
        {peeking && (
          <div className="absolute inset-2 rounded-lg overflow-hidden z-20 pointer-events-none">
            <img
              src={giftConfig.puzzlePhoto}
              alt="Peek original"
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>

      {/* Stats Pill Bar */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <span className="px-3 py-1 rounded-full bg-white border border-rose-200/80 font-mono text-[11px] text-[#6B444A] shadow-sm">
          Moves {moves}
        </span>
        <span className="px-3 py-1 rounded-full bg-white border border-rose-200/80 font-mono text-[11px] text-[#6B444A] shadow-sm">
          ⏱ {formatTime(seconds)}
        </span>
        {!solved && (
          <button
            type="button"
            onPointerDown={() => setPeeking(true)}
            onPointerUp={() => setPeeking(false)}
            onPointerLeave={() => setPeeking(false)}
            className="px-3 py-1 rounded-full bg-white border border-rose-200/80 font-mono text-[11px] text-[#6B444A] shadow-sm flex items-center gap-1 active:bg-rose-50 select-none"
          >
            <Eye className="w-3.5 h-3.5" /> Hold to peek
          </button>
        )}
      </div>

      {/* Completion Message */}
      {solved && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 font-serif italic text-xs sm:text-sm text-[#844C57]"
        >
          Fixed it in <strong className="text-[#B32146]">{moves} moves</strong> &amp;{' '}
          <strong className="text-[#B32146]">{formatTime(seconds)}</strong>. {giftConfig.senderName} would like you to know that took him longer.
        </motion.p>
      )}

      {/* Next Room Button */}
      <button
        type="button"
        disabled={!solved}
        onClick={() => {
          soundManager.playPop()
          onNext()
        }}
        className={`mt-6 w-full max-w-[260px] py-3 rounded-full font-semibold text-sm transition ${
          solved
            ? 'bg-[#F23F76] text-white shadow-lg shadow-rose-300/50 hover:bg-[#E12C64]'
            : 'bg-rose-200/70 text-rose-400 cursor-not-allowed'
        }`}
      >
        {solved ? 'Next room →' : 'Restore the photo to continue'}
      </button>
    </motion.div>
  )
}
