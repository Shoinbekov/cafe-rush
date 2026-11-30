let audioCtx = null

function beep(frequency, duration, type = 'sine') {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    audioCtx = audioCtx || new Ctx()
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.type = type
    osc.frequency.value = frequency
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration)
    osc.connect(gain)
    gain.connect(audioCtx.destination)
    osc.start()
    osc.stop(audioCtx.currentTime + duration)
  } catch {
    // sound is optional
  }
}

export const sfx = {
  served: () => beep(880, 0.15, 'sine'),
  wrong: () => beep(180, 0.25, 'sawtooth'),
  angry: () => beep(300, 0.2, 'square'),
}
