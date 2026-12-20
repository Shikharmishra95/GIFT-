import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { giftConfig } from '../data/giftConfig'
import { soundManager } from '../utils/soundEffects'

const EXPO_OUT = [0.16, 1, 0.3, 1]

export default function PolaroidCollage({ onNext }) {
  const [zoomed, setZoomed] = useState(null)

  const handleProceed = () => {
    soundManager.playPop()
    onNext()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-10 select-none relative z-10"
    >
      {/* Polaroid Grid Collage */}
      <div className="max-w-md w-full grid grid-cols-2 gap-4 sm:gap-5 items-center justify-items-center">
        {giftConfig.polaroids.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => {
              soundManager.playPop()
              setZoomed(item)
            }}
            initial={{ opacity: 0, y: -42, scale: 0.86, rotate: item.rotate * 2 }}
            animate={{
              opacity: 1,
              y: item.offsetY,
              x: item.offsetX * 0.4,
              scale: 1,
              rotate: item.rotate,
            }}
            transition={{
              delay: idx * 0.18,
              duration: 0.75,
              ease: EXPO_OUT,
            }}
            whileHover={{ scale: 1.06, rotate: 0, zIndex: 20 }}
            whileTap={{ scale: 0.97 }}
            className="bg-[#FFFDF9] p-2.5 pb-5 rounded-sm polaroid-shadow w-36 sm:w-44 transition-shadow text-left cursor-pointer focus:outline-none"
          >
            <div className="w-full aspect-[3/4] overflow-hidden bg-rose-50">
              <img
                src={item.src}
                alt={item.caption}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-2 font-hand text-sm sm:text-base text-[#523035] text-center leading-tight">
              {item.caption}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Bottom Reveal Heading + Clean CTA */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.65, ease: EXPO_OUT }}
        className="mt-11 text-center flex flex-col items-center"
      >
        <h2 className="font-serif italic font-semibold text-2xl sm:text-3xl text-[#9E1C40] drop-shadow-sm">
          {giftConfig.collageHeading}
        </h2>
        <p className="mt-1.5 font-sans text-xs text-[#7E525A]">
          Tap any photo to zoom in, or step inside
        </p>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleProceed}
          className="mt-5 px-7 py-3 rounded-full bg-[#E63268] text-white font-semibold text-sm shadow-lg shadow-rose-400/35 hover:bg-[#D02358] transition"
        >
          Step inside
        </motion.button>
      </motion.div>

      {/* Photo Lightbox Preview */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(null)}
            className="fixed inset-0 z-50 bg-[#240B13]/75 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.35, ease: EXPO_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFFDF9] p-3.5 pb-6 rounded-sm max-w-xs w-full polaroid-shadow relative"
            >
              <button
                type="button"
                onClick={() => setZoomed(null)}
                aria-label="Close photo"
                className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white text-[#592631] shadow-md flex items-center justify-center hover:bg-rose-50"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={zoomed.src}
                alt={zoomed.caption}
                className="w-full aspect-[3/4] object-cover rounded-[2px]"
              />
              <p className="mt-3 font-hand text-xl text-[#4E2A30] text-center">
                {zoomed.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
