import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  X,
  Plus,
  Check,
  Trash2,
  Send,
  Plane,
  HeartHandshake,
  Briefcase,
  Home,
  Moon,
  Hourglass,
} from 'lucide-react'
import confetti from 'canvas-confetti'
import { giftConfig } from '../data/giftConfig'
import { soundManager } from '../utils/soundEffects'

const STORAGE_KEY = 'khushi_shiva_future_dreams_v1'

const CATEGORIES = [
  {
    id: 'trips',
    label: 'Trips',
    icon: Plane,
    titlePlaceholder: 'Where do we go? (e.g. Manali / Goa)',
    suggestions: [
      {
        label: 'Manali Snowfall',
        title: 'Manali Snowfall Getaway',
        targetDate: 'Dec 2027',
        fields: { f1: 'Just Shiva & me, cozy cabin', f2: 'Snowball fight, bonfire & hot chocolate' },
      },
      {
        label: 'Goa Sunset Beach',
        title: 'Goa Beach & Scooty Rides',
        targetDate: 'Next Year',
        fields: { f1: 'Sunset walks, ocean breeze', f2: 'Watch sunset barefoot & click Polaroids' },
      },
    ],
    fields: [
      { key: 'f1', label: 'With whom & vibe', placeholder: 'Just us two, road trip, cozy hills...' },
      { key: 'f2', label: 'Must-do things there', placeholder: 'Bonfire, sunrise, Polaroids...' },
    ],
  },
  {
    id: 'marriage',
    label: 'Marriage',
    icon: HeartHandshake,
    titlePlaceholder: 'Our Wedding Dream Title (e.g. Sunset Pheras)',
    suggestions: [
      {
        label: 'Intimate Fairy-Light Shaadi',
        title: 'Intimate Sunset Wedding',
        targetDate: 'Our Big Day',
        fields: {
          f1: 'Open lawn under warm fairy lights',
          f2: 'Crimson red lehenga & minimal jewellery',
          f3: 'Ivory sherwani matching my dupatta',
          f4: 'Secret first-look & our favorite song dance',
        },
      },
    ],
    fields: [
      { key: 'f1', label: 'How & where', placeholder: 'Pahadi mandap, sunset lawn, temple...' },
      { key: 'f2', label: 'What Khushi will wear', placeholder: 'Color, lehenga/saree, jewellery...' },
      { key: 'f3', label: 'What Shiva will wear', placeholder: 'Sherwani/suit color & matching detail...' },
      { key: 'f4', label: 'Must-do rituals & moments', placeholder: 'First look, handwritten vows, dance...' },
    ],
  },
  {
    id: 'career',
    label: 'Career',
    icon: Briefcase,
    titlePlaceholder: 'Dream Job or Goal (e.g. My Dream Role)',
    suggestions: [
      {
        label: 'Dream Job Milestone',
        title: 'Landing My Dream Job',
        targetDate: '2027',
        fields: {
          f1: 'Fancy dinner date + long night drive with Shiva',
        },
      },
    ],
    fields: [
      { key: 'f1', label: "How we'll celebrate when it happens", placeholder: 'Dinner date, trip, surprise gift...' },
    ],
  },
  {
    id: 'home',
    label: 'Dream Home',
    icon: Home,
    titlePlaceholder: 'Our Future Home (e.g. Cozy Balcony Apartment)',
    suggestions: [
      {
        label: 'Balcony & Fairy Lights',
        title: 'Our Cozy Little Home',
        targetDate: 'Someday Soon',
        fields: {
          f1: 'Warm lights, plants & a Polaroid photo wall of us',
          f2: 'Morning coffee corner & a cute swing',
        },
      },
    ],
    fields: [
      { key: 'f1', label: 'City & home vibe', placeholder: 'Quiet neighborhood, warm lights, plants...' },
      { key: 'f2', label: 'Must-have corner inside', placeholder: 'Coffee bar, photo wall, puppy corner...' },
    ],
  },
  {
    id: 'dates',
    label: 'Dates',
    icon: Moon,
    titlePlaceholder: 'Cute Date Idea (e.g. Midnight Ice Cream Drive)',
    suggestions: [
      {
        label: 'Rainy Long Drive',
        title: 'Midnight Rain Long Drive',
        targetDate: 'Next Monsoon',
        fields: {
          f1: 'Our playlist playing, cutting chai & windows slightly down',
        },
      },
      {
        label: 'Cook Together Night',
        title: 'Cooking Dinner Together',
        targetDate: 'This Month',
        fields: {
          f1: 'Making pasta/maggi, messy kitchen & laughing',
        },
      },
    ],
    fields: [
      { key: 'f1', label: 'Little details to make it perfect', placeholder: 'Music, food, outfit, vibe...' },
    ],
  },
  {
    id: 'wishes',
    label: 'Future Wish',
    icon: Hourglass,
    titlePlaceholder: 'Wish Title (e.g. To Us in 2030)',
    suggestions: [
      {
        label: 'To Our Future Selves',
        title: 'To Us, 5 Years From Now',
        targetDate: '2031',
        fields: {
          f1: 'No matter how busy life gets, never lose this softness between us.',
        },
      },
    ],
    fields: [
      { key: 'f1', label: 'Message to our future selves', placeholder: 'Write a promise or wish for later...' },
    ],
  },
]

