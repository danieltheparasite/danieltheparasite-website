import * as React from "react"
import camera from "@/camera.json"
import type { Mode } from "@/components/Room"

/* Boxes are in footage pixels (1440×1080), measured on the first frame. */
const TARGETS: Record<Mode, [label: string, x: number, y: number, w: number, h: number][]> = {
  pro: [
    ["Subject: Daniel", 625, 368, 198, 232],
    ["City feed", 22, 115, 450, 290],
    ["Light source", 30, 418, 320, 125],
    ["Blueprints", 1085, 205, 352, 375],
    ["Archive", 765, 250, 275, 200],
    ["Workstation", 318, 712, 495, 280],
    ["Flora", 165, 568, 150, 250],
    ["Fuel", 897, 953, 132, 115],
  ],
  personal: [
    ["Lore archive", 32, 118, 385, 560],
    ["Night window", 955, 140, 340, 320],
    ["Alarm", 1078, 488, 145, 190],
    ["Workstation", 50, 678, 558, 372],
  ],
}

export function Surveillance({ mode, spot }: { mode: Mode; spot: (r: { x: number; y: number; w: number; h: number }) => React.CSSProperties }) {
  const [cam, setCam] = React.useState([1, 0, 0])
  // The footage slowly zooms, so the boxes follow it.
  React.useEffect(() => {
    const keys = camera[mode === "pro" ? "professional" : "personal"]
    let raf = requestAnimationFrame(function tick() {
      const v = document.querySelectorAll<HTMLVideoElement>(".room video")
      const video = [...v].find((el) => el.closest("[data-on=true]"))
      const i = ((video?.currentTime ?? 0) * 30) / 12
      const a = keys[Math.min(keys.length - 1, Math.floor(i))], b = keys[Math.min(keys.length - 1, Math.floor(i) + 1)]
      setCam(a.map((n, k) => n + (b[k] - n) * (i % 1)))
      raf = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(raf)
  }, [mode])
  const [s, tx, ty] = cam
  return (
    <div className="watch" aria-hidden="true" key={mode}>
      {TARGETS[mode].map(([label, x, y, w, h], n) => {
        const box = spot({ x: x * s + tx, y: y * s + ty, w: w * s, h: h * s })
        const left = Number(box.left), top = Number(box.top)
        // Skip things that are (almost) out of shot, e.g. on narrow phones.
        if (left + Number(box.width) < 60 || left > window.innerWidth - 60) return null
        return (
          <div key={label} className="track" style={{ ...box, "--n": n } as React.CSSProperties}>
            {/* Keep the tag on screen when the box runs off an edge or under the top bar. */}
            <span data-low={top < 100 || undefined} style={{ left: Math.max(0, -left + 18) }}>{label}</span>
          </div>
        )
      })}
    </div>
  )
}
