// Web Audio API sound effects + gentle romantic music-box loop + real MP3 support

class SoundManager {
  constructor() {
    this.ctx = null
    this.muted = false
    this.bgAudio = null
    this.bgPlaying = false
    this.synthInterval = null
    this.noteIndex = 0
  }

  ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  setMuted(muted) {
    this.muted = muted
    if (this.bgAudio) {
      this.bgAudio.muted = muted
    }
    if (muted && this.synthInterval) {
      clearInterval(this.synthInterval)
      this.synthInterval = null
    } else if (!muted && this.bgPlaying && !this.bgAudio) {
      this.startSynthLoop()
    }
  }

  startBackgroundMusic(url) {
    if (this.bgPlaying) return
    this.bgPlaying = true
    this.ensureContext()

    if (url) {
      const audio = new Audio(url)
      audio.loop = true
      audio.volume = 0.35
      audio.muted = this.muted
      audio
        .play()
        .then(() => {
          this.bgAudio = audio
        })
        .catch(() => {
          // If no MP3 is placed yet, gracefully play soft synthesized music-box melody
          if (!this.muted) this.startSynthLoop()
        })
    } else if (!this.muted) {
      this.startSynthLoop()
    }
  }

  startSynthLoop() {
    if (this.synthInterval) return
    // Gentle warm music-box arpeggio (Fmaj7 -> Dm7 -> Bbmaj7 -> C7)
    const melody = [
      349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
      293.66, 349.23, 440.0, 523.25, 440.0, 349.23,
      233.08, 293.66, 349.23, 440.0, 349.23, 293.66,
      261.63, 329.63, 392.0, 466.16, 392.0, 329.63,
    ]
    const playStep = () => {
      if (this.muted || !this.bgPlaying) return
      const freq = melody[this.noteIndex % melody.length]
      this.noteIndex += 1
      this.playTone(freq, 0.55, 'sine', 0.032)
    }
    playStep()
    this.synthInterval = setInterval(playStep, 520)
  }

  playTone(freq, duration = 0.2, type = 'sine', volume = 0.08) {
    if (this.muted) return
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, now)
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + duration + 0.02)
  }

  playChime() {
    this.playTone(523.25, 0.35, 'sine', 0.07)
    setTimeout(() => this.playTone(659.25, 0.4, 'sine', 0.06), 90)
    setTimeout(() => this.playTone(783.99, 0.55, 'sine', 0.05), 180)
  }

  playPop() {
    if (this.muted) return
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(320, now)
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.09)
    gain.gain.setValueAtTime(0.09, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.12)
  }

  playKnock() {
    if (this.muted) return
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(160, now)
    osc.frequency.exponentialRampToValueAtTime(62, now + 0.11)
    gain.gain.setValueAtTime(0.24, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.14)
  }

  playDoorCreak() {
    this.playTone(220, 0.5, 'sine', 0.06)
    setTimeout(() => this.playTone(329.63, 0.65, 'sine', 0.06), 140)
    setTimeout(() => this.playTone(440, 0.8, 'sine', 0.07), 280)
  }

  playStamp() {
    if (this.muted) return
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(140, now)
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.18)
    gain.gain.setValueAtTime(0.28, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.22)
    setTimeout(() => this.playChime(), 160)
  }
}

export const soundManager = new SoundManager()
