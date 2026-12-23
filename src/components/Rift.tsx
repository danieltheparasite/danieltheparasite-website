import * as React from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SHOWCASE } from "@/content"
import { still } from "@/components/ui"

gsap.registerPlugin(ScrollTrigger)

/*  The crack from my old site, now torn across the room itself.
    Scroll is the only thing that opens it: 0 = nothing drawn at all. */

const G = "47,217,138"
const CODE = [
  "$ git clone danieltheparasite", "const repos = await gh.list()", "for (const r of repos) {", "  r.open()", "}",
  "def build(idea):", "    return demo(idea)", "git push origin main", "fetch('/api/github')", "  .then((r) => r.json())",
  "if (!finished) keep_going()", "while (true) { ship() }", "$ npm run build", "✓ compiled in 2.1s", "$ vercel --prod",
  "// you found the crack", "0x4f 0x70 0x65 0x6e", "await page.goto(showcase)", "const mood = 'wrath'", "console.log('hello?')",
]
const SCRAPS = ["0x4f", "git", "=>", "{ }", "01", "fn()", "</>", "npm", "&&", "0b1", "!==", "[0]", "open", "$ _", "return", "await"]

function seeded(a: number) {
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Torn paper edge: midpoint displacement gives big bends with fine teeth. */
function tear(seed: number, depth = 7, roughness = 1) {
  const r = seeded(seed)
  let pts = [0, 0]
  let amp = 0.55 * roughness
  for (let d = 0; d < depth; d++) {
    const next: number[] = []
    for (let i = 0; i < pts.length - 1; i++) next.push(pts[i], (pts[i] + pts[i + 1]) / 2 + (r() - 0.5) * amp)
    next.push(pts[pts.length - 1])
    pts = next
    amp *= 0.68
  }
  return pts
}
const TOP = tear(11, 7, 1.5)
const BOT = tear(29, 7, 1.5)
const MID = tear(5)
const N = TOP.length - 1

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

type Pt = [number, number]
const trace = (pts: Pt[]) => {
  const p = new Path2D()
  pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)))
  return p
}

