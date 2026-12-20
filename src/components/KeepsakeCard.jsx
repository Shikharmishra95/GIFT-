import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, RotateCcw } from 'lucide-react'
import { giftConfig } from '../data/giftConfig'
import { soundManager } from '../utils/soundEffects'

export default function KeepsakeCard({ onReplay }) {
  const [savedToast, setSavedToast] = useState(false)

  const handleSaveCard = () => {
    soundManager.playChime()

    const canvas = document.createElement('canvas')
    canvas.width = 960
    canvas.height = 1280
    const ctx = canvas.getContext('2d')

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      // Soft blurred ambient photo backdrop on the PNG itself!
      ctx.save()
      ctx.filter = 'blur(36px) saturate(1.3)'
      ctx.drawImage(img, -60, -60, canvas.width + 120, canvas.height + 120)
      ctx.restore()

      // Warm cream veil over blurred backdrop
      ctx.fillStyle = 'rgba(253, 249, 243, 0.80)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Outer inner card
      ctx.fillStyle = '#FFFDF9'
      ctx.fillRect(88, 80, canvas.width - 176, canvas.height - 160)
      ctx.strokeStyle = '#E8C5CF'
      ctx.lineWidth = 4
      ctx.strokeRect(88, 80, canvas.width - 176, canvas.height - 160)

      // Top label
      ctx.fillStyle = '#9E5466'
      ctx.font = 'bold 22px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('I LOVE YOU', canvas.width / 2, 155)

      // Couple headline
      ctx.fillStyle = '#731A35'
      ctx.font = 'italic 700 66px Georgia, serif'
      ctx.fillText(giftConfig.keepsake.coupleLine, canvas.width / 2, 238)

      // Real Photo inside Polaroid Frame
      const pSize = 440
      const px = (canvas.width - pSize) / 2
      const py = 285
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(px - 18, py - 18, pSize + 36, pSize + 54)
      ctx.strokeStyle = '#EFE2D8'
      ctx.lineWidth = 2
      ctx.strokeRect(px - 18, py - 18, pSize + 36, pSize + 54)

      // Center-crop square from 3:4 photo
      const sSize = Math.min(img.width, img.height)
      const sx = (img.width - sSize) / 2
      const sy = Math.max(0, (img.height - sSize) * 0.25)
      ctx.drawImage(img, sx, sy, sSize, sSize, px, py, pSize, pSize)

      // Quote box
      ctx.fillStyle = '#FFF2F6'
      ctx.fillRect(148, 805, canvas.width - 296, 130)
      ctx.fillStyle = '#4A2B30'
      ctx.font = 'italic 28px Georgia, serif'
      ctx.fillText(giftConfig.keepsake.quote, canvas.width / 2, 880)

      // Heart + Footer
      ctx.fillStyle = '#E63268'
      ctx.font = '64px serif'
      ctx.fillText('♥', canvas.width / 2, 1025)

      ctx.fillStyle = '#7D545C'
      ctx.font = 'italic 26px Georgia, serif'
      ctx.fillText(giftConfig.keepsake.footerTag, canvas.width / 2, 1095)

      ctx.fillStyle = '#B32146'
      ctx.font = 'bold 20px monospace'
      ctx.fillText('SEALED WITH LOVE · KHUSHI & SHIVA', canvas.width / 2, 1145)

      const link = document.createElement('a')
      link.download = `${giftConfig.recipientName}-and-${giftConfig.senderName}-Keepsake.png`
      link.href = canvas.toDataURL('image/png')
      link.click()

      setSavedToast(true)
      setTimeout(() => setSavedToast(false), 2600)
    }
    img.src = giftConfig.keepsake.photo
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-md mx-auto px-5 pt-8 pb-6 flex flex-col items-center text-center relative z-10"
    >
      <h2 className="font-serif italic font-bold text-3xl text-[#4A202B]">
        {giftConfig.keepsake.headline}
      </h2>

      {/* Keepsake Card with Real Photo */}
      <motion.div
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleSaveCard}
        className="mt-5 w-full max-w-[305px] bg-[#FFFDF9]/92 backdrop-blur-md border border-rose-200 rounded-2xl p-5 card-shadow cursor-pointer relative overflow-hidden"
      >
        <p className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9A4B5E]">
          I Love You
        </p>

        <h3 className="mt-1 font-script text-4xl text-[#7D1D3B] leading-tight">
          {giftConfig.keepsake.coupleLine}
        </h3>

        {/* Embedded Real Photo Polaroid */}
        <div className="mt-3.5 mx-auto w-44 bg-white p-2 pb-4 rounded-sm polaroid-shadow rotate-[-1.5deg]">
          <img
            src={giftConfig.keepsake.photo}
            alt="Khushi and Shiva"
            className="w-full aspect-square object-cover object-top rounded-[2px]"
          />
        </div>

        <div className="mt-4 bg-rose-50/80 border border-rose-100 rounded-xl px-3.5 py-3">
          <p className="font-serif italic text-xs sm:text-sm leading-relaxed text-[#4E3136]">
            {giftConfig.keepsake.quote}
          </p>
        </div>

        <div className="mt-3.5 flex items-center justify-center gap-1.5 text-[#E63268]">
          <span>♥</span>
        </div>

        <p className="mt-1 font-serif italic text-xs text-[#7D545C]">
          {giftConfig.keepsake.footerTag}
        </p>
      </motion.div>

      <button
        type="button"
        onClick={handleSaveCard}
        className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#E63268] text-white text-xs font-semibold shadow-md shadow-rose-400/35 hover:bg-[#D02358] transition"
      >
        <Download className="w-3.5 h-3.5" />
        {savedToast ? 'Saved to your device ♥' : 'Save keepsake photo card'}
      </button>

      <p className="mt-3 font-sans text-xs text-[#7D545C] max-w-xs leading-relaxed">
        Nobody else has this. Made by hand, for one person — and that person is you.
      </p>

      <button
        type="button"
        onClick={() => {
          soundManager.playPop()
          onReplay()
        }}
        className="mt-5 inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#8C5A65] hover:text-[#B32146] transition"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Replay from the beginning
      </button>
    </motion.div>
  )
}
