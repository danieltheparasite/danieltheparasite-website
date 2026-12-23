import * as React from "react"
import gsap from "gsap"
import { Room, type Mode } from "@/components/Room"
import { Professional } from "@/components/Professional"
import { Personal } from "@/components/Personal"
import { Rift } from "@/components/Rift"
import { still } from "@/components/ui"
import { Volume2, VolumeX } from "lucide-react"
import { blip, setSound, soundOn } from "@/sound"
import { WarClock } from "@/components/WarClock"
import { useTaps } from "@/use-taps"
import { applyTheme } from "@/components/Themes"

applyTheme()

const saved = (): Mode => {
  try {
    return sessionStorage.getItem("portfolio-mode") === "personal" ? "personal" : "pro"
  } catch {
    return "pro"
  }
}

export default function App() {
  const [mode, setMode] = React.useState<Mode>(saved) // the room on screen
  const [ui, setUi] = React.useState<Mode>(mode) // the interface, which follows a beat later
  const [playing, setPlaying] = React.useState(() => !still())
  const [warm, setWarm] = React.useState(false)
  const [watching, setWatching] = React.useState(false)
  // Easter egg: five taps on the countdown flips the site to a photo negative.
  const [negative, setNegative] = React.useState(false)
  const flip = useTaps(5, () => setNegative((v) => !v))
  React.useEffect(() => {
    document.documentElement.toggleAttribute("data-negative", negative)
  }, [negative])
  const [sound, setSoundState] = React.useState(soundOn)
  const stage = React.useRef<HTMLElement>(null)
  const tween = React.useRef<gsap.core.Tween | null>(null)

  const choose = (next: Mode) => {
    if (next === mode) return
    blip("switch")
    setMode(next)
    if (next === "pro") setNegative(false) // eggs stay on the personal side
    try {
      sessionStorage.setItem("portfolio-mode", next)
    } catch {
      /* remembering is optional */
    }
    window.scrollTo({ top: 0, behavior: "instant" })
    tween.current?.kill()
    if (still()) return setUi(next)
    tween.current = gsap.to(stage.current, { opacity: 0, duration: 0.28, ease: "power2.in", onComplete: () => setUi(next) })
  }

  React.useLayoutEffect(() => {
    document.documentElement.dataset.mode = ui
    if (still()) return
    const ctx = gsap.context(() => {
      gsap.set(stage.current, { opacity: 1 })
      gsap.from("[data-in]", { opacity: 0, y: 18, duration: 0.7, stagger: 0.12, ease: "power3.out", clearProps: "all" })
    }, stage)
    return () => ctx.revert()
  }, [ui])

  return (
    <>
      <Room mode={mode} playing={playing} warm={warm} watching={watching} />

      <header className="top">
        <WarClock onTap={mode === "personal" ? flip : undefined} />
        <div className="select" role="group" aria-label="Choose a side of my life" onPointerEnter={() => setWarm(true)} onFocus={() => setWarm(true)}>
          {([["pro", "Professional"], ["personal", "Personal"]] as const).map(([id, title]) => (
            <button key={id} type="button" aria-pressed={mode === id} aria-label={`${title} life`} onClick={() => choose(id)}>
              <img src={`/portrait-${id}.jpg`} alt="" width={200} height={240} />
              <span>
                <small>{mode === id ? "Playing as" : "Switch to"}</small>
                <b>{title}</b>
              </span>
            </button>
          ))}
        </div>
        <div className="system">
          <button type="button" onClick={() => { setSound(!sound); setSoundState(!sound); blip("select") }} aria-label={sound ? "Mute menu sounds" : "Turn menu sounds on"}>
            {sound ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          <button type="button" className="rec" aria-pressed={watching} onClick={() => { blip("switch"); setWatching((v) => !v) }} aria-label="Surveillance mode">
            <span>REC</span>
            <i data-on={playing} aria-hidden="true" />
          </button>
        </div>
      </header>
      <div className="frame" aria-hidden="true" />
      {watching && (
        <div className="watch-bar">
          <span role="status">Surveillance on</span>
          <button type="button" onClick={() => setPlaying((v) => !v)}>{playing ? "Pause footage" : "Play footage"}</button>
        </div>
      )}

      <main ref={stage}>
        {ui === "pro" ? (
          <>
            <Professional />
            <Rift />
          </>
        ) : (
          <Personal />
        )}
      </main>
    </>
  )
}
