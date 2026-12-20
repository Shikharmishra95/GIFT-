import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { giftConfig } from '../data/giftConfig'
import { soundManager } from '../utils/soundEffects'

export default function RoomLetter({ onNext }) {
  const [opened, setOpened] = useState(false)

  const openEnvelope = () => {
    if (opened) return
    soundManager.playChime()
    setOpened(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="w-full max-w-md mx-auto px-5 pt-10 pb-6 flex flex-col items-center text-center relative z-10"
    >
      <p className="font-sans text-xs font-medium tracking-wider text-[#9A4B5E]">
        Room 4 · The Reading Room
      </p>
      <h2 className="mt-1 font-serif font-bold text-2xl sm:text-3xl text-[#3A2426]">
        {!opened ? (
          <>
            A letter, sealed just for <span className="italic text-[#D8295C]">you</span>.
          </>
        ) : (
          <>
            {giftConfig.senderName} wrote <span className="italic text-[#D8295C]">you this</span>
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
              <svg
                viewBox="0 0 288 192"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <polygon points="0,0 144,104 288,0" fill="#B07142" stroke="#8C5229" strokeWidth="1.5" />
                <line x1="0" y1="192" x2="112" y2="90" stroke="#8C5229" strokeWidth="1.3" opacity="0.7" />
                <line x1="288" y1="192" x2="176" y2="90" stroke="#8C5229" strokeWidth="1.3" opacity="0.7" />
              </svg>

              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.92 }}
                className="relative z-10 mt-6 w-14 h-14 rounded-full bg-gradient-to-br from-[#FF5C8E] to-[#C81E56] border-2 border-[#FF8FB1]/60 shadow-lg flex items-center justify-center"
              >
                <span className="text-white text-lg drop-shadow">♥</span>
              </motion.div>
            </div>

            <p className="mt-4 font-sans text-xs text-[#7D535B]">
              Tap the seal to open it.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 w-full"
          >
            {/* Cream Ruled Letter Paper */}
            <div className="bg-[#FFFDF9]/92 backdrop-blur-md border border-[#E7D8C9] rounded-2xl p-6 text-left card-shadow relative">
              <p className="font-hand text-2xl text-[#4A2C30] font-bold">
                {giftConfig.letter.greeting}
              </p>

              <div className="mt-3.5 space-y-3 font-hand text-lg sm:text-xl leading-snug text-[#53353A]">
                {giftConfig.letter.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <p className="mt-5 text-right font-script text-3xl text-[#B32146]">
                {giftConfig.letter.signOff}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                soundManager.playPop()
                onNext()
              }}
              className="mt-6 w-full max-w-[260px] py-3 rounded-full bg-[#E63268] text-white font-semibold text-sm shadow-lg shadow-rose-400/35 hover:bg-[#D02358] transition"
            >
              One last room
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
