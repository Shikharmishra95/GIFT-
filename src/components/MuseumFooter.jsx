import { Lock, Image as ImageIcon, Grid3X3, StickyNote, Mail, CheckCircle2, Heart } from 'lucide-react'
import { giftConfig } from '../data/giftConfig'

const STEPS = [
  { key: 'gallery', icon: ImageIcon, label: 'Gallery' },
  { key: 'puzzle', icon: Grid3X3, label: 'Puzzle' },
  { key: 'notes', icon: StickyNote, label: 'Notes' },
  { key: 'letter', icon: Mail, label: 'Letter' },
  { key: 'promises', icon: CheckCircle2, label: 'Promises' },
  { key: 'keepsake', icon: Heart, label: 'Keepsake' },
]

export default function MuseumFooter({ currentStage, highestUnlocked, onNavigate }) {
  const currentIdx = STEPS.findIndex((s) => s.key === currentStage)
  const highestIdx = STEPS.findIndex((s) => s.key === highestUnlocked)

  return (
    <footer className="w-full pt-2 pb-6 flex flex-col items-center">
      <div className="flex items-center gap-2 bg-white/75 backdrop-blur-sm border border-rose-200/80 px-3.5 py-2 rounded-full shadow-sm">
        <span className="w-6 h-6 rounded-full bg-rose-100 text-[#B32146] flex items-center justify-center">
          <Lock className="w-3 h-3" />
        </span>
        {STEPS.map((step, idx) => {
          const Icon = step.icon
          const isActive = idx === currentIdx
          const isUnlocked = idx <= Math.max(currentIdx, highestIdx)
          return (
            <button
              key={step.key}
              type="button"
              disabled={!isUnlocked}
              onClick={() => isUnlocked && onNavigate(step.key)}
              title={step.label}
              className={`w-7 h-7 rounded-full flex items-center justify-center transition ${
                isActive
                  ? 'bg-[#F23F76] text-white scale-110 shadow-sm'
                  : isUnlocked
                  ? 'bg-rose-100/80 text-[#9B3955] hover:bg-rose-200 cursor-pointer'
                  : 'bg-[#F5ECE4] text-[#C6B3AE] cursor-not-allowed'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
            </button>
          )
        })}
      </div>

      <p className="mt-3 font-mono text-[10px] text-[#9A7178]">
        Made with ♥ for {giftConfig.recipientName} by {giftConfig.senderName}
      </p>
    </footer>
  )
}
