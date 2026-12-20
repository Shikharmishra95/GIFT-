import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { giftConfig } from '../data/giftConfig'
import { soundManager } from '../utils/soundEffects'

export default function RoomNotes({ onNext }) {
  const [opened, setOpened] = useState({})
  const notes = giftConfig.notes
  const openedCount = Object.keys(opened).length
  const allOpened = openedCount === notes.length

  const toggleNote = (id) => {
    if (!opened[id]) {
      soundManager.playPop()
      setOpened((prev) => ({ ...prev, [id]: true }))
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="w-full max-w-md mx-auto px-5 pt-10 pb-6 flex flex-col items-center text-center"
    >
      <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#B36C7B]">
        room 3 · the note wall
      </p>
      <h2 className="mt-1 font-serif font-bold text-2xl sm:text-3xl text-[#3A2426]">
        {giftConfig.senderName} wrote these{' '}
        <span className="italic text-[#E23D6D]">about you</span>
      </h2>
      <p className="mt-1 font-mono text-xs text-[#8E656C]">
        Tap each note to open it.
      </p>

      {/* 2x2 Note Cards Grid */}
      <div className="mt-6 grid grid-cols-2 gap-3.5 w-full">
        {notes.map((note) => {
          const isOpen = Boolean(opened[note.id])
          return (
            <motion.button
              key={note.id}
              type="button"
              onClick={() => toggleNote(note.id)}
              whileHover={{ scale: isOpen ? 1.01 : 1.03 }}
              whileTap={{ scale: 0.96 }}
              style={{ backgroundColor: isOpen ? note.color : '#FAF4EC' }}
              className={`min-h-[126px] rounded-xl p-3.5 border transition-all text-center flex flex-col items-center justify-center relative shadow-sm ${
                isOpen
                  ? 'border-rose-200 shadow-md'
                  : 'border-[#E6D6CA] hover:border-rose-300 cursor-pointer'
              }`}
            >
              {!isOpen ? (
                <div className="flex flex-col items-center">
                  <Mail className="w-4 h-4 text-[#9E8480] mb-1.5" />
                  <span className="font-mono text-[11px] tracking-widest text-[#826664]">
                    {note.label}
                  </span>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center"
                >
                  <span style={{ color: note.accent }} className="text-sm mb-1.5">
                    {note.icon}
                  </span>
                  <p className="font-sans text-xs sm:text-[13px] leading-snug text-[#462E31] font-medium">
                    {note.text}
                  </p>
                </motion.div>
              )}
            </motion.button>
          )
        })}
      </div>

      <p className="mt-5 font-mono text-xs text-[#8D646B]">
        {openedCount} of {notes.length} opened
      </p>

      <button
        type="button"
        disabled={!allOpened}
        onClick={() => {
          soundManager.playPop()
          onNext()
        }}
        className={`mt-4 w-full max-w-[260px] py-3 rounded-full font-semibold text-sm transition ${
          allOpened
            ? 'bg-[#F23F76] text-white shadow-lg shadow-rose-300/50 hover:bg-[#E12C64]'
            : 'bg-rose-200/70 text-rose-400 cursor-not-allowed'
        }`}
      >
        {allOpened ? 'Next room →' : 'Open every note first'}
      </button>
    </motion.div>
  )
}