const CARD_COLORS = [
  { name: 'Rose', hex: '#FFF4F7' },
  { name: 'Peach', hex: '#FFF7EE' },
  { name: 'Lavender', hex: '#F8F4FF' },
  { name: 'Sage', hex: '#F2FAF6' },
]

const QUICK_ROOMS = [
  { id: 'gift', label: 'Gift Box' },
  { id: 'story', label: 'Our Story' },
  { id: 'collage', label: 'Polaroids' },
  { id: 'bow', label: 'Bow Game' },
  { id: 'tree', label: 'Heart Tree' },
  { id: 'door', label: 'Museum Door' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'puzzle', label: 'Puzzle' },
  { id: 'notes', label: 'Notes' },
  { id: 'letter', label: 'Letter' },
  { id: 'promises', label: 'Promises' },
  { id: 'keepsake', label: 'Keepsake' },
]

function formatToday() {
  return new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default function FutureDrawer({ currentStage, onJumpStage }) {
  const [open, setOpen] = useState(false)
  const [dreams, setDreams] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) return JSON.parse(saved)
    } catch {
      // Ignore storage errors
    }
    return giftConfig.starterDreams
  })

  const [filterCat, setFilterCat] = useState('all')
  const [showComposer, setShowComposer] = useState(false)
  const [category, setCategory] = useState('trips')
  const [title, setTitle] = useState('')
  const [targetDate, setTargetDate] = useState('')
  const [author, setAuthor] = useState('Khushi ✨')
  const [cardColor, setCardColor] = useState('#FFF4F7')
  const [fieldValues, setFieldValues] = useState({})

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dreams))
    } catch {
      // Ignore storage errors
    }
  }, [dreams])

  const activeCategoryObj = CATEGORIES.find((c) => c.id === category) || CATEGORIES[0]
  const achievedCount = dreams.filter((d) => d.achieved).length

  const visibleDreams =
    filterCat === 'all' ? dreams : dreams.filter((d) => d.category === filterCat)

  const handleCategorySwitch = (nextCat) => {
    setCategory(nextCat)
    setFieldValues({})
  }

  const applySuggestion = (s) => {
    soundManager.playPop()
    setTitle(s.title)
    setTargetDate(s.targetDate)
    setFieldValues(s.fields)
  }

  const handleSaveDream = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    const details = activeCategoryObj.fields
      .map((f) => ({
        label: f.label,
        value: (fieldValues[f.key] || '').trim(),
      }))
      .filter((d) => d.value.length > 0)

    const newDream = {
      id: `dream-${Date.now()}`,
      category,
      title: title.trim(),
      targetDate: targetDate.trim() || 'Someday',
      author,
      color: cardColor,
      createdAt: formatToday(),
      achieved: false,
      details,
    }

    soundManager.playChime()
    setDreams((prev) => [newDream, ...prev])
    setTitle('')
    setTargetDate('')
    setFieldValues({})
    setShowComposer(false)
    setFilterCat('all')
  }

  const toggleAchieved = (id) => {
    setDreams((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d
        const nextVal = !d.achieved
        if (nextVal) {
          soundManager.playStamp()
          confetti({
            particleCount: 55,
            spread: 60,
            origin: { x: 0.25, y: 0.6 },
            colors: ['#E63268', '#FFD77A', '#FFA6C1', '#FFFFFF'],
          })
        } else {
          soundManager.playPop()
        }
        return { ...d, achieved: nextVal }
      })
    )
  }

  const deleteDream = (id) => {
    soundManager.playPop()
    setDreams((prev) => prev.filter((d) => d.id !== id))
  }

  const shareToWhatsApp = (dream) => {
    const catLabel = CATEGORIES.find((c) => c.id === dream.category)?.label || dream.category
    const lines = [
      `✨ *Our Future Dream (${catLabel})*`,
      `*${dream.title}*`,
      `Target: ${dream.targetDate}`,
      ...dream.details.map((d) => `• ${d.label}: ${d.value}`),
      `Planned on ${dream.createdAt} — by ${dream.author}`,
    ]
    const url = `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const isDarkPink = currentStage === 'calligraphy'

  return (
    <>
      {/* Cute Corner Floating Trigger Pill */}
      <motion.button
        type="button"
        onClick={() => {
          soundManager.playPop()
          setOpen(true)
        }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.95 }}
        className={`fixed top-4 left-4 z-40 inline-flex items-center gap-2 px-3.5 py-2 rounded-full backdrop-blur-md border shadow-sm transition text-xs font-semibold ${
          isDarkPink
            ? 'bg-white/20 border-white/40 text-white hover:bg-white/30'
            : 'bg-white/88 border-rose-200 text-[#7D243C] hover:bg-white'
        }`}
      >
        <Sparkles className="w-3.5 h-3.5 text-[#E63268]" />
        <span>Our Future</span>
        <span
          className={`px-1.5 py-0.5 rounded-full text-[10px] leading-none ${
            isDarkPink ? 'bg-white/25 text-white' : 'bg-rose-100 text-[#B32146]'
          }`}
        >
          {dreams.length}
        </span>
      </motion.button>

      {/* Slide-Out Future Planner Drawer */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex">
            {/* Scrim */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-[#2A0E17]/45 backdrop-blur-[2px]"
            />

            {/* Drawer Panel */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-[420px] h-full bg-[#FAF3EB]/96 backdrop-blur-xl border-r border-rose-200/80 shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Drawer Header */}
              <div className="px-5 pt-5 pb-4 border-b border-rose-200/60 bg-[#FFFDF9]/80 flex items-start justify-between gap-3">
                <div>
                  <p className="font-sans text-[11px] font-semibold tracking-wider uppercase text-[#B36C7B]">
                    {giftConfig.recipientName} &amp; {giftConfig.senderName}
                  </p>
                  <h2 className="font-serif italic font-bold text-2xl text-[#4A1C2A]">
                    Plan Our Future
                  </h2>
                  <p className="mt-0.5 font-sans text-xs text-[#7D535B]">
                    {dreams.length} dreams saved · {achievedCount} came true
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close planner"
                  className="p-2 rounded-full bg-rose-50 text-[#7D3B4C] hover:bg-rose-100 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                {/* Quick Room Jump Strip */}
                <div>
                  <p className="font-sans text-[11px] font-semibold text-[#8E6068] mb-1.5 px-1">
                    Jump to any moment
                  </p>
                  <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                    {QUICK_ROOMS.map((room) => (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => {
                          soundManager.playPop()
                          onJumpStage(room.id)
                          setOpen(false)
                        }}
                        className={`shrink-0 px-3 py-1 rounded-full text-[11px] font-medium border transition ${
                          currentStage === room.id
                            ? 'bg-[#E63268] text-white border-[#E63268]'
                            : 'bg-white/85 text-[#663A43] border-rose-200/80 hover:border-rose-300'
                        }`}
                      >
                        {room.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Add New Dream Toggle Button */}
                {!showComposer ? (
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playPop()
                      setShowComposer(true)
                    }}
                    className="w-full py-3 px-4 rounded-2xl bg-[#E63268] text-white font-semibold text-sm shadow-md shadow-rose-300/40 hover:bg-[#D02358] transition flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add a New Dream
                  </button>
                ) : (
                  <motion.form
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    onSubmit={handleSaveDream}
                    className="bg-[#FFFDF9] border border-rose-200 rounded-2xl p-4 shadow-sm space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif italic font-bold text-base text-[#5E2233]">
                        New Dream Card
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowComposer(false)}
                        className="text-xs font-medium text-[#8C6068] hover:text-[#4A202B]"
                      >
                        Cancel
                      </button>
                    </div>

                    {/* Category Selector */}
                    <div className="grid grid-cols-3 gap-1.5">
                      {CATEGORIES.map((cat) => {
                        const Icon = cat.icon
                        const active = category === cat.id
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => handleCategorySwitch(cat.id)}
                            className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-[11px] font-semibold border transition ${
                              active
                                ? 'bg-rose-50 border-[#E63268] text-[#B32146]'
                                : 'bg-[#FAF5EE] border-[#E7DCD2] text-[#6A4A50] hover:border-rose-200'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                            <span>{cat.label}</span>
                          </button>
                        )
                      })}
                    </div>

                    {/* Quick Inspiration Chips */}
                    {activeCategoryObj.suggestions.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-medium text-[#9A6E76]">Ideas:</span>
                        {activeCategoryObj.suggestions.map((s) => (
                          <button
                            key={s.label}
                            type="button"
                            onClick={() => applySuggestion(s)}
                            className="text-[10px] px-2.5 py-1 rounded-full bg-rose-50 text-[#A82C50] border border-rose-200/70 hover:bg-rose-100 transition"
                          >
                            + {s.label}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Title & Target Date */}
                    <div>
                      <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder={activeCategoryObj.titlePlaceholder}
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF5EE] border border-[#E3D5CA] text-xs sm:text-sm text-[#3A2426] placeholder:text-[#A4888C] focus:outline-none focus:border-[#E63268]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={targetDate}
                        onChange={(e) => setTargetDate(e.target.value)}
                        placeholder="By when? (e.g. Dec 2027)"
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF5EE] border border-[#E3D5CA] text-xs text-[#3A2426] placeholder:text-[#A4888C] focus:outline-none focus:border-[#E63268]"
                      />
                      <select
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        className="w-full px-2.5 py-2 rounded-xl bg-[#FAF5EE] border border-[#E3D5CA] text-xs text-[#3A2426] focus:outline-none focus:border-[#E63268]"
                      >
                        <option value="Khushi ✨">By Khushi ✨</option>
                        <option value="Together 🫶">Together 🫶</option>
                        <option value="Shiva ♡">By Shiva ♡</option>
                      </select>
                    </div>

                    {/* Guided Category Fields */}
                    {activeCategoryObj.fields.map((f) => (
                      <div key={f.key}>
                        <label className="block text-[11px] font-medium text-[#754C54] mb-1">
                          {f.label}
                        </label>
                        <input
                          type="text"
                          value={fieldValues[f.key] || ''}
                          onChange={(e) =>
                            setFieldValues((prev) => ({ ...prev, [f.key]: e.target.value }))
                          }
                          placeholder={f.placeholder}
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF5EE] border border-[#E3D5CA] text-xs text-[#3A2426] placeholder:text-[#A4888C] focus:outline-none focus:border-[#E63268]"
                        />
                      </div>
                    ))}

                    {/* Mood Color Picker */}
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] font-medium text-[#754C54]">Card paper:</span>
                      <div className="flex items-center gap-2">
                        {CARD_COLORS.map((c) => (
                          <button
                            key={c.hex}
                            type="button"
                            title={c.name}
                            onClick={() => setCardColor(c.hex)}
                            style={{ backgroundColor: c.hex }}
                            className={`w-6 h-6 rounded-full border transition ${
                              cardColor === c.hex
                                ? 'border-[#E63268] scale-110 ring-2 ring-rose-200'
                                : 'border-[#D9C8BE]'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-full bg-[#E63268] text-white font-semibold text-xs shadow hover:bg-[#D02358] transition"
                    >
                      Save Dream ♡
                    </button>
                  </motion.form>
                )}

                {/* Category Filter Bar */}
                <div className="flex gap-1.5 overflow-x-auto pb-1">
                  <button
                    type="button"
                    onClick={() => setFilterCat('all')}
                    className={`shrink-0 px-3 py-1 rounded-full text-[11px] font-semibold transition ${
                      filterCat === 'all'
                        ? 'bg-[#5E2233] text-white'
                        : 'bg-white/75 text-[#6E4950] border border-rose-200/70'
                    }`}
                  >
                    All ({dreams.length})
                  </button>
                  {CATEGORIES.map((cat) => {
                    const count = dreams.filter((d) => d.category === cat.id).length
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setFilterCat(cat.id)}
                        className={`shrink-0 px-3 py-1 rounded-full text-[11px] font-semibold transition ${
                          filterCat === cat.id
                            ? 'bg-[#5E2233] text-white'
                            : 'bg-white/75 text-[#6E4950] border border-rose-200/70'
                        }`}
                      >
                        {cat.label} {count > 0 ? `(${count})` : ''}
                      </button>
                    )
                  })}
                </div>

                {/* Saved Scrapbook Dream Cards */}
                <div className="space-y-3 pb-4">
                  {visibleDreams.length === 0 ? (
                    <div className="text-center py-8 px-4 bg-[#FFFDF9]/80 rounded-2xl border border-rose-200/60">
                      <p className="font-serif italic text-base text-[#6E3D49]">
                        No dreams in this category yet.
                      </p>
                      <p className="mt-1 text-xs text-[#8D646B]">
                        Tap &ldquo;Add a New Dream&rdquo; above to plan something special!
                      </p>
                    </div>
                  ) : (
                    visibleDreams.map((dream) => {
                      const catObj = CATEGORIES.find((c) => c.id === dream.category) || CATEGORIES[0]
                      const Icon = catObj.icon
                      return (
                        <motion.div
                          key={dream.id}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          style={{ backgroundColor: dream.color || '#FFF4F7' }}
                          className="rounded-2xl p-4 border border-rose-200/80 shadow-sm relative overflow-hidden"
                        >
                          {/* Top Meta Row */}
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/85 border border-rose-200/70 text-[10px] font-semibold text-[#9A3350]">
                              <Icon className="w-3 h-3" />
                              {catObj.label}
                            </span>

                            <div className="flex items-center gap-1.5">
                              <span className="text-[10px] font-medium text-[#865B63] bg-white/75 px-2 py-0.5 rounded-full">
                                {dream.targetDate}
                              </span>
                              <button
                                type="button"
                                onClick={() => deleteDream(dream.id)}
                                aria-label="Delete dream"
                                className="p-1 text-[#A47980] hover:text-[#B81D3A] transition"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Title */}
                          <h3 className="mt-2 font-serif italic font-bold text-lg text-[#4A1C2A] leading-snug">
                            {dream.title}
                          </h3>

                          {/* Guided Details */}
                          {dream.details?.length > 0 && (
                            <div className="mt-2 space-y-1.5">
                              {dream.details.map((d, i) => (
                                <p key={i} className="text-xs text-[#4F3236] leading-relaxed">
                                  <span className="font-semibold text-[#8C374F]">{d.label}: </span>
                                  {d.value}
                                </p>
                              ))}
                            </div>
                          )}

                          {/* Achieved Golden Stamp */}
                          {dream.achieved && (
                            <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border-2 border-[#C88D2B] text-[#9E6A14] bg-amber-50/90 font-mono font-bold text-[10px] tracking-wider">
                              <Check className="w-3 h-3 stroke-[3]" />
                              DREAM CAME TRUE
                            </div>
                          )}

                          {/* Footer: Date Stamp + Actions */}
                          <div className="mt-3 pt-2.5 border-t border-rose-200/50 flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] text-[#8E656D]">
                              {dream.createdAt} · {dream.author}
                            </span>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => toggleAchieved(dream.id)}
                                className={`px-2.5 py-1 rounded-full text-[10px] font-semibold transition ${
                                  dream.achieved
                                    ? 'bg-amber-100 text-[#9B6613]'
                                    : 'bg-white/90 text-[#6D3B46] border border-rose-200 hover:bg-rose-50'
                                }`}
                              >
                                {dream.achieved ? 'Achieved ✓' : 'Mark True'}
                              </button>

                              <button
                                type="button"
                                onClick={() => shareToWhatsApp(dream)}
                                title="Send this dream to Shiva on WhatsApp"
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E63268] text-white text-[10px] font-semibold hover:bg-[#D02358] transition"
                              >
                                <Send className="w-2.5 h-2.5" />
                                Share
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )
                    })
                  )}
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
