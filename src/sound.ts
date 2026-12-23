/* Tiny synthesised menu blips. No audio files. */
let ctx: AudioContext | null = null
let on = (() => {
  try {
    return localStorage.getItem("portfolio-sound") !== "off"
  } catch {
    return true
  }
})()

export const soundOn = () => on
export function setSound(v: boolean) {
  on = v
  try {
    localStorage.setItem("portfolio-sound", v ? "on" : "off")
  } catch {
    /* optional */
  }
}

const TUNES = { move: [520], select: [440, 660], back: [440, 300], switch: [262, 392, 523] }

export function blip(kind: keyof typeof TUNES) {
  if (!on) return
  // Browsers only allow audio after a click or key press, so hovering stays silent until then.
  if (!ctx && kind === "move") return
  ctx ??= new AudioContext()
  void ctx.resume()
  TUNES[kind].forEach((f, i) => {
    const t = ctx!.currentTime + i * 0.055
    const o = ctx!.createOscillator()
    const g = ctx!.createGain()
    o.type = "square"
    o.frequency.value = f
    g.gain.setValueAtTime(kind === "move" ? 0.018 : 0.035, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07)
    o.connect(g).connect(ctx!.destination)
    o.start(t)
    o.stop(t + 0.08)
  })
}

/* Browsers keep audio locked until a click, tap or key press. Scrolling doesn't count. */
const listeners = new Set<() => void>()
export const audioReady = () => ctx?.state === "running"
export function onAudio(fn: () => void) {
  listeners.add(fn)
  return () => void listeners.delete(fn)
}
const unlock = () => {
  ctx ??= new AudioContext()
  void ctx.resume().then(() => listeners.forEach((fn) => fn()))
}
for (const e of ["pointerdown", "keydown", "touchend"]) window.addEventListener(e, unlock, { passive: true })

/* The rift: a low rumble that swells while it tears wider, with crackles along the way. */
let rift: { gain: GainNode; filter: BiquadFilterNode; noise: AudioBuffer } | null = null
let lastP = 0, lastStep = 0, energy = 0

function build(ac: AudioContext) {
  const noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate)
  const data = noise.getChannelData(0)
  let brown = 0
  for (let i = 0; i < data.length; i++) {
    brown = (brown + 0.02 * (Math.random() * 2 - 1)) / 1.02
    data[i] = brown * 3.5
  }
  const gain = ac.createGain()
  gain.gain.value = 0
  const filter = ac.createBiquadFilter()
  filter.type = "lowpass"
  filter.Q.value = 6
  filter.connect(gain).connect(ac.destination)
  const src = ac.createBufferSource()
  src.buffer = noise
  src.loop = true
  src.connect(filter)
  src.start()
  for (const f of [55, 82.9]) {
    const o = ac.createOscillator()
    o.type = "sawtooth"
    o.frequency.value = f
    const g = ac.createGain()
    g.gain.value = 0.25
    o.connect(g).connect(filter)
    o.start()
  }
  return { gain, filter, noise }
}

function crackle(ac: AudioContext, noise: AudioBuffer) {
  const t = ac.currentTime
  const src = ac.createBufferSource()
  src.buffer = noise
  src.playbackRate.value = 3 + Math.random() * 4
  const band = ac.createBiquadFilter()
  band.type = "bandpass"
  band.frequency.value = 900 + Math.random() * 2600
  const g = ac.createGain()
  g.gain.setValueAtTime(0.5, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12)
  src.connect(band).connect(g).connect(ac.destination)
  src.start(t, Math.random() * 1.5, 0.6)
}

/** Call every frame with how far open the rift is (0 to 1). */
export function riftSound(p: number) {
  const change = p - lastP
  lastP = p
  energy = Math.max(energy * 0.94, Math.min(1, change > 0 ? change * 45 : -change * 18))
  if (!ctx || ctx.state !== "running") return
  if (!on || p < 0.02) return riftHush()
  rift ??= build(ctx)
  const t = ctx.currentTime
  rift.gain.gain.setTargetAtTime(0.05 * p + 0.32 * energy, t, 0.08)
  rift.filter.frequency.setTargetAtTime(110 + 420 * p + 700 * energy, t, 0.1)
  const step = Math.floor(p * 28)
  if (step > lastStep) crackle(ctx, rift.noise)
  lastStep = step
}

export function riftHush() {
  energy = 0
  if (ctx && rift) rift.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.05)
}