export function Rift() {
  const zone = React.useRef<HTMLElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const link = React.useRef<HTMLAnchorElement>(null)
  const words = React.useRef<HTMLHeadingElement>(null)

  React.useEffect(() => {
    const cv = canvas.current!
    const ctx = cv.getContext("2d")!
    const reduced = still()
    let W = 0, H = 0, p = 0, raf = 0, last = 0, phase = 0, spawn = 0
    const scraps: { x: number; y: number; vx: number; vy: number; g: number; age: number; life: number; t: string }[] = []

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, W, H)
      if (p < 0.02) {
        scraps.length = 0
        return
      }
      const grow = smooth(0.02, 0.8, p)
      const span = W * (0.1 + 1.0 * smooth(0.02, 0.65, p))
      const left = W / 2 - span / 2
      const gap = Math.min(H * 0.22, 200) * (0.05 + 0.95 * Math.pow(grow, 1.5))
      const cy = H * 0.58
      const top: Pt[] = [], bot: Pt[] = []
      for (let i = 0; i <= N; i++) {
        const u = i / N
        const env = Math.pow(Math.sin(Math.PI * u), 0.6)
        const x = left + u * span
        const mid = cy + MID[i] * H * 0.09
        top.push([x, mid - env * gap * Math.max(0.12, 0.66 + TOP[i])])
        bot.push([x, mid + env * gap * Math.max(0.12, 0.66 + BOT[i])])
      }
      const hole = trace([...top, ...bot.slice().reverse()])
      hole.closePath()

      // Burgundy layer of torn "surface", peeled back around the hole.
      const flap = 6 + 22 * grow
      const under = trace([
        ...top.map(([x, y], i): Pt => [x, y - flap * Math.max(0, 0.6 + BOT[(i * 3) % N] * 2) * Math.sin((Math.PI * i) / N)]),
        ...bot.map(([x, y], i): Pt => [x, y + flap * Math.max(0, 0.6 + TOP[(i * 5) % N] * 2) * Math.sin((Math.PI * i) / N)]).reverse(),
      ])
      under.closePath()
      ctx.save()
      ctx.shadowColor = "rgba(0,0,0,.8)"
      ctx.shadowBlur = 28
      ctx.fillStyle = "#3a0d17"
      ctx.fill(under)
      ctx.restore()
      ctx.strokeStyle = "rgba(158,27,44,.75)"
      ctx.lineWidth = 1.2
      ctx.stroke(under)

      // The dark underneath, with code running in it.
      ctx.save()
      ctx.clip(hole)
      ctx.fillStyle = "#010604"
      ctx.fillRect(0, 0, W, H)
      const glow = ctx.createRadialGradient(W / 2, cy, 0, W / 2, cy, W * 0.55)
      glow.addColorStop(0, `rgba(${G},${0.2 * grow})`)
      glow.addColorStop(1, `rgba(${G},0)`)
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, W, H)
      ctx.font = '12px "IBM Plex Mono", monospace'
      const colW = W < 600 ? 190 : 250
      for (let c = 0; c * colW < W + colW; c++) {
        const speed = (12 + ((c * 37) % 23)) * (c % 2 ? -1 : 1)
        const off = phase * speed
        for (let k = Math.floor(-off / 18) - 1; k * 18 + off < H + 18; k++) {
          const y = k * 18 + off
          if (y < cy - gap * 2 || y > cy + gap * 2) continue
          const h = Math.abs(Math.sin(k * 12.9898 + c * 78.233) * 43758.5453) % 1
          ctx.fillStyle = `rgba(${G},${0.12 + 0.62 * h})`
          ctx.fillText(CODE[(((k + c * 7) % CODE.length) + CODE.length) % CODE.length], c * colW + 10, y)
        }
      }
      // Two inner lips give it depth.
      ctx.fillStyle = "rgba(0,0,0,.55)"
      for (const [edge, dir] of [[top, 1], [bot, -1]] as const) {
        const lip = trace([...edge, ...edge.map(([x, y], i): Pt => [x, y + dir * gap * Math.max(0.05, 0.3 + (dir > 0 ? BOT : TOP)[i] * 0.8)]).reverse()])
        ctx.fill(lip)
      }
      ctx.lineWidth = 18
      ctx.strokeStyle = "rgba(1,6,4,.75)"
      ctx.stroke(hole)
      ctx.restore()

      // Restrained emerald rim.
      ctx.save()
      ctx.shadowColor = `rgba(${G},.8)`
      ctx.shadowBlur = 14 + 10 * grow
      ctx.strokeStyle = `rgba(${G},${0.55 + 0.35 * grow})`
      ctx.lineWidth = 1.3
      ctx.stroke(hole)
      ctx.restore()

      // Hairline fissures branching off the edges.
      const reach = smooth(0.3, 0.9, p)
      ctx.strokeStyle = `rgba(${G},${0.45 * reach})`
      ctx.lineWidth = 0.8
      ;[[0.18, -1], [0.34, 1], [0.52, -1], [0.68, 1], [0.83, -1]].forEach(([u, d], n) => {
        const i = Math.round(u * N)
        let [x, y] = d < 0 ? top[i] : bot[i]
        ctx.beginPath()
        ctx.moveTo(x, y)
        for (let s = 1; s <= 6; s++) {
          x += (TOP[(n * 17 + s * 9) % N] * 90 + (n % 2 ? 7 : -7)) * reach
          y += d * (9 + Math.abs(BOT[(n * 23 + s * 11) % N]) * 40) * reach
          ctx.lineTo(x, y)
        }
        ctx.stroke()
      })

      // Code spilling out into the room, falling from the lower lip.
      if (!reduced && dt > 0 && p > 0.18) {
        spawn += dt * 22 * grow
        while (spawn >= 1) {
          spawn--
          if (scraps.length > 90) break
          const i = 8 + Math.floor(Math.random() * (N - 16))
          const up = Math.random() < 0.35
          const [x, y] = up ? top[i] : bot[i]
          scraps.push({ x, y, vx: (Math.random() - 0.5) * 40, vy: up ? -(20 + Math.random() * 45) : 8 + Math.random() * 30, g: up ? 0 : 38, age: 0, life: 2 + Math.random() * 2.4, t: SCRAPS[(Math.random() * SCRAPS.length) | 0] })
        }
        ctx.font = '11px "IBM Plex Mono", monospace'
        for (let i = scraps.length - 1; i >= 0; i--) {
          const s = scraps[i]
          s.age += dt
          if (s.age > s.life) {
            scraps.splice(i, 1)
            continue
          }
          s.vy += s.g * dt
          s.x += s.vx * dt
          s.y += s.vy * dt
          ctx.fillStyle = `rgba(${G},${Math.sin((Math.PI * s.age) / s.life) * 0.85})`
          ctx.fillText(s.t, s.x, s.y)
        }
      }
      // Whole lines that have escaped and settled outside.
      const leak = smooth(0.55, 1, p)
      if (leak > 0) {
        ctx.font = '12px "IBM Plex Mono", monospace'
        const spots = [[0.06, 1.9], [0.7, 2.15], [0.3, 2.45], [0.78, -1.75]]
        spots.forEach(([u, v], n) => {
          const text = CODE[(n * 5 + 3) % CODE.length]
          ctx.fillStyle = `rgba(${G},${0.45 * leak})`
          ctx.fillText(text.slice(0, Math.ceil(text.length * leak)), u * W, cy + v * gap)
        })
      }
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      phase += dt
      draw(dt)
      raf = p >= 0.02 && !document.hidden ? requestAnimationFrame(tick) : 0
    }
    const kick = () => {
      if (reduced) return draw(0)
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }
    const apply = (v: number) => {
      p = v
      link.current!.dataset.open = String(p > 0.35)
      words.current!.style.opacity = String(smooth(0.3, 0.7, p))
      kick()
      if (p < 0.02) draw(0)
    }
    const resize = () => {
      W = document.documentElement.clientWidth
      H = window.innerHeight
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      cv.width = W * dpr
      cv.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(0)
    }
    resize()
    const st = ScrollTrigger.create({
      trigger: zone.current,
      start: "top 85%",
      end: "bottom bottom",
      onUpdate: (self) => apply(self.progress),
      onRefresh: (self) => apply(self.progress),
    })
    window.addEventListener("resize", resize)
    document.addEventListener("visibilitychange", kick)
    return () => {
      st.kill()
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
      document.removeEventListener("visibilitychange", kick)
    }
  }, [])

  return (
    <section className="rift" ref={zone} aria-label="Something is leaking through">
      <canvas ref={canvas} aria-hidden="true" />
      <div className="rift-stage">
        <h2 ref={words}>
          Something is leaking through. <span>Explore to find out.</span>
        </h2>
        <a
          ref={link}
          href={SHOWCASE}
          target="_blank"
          rel="noreferrer"
          data-open="false"
          onFocus={() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: still() ? "auto" : "smooth" })}
        >
          <span className="sr">Look into the crack: opens my GitHub showcase in a new tab</span>
        </a>
      </div>
    </section>
  )
}
