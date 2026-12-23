import * as React from "react"
import { OLD_SITES } from "@/content"
import { FaceEggs } from "@/components/FaceEggs"
import { Surveillance } from "@/components/Surveillance"
import { RealTime } from "@/components/RealTime"

export type Mode = "pro" | "personal"

/** The cropped footage is 1440×1080. Positions below are in those pixels. */
const VW = 1440
const VH = 1080
const ROOMS = {
  pro: { file: "professional", wide: [0.5, 0.3], tall: [0.5, 0.5] },
  personal: { file: "personal", wide: [0.45, 0.25], tall: [0.36, 0.5] },
} as const

/* Easter eggs all live in the personal room. */
const DOORS = [
  { x: 672, y: 196, w: 148, h: 147, href: OLD_SITES.denial, label: "A red poster on the wall" },
  { x: 668, y: 388, w: 165, h: 72, href: OLD_SITES.official, label: "The subject tag" },
]
const ME = { x: 455, y: 393, w: 182, h: 215 }
const SIGN = { x: 427, y: 170, w: 204, h: 184 }

function useViewport() {
  const read = () => ({ w: document.documentElement.clientWidth, h: window.innerHeight })
  const [v, set] = React.useState(read)
  React.useEffect(() => {
    const on = () => set(read())
    window.addEventListener("resize", on)
    return () => window.removeEventListener("resize", on)
  }, [])
  return v
}

/** Smaller files for visitors who asked to save data or are on a slow connection. */
const light = () => {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
  return Boolean(c?.saveData || /2g|3g/.test(c?.effectiveType ?? ""))
}

export function Room({ mode, playing, warm, watching }: { mode: Mode; playing: boolean; warm: boolean; watching: boolean }) {
  const { w, h } = useViewport()
  const tall = w / h < 1
  const refs = { pro: React.useRef<HTMLVideoElement>(null), personal: React.useRef<HTMLVideoElement>(null) }
  // A room's video is only fetched once it is needed.
  const [loaded, setLoaded] = React.useState<Record<Mode, boolean>>({ pro: false, personal: false })
  React.useEffect(() => {
    setLoaded((l) => (l[mode] ? l : { ...l, [mode]: true }))
  }, [mode])
  React.useEffect(() => {
    if (warm) setLoaded({ pro: true, personal: true })
  }, [warm])

  React.useEffect(() => {
    const timers: number[] = []
    ;(["pro", "personal"] as Mode[]).forEach((m) => {
      const v = refs[m].current
      if (!v) return
      v.muted = true
      if (m === mode && playing) v.play().catch(() => {})
      else if (m === mode) v.pause()
      else timers.push(window.setTimeout(() => v.pause(), 1000)) // after the crossfade
    })
    return () => timers.forEach(clearTimeout)
  }, [mode, playing, loaded])

  const suffix = React.useMemo(() => (light() ? "-m" : ""), [])
  const room = ROOMS[mode]
  const [px, py] = tall ? room.tall : room.wide
  const s = Math.max(w / VW, h / VH)
  // Where a rectangle of the footage lands on screen.
  const spot = (r: { x: number; y: number; w: number; h: number }) => ({
    left: (w - VW * s) * px + r.x * s,
    top: (h - VH * s) * py + r.y * s,
    width: r.w * s,
    height: r.h * s,
  })

  return (
    <>
      <div className="room" aria-hidden="true">
        {(["pro", "personal"] as Mode[]).map((m) => {
          const [x, y] = tall ? ROOMS[m].tall : ROOMS[m].wide
          return (
            <div key={m} className="room-layer" data-on={m === mode}>
              {loaded[m] && (
                <video
                  ref={refs[m]}
                  src={`/video/${ROOMS[m].file}${suffix}.mp4`}
                  poster={`/video/${ROOMS[m].file}.jpg`}
                  style={{ objectPosition: `${x * 100}% ${y * 100}%` }}
                  muted
                  loop
                  playsInline
                  autoPlay={playing && m === mode}
                  preload="auto"
                  disablePictureInPicture
                />
              )}
            </div>
          )
        })}
        <div className="room-tint" />
        <div className="room-shade" />
      </div>
      {/* On upright screens the professional footage is nudged up (see index.css). */}
      {watching && <Surveillance mode={mode} spot={(r) => { const p = spot(r); return tall && mode === "pro" ? { ...p, top: p.top - h * 0.14 } : p }} />}
      {mode === "personal" && (
        <>
          {/* Quiet doors to my older sites. No tooltip on purpose. */}
          {DOORS.map((d) => (
            <a key={d.label} className="egg" href={d.href} target="_blank" rel="noreferrer" aria-label={d.label} style={spot(d)} />
          ))}
          <RealTime style={spot(SIGN)} />
          <FaceEggs style={spot(ME)} />
        </>
      )}
    </>
  )
}
