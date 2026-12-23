import * as React from "react"
import { blip } from "@/sound"

/* Each theme just turns the reds in the stylesheet round the colour wheel. */
const THEMES = [
  ["crimson", "Crimson", 0],
  ["amber", "Amber", 45],
  ["emerald", "Emerald", 135],
  ["cobalt", "Cobalt", 235],
  ["violet", "Violet", 290],
] as const

/* One sigil per stone, drawn on a 24×24 grid: flame, sun, leaf, moon, eye. */
const SIGILS: Record<string, string> = {
  crimson: "M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 0 2 1 3 2 3 1-2 1-5 1-8z",
  amber: "M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8zM11 2h2v4h-2zM11 18h2v4h-2zM2 11h4v2H2zM18 11h4v2h-4zM4.2 5.6l1.4-1.4 2.8 2.8L7 8.4zM15.6 17l1.4-1.4 2.8 2.8-1.4 1.4zM4.2 18.4L7 15.6 8.4 17l-2.8 2.8zM15.6 7l2.8-2.8 1.4 1.4L17 8.4z",
  emerald: "M20 4C10 4 5 9 5 15c0 1 0 2 .4 3L3 20.500 4.500 22 7 19.500c1 .4 2 .5 3 .5 6 0 10-6 10-16zM8 17l8-9-6 10z",
  cobalt: "M15 3a9 9 0 1 0 6 13A8 8 0 0 1 15 3zM18 6l1 2.5 2.500 1-2.500 1-1 2.500-1-2.500-2.500-1 2.500-1z",
  violet: "M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7zm10-4a4 4 0 1 0 0 8 4 4 0 1 0 0-8zm0 2l2 2-2 2-2-2z",
}

function Gem({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle className="runes" cx="24" cy="24" r="22.5" />
      <path className="setting" d="M24 3L45 24 24 45 3 24z" />
      <path className="stone" d="M24 7L41 24 24 41 7 24z" />
      {/* four lit and shaded faces give the stone its depth */}
      <path fill="#fff" opacity=".38" d="M24 7L7 24h8l9-9z" />
      <path fill="#fff" opacity=".16" d="M24 7l17 17h-8l-9-9z" />
      <path fill="#000" opacity=".22" d="M7 24l17 17v-8l-9-9z" />
      <path fill="#000" opacity=".45" d="M41 24L24 41v-8l9-9z" />
      <path className="table" d="M24 15l9 9-9 9-9-9z" />
      <path className="sigil" fillRule="evenodd" transform="translate(15.6 15.6) scale(.7)" d={SIGILS[id]} />
      {[[24, 3], [45, 24], [24, 45], [3, 24]].map(([x, y]) => (
        <circle key={`${x}-${y}`} className="prong" cx={x} cy={y} r="2.2" />
      ))}
    </svg>
  )
}

const saved = () => {
  try {
    return localStorage.getItem("portfolio-theme") ?? "crimson"
  } catch {
    return "crimson"
  }
}

export function applyTheme(id = saved()) {
  const t = THEMES.find((x) => x[0] === id) ?? THEMES[0]
  document.documentElement.dataset.theme = t[0]
  document.documentElement.style.setProperty("--turn", String(t[2]))
  return t[0]
}

export function Themes() {
  const [on, setOn] = React.useState<string>(() => applyTheme(document.documentElement.dataset.theme))
  return (
    <div className="themes" role="group" aria-label="Colour theme">
      {["tl", "tr", "bl", "br"].map((c) => (
        <i key={c} className={`corner ${c}`} aria-hidden="true" />
      ))}
      <p aria-hidden="true">
        <span>Theme</span> <b key={on}>{THEMES.find((t) => t[0] === on)?.[1]}</b>
      </p>
      <div>
        {THEMES.map(([id, label, turn]) => (
          <button
            key={id}
            type="button"
            title={label}
            aria-label={label}
            aria-pressed={on === id}
            style={{ "--swatch": turn } as React.CSSProperties}
            onClick={() => {
              setOn(applyTheme(id))
              blip("select")
              try {
                localStorage.setItem("portfolio-theme", id)
              } catch {
                /* remembering is optional */
              }
            }}
          >
            <Gem id={id} />
          </button>
        ))}
      </div>
    </div>
  )
}
