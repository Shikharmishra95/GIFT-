import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import AmbientBackdrop from './components/AmbientBackdrop'
import FutureDrawer from './components/FutureDrawer'
import GiftIntro from './components/GiftIntro'
import RoseTransition from './components/RoseTransition'
import StoryScroll from './components/StoryScroll'
import PolaroidCollage from './components/PolaroidCollage'
import BowArrowGame from './components/BowArrowGame'
import LoveCalligraphy from './components/LoveCalligraphy'
import HeartTree from './components/HeartTree'
import MuseumDoor from './components/MuseumDoor'
import RoomGallery from './components/RoomGallery'
import RoomPuzzle from './components/RoomPuzzle'
import RoomNotes from './components/RoomNotes'
import RoomLetter from './components/RoomLetter'
import RoomPromises from './components/RoomPromises'
import KeepsakeCard from './components/KeepsakeCard'
import MuseumFooter from './components/MuseumFooter'
import { soundManager } from './utils/soundEffects'

const MUSEUM_ROOMS = ['gallery', 'puzzle', 'notes', 'letter', 'promises', 'keepsake']

export default function App() {
  const [stage, setStage] = useState('gift')
  const [showRoses, setShowRoses] = useState(false)
  const [muted, setMuted] = useState(false)
  const [highestMuseumStage, setHighestMuseumStage] = useState('gallery')

  const isMuseumRoom = MUSEUM_ROOMS.includes(stage)

  const goToStage = (nextStage) => {
    setStage(nextStage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const nextIdx = MUSEUM_ROOMS.indexOf(nextStage)
    const highIdx = MUSEUM_ROOMS.indexOf(highestMuseumStage)
    if (nextIdx > highIdx) {
      setHighestMuseumStage(nextStage)
    }
  }

  const toggleMute = () => {
    const next = !muted
    setMuted(next)
    soundManager.setMuted(next)
  }

  const handleReplay = () => {
    setHighestMuseumStage('gallery')
    setStage('gift')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen w-full relative flex flex-col overflow-x-hidden">
      {/* Soft Blurred Real Photos & Bokeh Depth Layer */}
      <AmbientBackdrop darkPink={stage === 'calligraphy'} />

      {/* Cute Corner Slide-Out Future Planner */}
      <FutureDrawer currentStage={stage} onJumpStage={goToStage} />

      {/* Global Music Toggle */}
      {stage !== 'gift' && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute music' : 'Mute music'}
          className="fixed top-4 right-4 z-40 w-9 h-9 rounded-full bg-white/85 backdrop-blur-md border border-rose-200 shadow-sm flex items-center justify-center text-[#7D4050] hover:bg-white transition"
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      )}

      {/* Rose Bloom Curtain Overlay */}
      {showRoses && (
        <RoseTransition
          onComplete={() => {
            setShowRoses(false)
          }}
        />
      )}

      <main className="flex-1 flex flex-col relative z-10">
        <AnimatePresence mode="wait">
          {stage === 'gift' && (
            <GiftIntro
              key="gift"
              onOpen={() => {
                setShowRoses(true)
                setTimeout(() => goToStage('story'), 950)
              }}
            />
          )}

          {stage === 'story' && (
            <StoryScroll key="story" onNext={() => goToStage('collage')} />
          )}

          {stage === 'collage' && (
            <PolaroidCollage key="collage" onNext={() => goToStage('bow')} />
          )}

          {stage === 'bow' && (
            <BowArrowGame key="bow" onNext={() => goToStage('calligraphy')} />
          )}

          {stage === 'calligraphy' && (
            <LoveCalligraphy key="calligraphy" onNext={() => goToStage('tree')} />
          )}

          {stage === 'tree' && (
            <HeartTree key="tree" onNext={() => goToStage('door')} />
          )}

          {stage === 'door' && (
            <MuseumDoor key="door" onEnter={() => goToStage('gallery')} />
          )}

          {stage === 'gallery' && (
            <RoomGallery key="gallery" onNext={() => goToStage('puzzle')} />
          )}

          {stage === 'puzzle' && (
            <RoomPuzzle key="puzzle" onNext={() => goToStage('notes')} />
          )}

          {stage === 'notes' && (
            <RoomNotes key="notes" onNext={() => goToStage('letter')} />
          )}

          {stage === 'letter' && (
            <RoomLetter key="letter" onNext={() => goToStage('promises')} />
          )}

          {stage === 'promises' && (
            <RoomPromises key="promises" onComplete={() => goToStage('keepsake')} />
          )}

          {stage === 'keepsake' && (
            <KeepsakeCard key="keepsake" onReplay={handleReplay} />
          )}
        </AnimatePresence>
      </main>

      {isMuseumRoom && (
        <div className="relative z-10">
          <MuseumFooter
            currentStage={stage}
            highestUnlocked={highestMuseumStage}
            onNavigate={goToStage}
          />
        </div>
      )}
    </div>
  )
}
