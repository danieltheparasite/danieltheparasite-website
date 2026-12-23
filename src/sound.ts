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
