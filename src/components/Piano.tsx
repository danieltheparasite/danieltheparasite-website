import * as React from "react"

/** One playable octave, synthesised in the browser. Keys A–K also play while it has focus. */
const NOTES = [
  ["C", "a", 261.63], ["C#", "w", 277.18], ["D", "s", 293.66], ["D#", "e", 311.13], ["E", "d", 329.63], ["F", "f", 349.23], ["F#", "t", 369.99],
  ["G", "g", 392], ["G#", "y", 415.3], ["A", "h", 440], ["A#", "u", 466.16], ["B", "j", 493.88], ["C", "k", 523.25],
] as const

export function Piano() {
  const ctx = React.useRef<AudioContext | null>(null)
  const [down, setDown] = React.useState(-1)
  React.useEffect(() => () => void ctx.current?.close(), [])

  const play = (i: number) => {
    const ac = (ctx.current ??= new AudioContext())
    void ac.resume()
    const t = ac.currentTime
    const gain = ac.createGain()
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(0.22, t + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.4)
    gain.connect(ac.destination)
    for (const [mult, type] of [[1, "triangle"], [2, "sine"]] as const) {
      const o = ac.createOscillator()
      o.type = type
      o.frequency.value = NOTES[i][2] * mult
      const g = ac.createGain()
      g.gain.value = mult === 1 ? 1 : 0.18
      o.connect(g).connect(gain)
      o.start(t)
      o.stop(t + 1.5)
    }
    setDown(i)
    window.setTimeout(() => setDown((d) => (d === i ? -1 : d)), 160)
  }

  let white = 0
  return (
    <div
      className="piano"
      role="group"
      aria-label="Playable piano"
      onKeyDown={(e) => {
        const i = NOTES.findIndex((n) => n[1] === e.key.toLowerCase())
        if (i >= 0 && !e.repeat) play(i)
      }}
    >
      {NOTES.map(([name, key, f], i) => {
        const black = name.includes("#")
        const at = black ? white : white++
        return (
          <button
            key={f}
            type="button"
            className={black ? "black" : "white"}
            style={{ left: black ? `calc(${at} * 12.5% - 3.8%)` : `${at * 12.5}%` }}
            data-down={down === i}
            aria-label={`Play ${name}, key ${key}`}
            onPointerDown={() => play(i)}
            onClick={(e) => e.detail === 0 && play(i)}
          >
            <span aria-hidden="true">{key}</span>
          </button>
        )
      })}
    </div>
  )
}
