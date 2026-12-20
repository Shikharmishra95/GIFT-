import { useState } from 'react'
import { motion } from 'framer-motion'
import { giftConfig } from '../data/giftConfig'
import { soundManager } from '../utils/soundEffects'

export default function MuseumDoor({ onEnter }) {
  const [knocks, setKnocks] = useState(0)
  const [isOpening, setIsOpening] = useState(false)
  const [ringSwing, setRingSwing] = useState(false)

  const handleKnock = () => {
    if (isOpening || knocks >= 3) return
    const nextKnocks = knocks + 1
    setKnocks(nextKnocks)
    setRingSwing(true)
    setTimeout(() => setRingSwing(false), 320)
    soundManager.playKnock()

    if (nextKnocks === 3) {
      setTimeout(() => {
        soundManager.playDoorCreak()
        setIsOpening(true)
      }, 450)
      setTimeout(() => {
        onEnter()
      }, 2400)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen w-full flex flex-col items-center justify-center px-5 py-10 select-none"
    >
      {/* Top Banner */}
      <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#B36C7B] bg-rose-100/70 px-3 py-1 rounded-full mb-3">
        closed to everyone, except you
      </p>
      <h1 className="font-serif font-bold text-2xl sm:text-3xl text-[#3A2426] text-center">
        {giftConfig.museum.titlePrefix}{' '}
        <span className="italic text-[#B32146]">{giftConfig.museum.titleHighlight}</span>
      </h1>
      <p className="mt-1.5 font-mono text-xs text-[#8D646B]">{giftConfig.museum.rule}</p>

      {/* Door Frame with 3D Perspective */}
      <div className="mt-8 relative w-64 sm:w-72 h-[370px] rounded-t-[140px] bg-[#2D1826] p-2.5 shadow-2xl border-4 border-[#633352]">
        {/* Warm golden interior revealed when door opens */}
        <div className="w-full h-full rounded-t-[130px] bg-gradient-to-b from-[#FFF6D6] via-[#FFE5B4] to-[#FFD29D] flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.85),transparent_70%)]" />
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={isOpening ? { opacity: 1, scale: 1 } : { opacity: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="relative z-10"
          >
            <h2 className="font-serif italic font-bold text-2xl text-[#6E263B]">
              {giftConfig.museum.welcomeTitle}
            </h2>
            <p className="mt-2 font-mono text-xs text-[#7D4954] leading-relaxed">
              {giftConfig.museum.welcomeSubtitle}
            </p>
          </motion.div>
        </div>

        {/* Swinging Purple Door Leaf */}
        <motion.div
          onClick={handleKnock}
          animate={
            isOpening
              ? { rotateY: -78 }
              : ringSwing
              ? { scale: [1, 0.99, 1] }
              : { rotateY: 0 }
          }
          transition={{ duration: isOpening ? 1.1 : 0.25, ease: 'easeInOut' }}
          style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
          className="absolute inset-2.5 rounded-t-[128px] bg-gradient-to-b from-[#9E5283] to-[#7D3A66] border-2 border-[#B874A0] cursor-pointer flex flex-col items-center pt-14 shadow-inner"
        >
          {/* Museum Plaque */}
          <div className="bg-[#FDF9F3] border border-[#D4AF6A] rounded-md px-4 py-2 text-center shadow-sm w-44">
            <p className="font-serif font-semibold text-xs text-[#4C2634]">
              {giftConfig.museum.plaqueTitle}
            </p>
            <p className="font-mono text-[10px] text-[#8E6570] mt-0.5">
              {giftConfig.museum.plaqueSubtitle}
            </p>
          </div>

          {/* Door Panel Trim */}
          <div className="mt-6 w-40 h-44 border border-[#B874A0]/45 rounded-lg flex items-center justify-center relative">
            {/* Brass Ring Knocker */}
            <motion.div
              animate={ringSwing ? { rotate: [-14, 18, -8, 0] } : {}}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center"
            >
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#F7D78E] to-[#B78332] border border-[#7E5617] shadow" />
              <div className="-mt-1 w-12 h-12 rounded-full border-[6px] border-[#E7BC63] shadow-md" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Knock Progress Dots & Prompt */}
      <div className="mt-6 flex items-center gap-2.5">
        {[1, 2, 3].map((dot) => (
          <motion.span
            key={dot}
            animate={knocks >= dot ? { scale: [1, 1.35, 1] } : {}}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${
              knocks >= dot ? 'bg-[#B32146]' : 'bg-rose-200 border border-rose-300'
            }`}
          />
        ))}
      </div>

      <p className="mt-2.5 font-mono text-xs text-[#8D646B]">
        {isOpening
          ? 'Walking you in...'
          : knocks === 0
          ? 'Tap the brass ring 👆'
          : knocks === 1
          ? 'Knock 1 of 3 — keep knocking...'
          : knocks === 2
          ? 'One more knock...'
          : "Someone's coming..."}
      </p>
    </motion.div>
  )
}
