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

/* Five differently cut stones: outline, highlight, body, shade and glint. */
const GEMS: Record<string, [string, string][]> = {
  crimson: [["O", "M7 0h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM5 2h1v1h-1zM9 2h1v1h-1zM5 3h1v1h-1zM10 3h1v1h-1zM1 4h2v1h-2zM5 4h1v1h-1zM10 4h1v1h-1zM13 4h1v1h-1zM0 5h1v1h-1zM3 5h1v1h-1zM5 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM14 5h2v1h-2zM0 6h1v1h-1zM3 6h1v1h-1zM5 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM15 6h1v1h-1zM1 7h1v1h-1zM4 7h1v1h-1zM11 7h1v1h-1zM14 7h1v1h-1zM1 8h1v1h-1zM14 8h1v1h-1zM1 9h1v1h-1zM14 9h1v1h-1zM1 10h1v1h-1zM13 10h1v1h-1zM2 11h1v1h-1zM13 11h1v1h-1zM2 12h1v1h-1zM13 12h1v1h-1zM2 13h1v1h-1zM13 13h1v1h-1zM3 14h1v1h-1zM12 14h1v1h-1zM3 15h10v1h-10z"], ["H", "M7 1h1v1h-1zM6 2h2v1h-2zM6 3h2v1h-2zM7 4h1v1h-1zM1 5h2v1h-2zM7 5h1v1h-1zM1 6h2v1h-2zM7 6h1v1h-1zM5 7h3v1h-3zM2 8h1v1h-1zM5 8h3v1h-3zM2 9h1v1h-1zM5 9h3v1h-3zM2 10h2v1h-2zM5 10h3v1h-3zM3 11h1v1h-1zM5 11h3v1h-3zM3 12h1v1h-1zM5 12h3v1h-3zM3 13h1v1h-1zM5 13h3v1h-3zM5 14h3v1h-3z"], ["B", "M8 2h1v1h-1zM8 3h2v1h-2zM8 4h2v1h-2zM8 5h2v1h-2zM13 5h1v1h-1zM8 6h2v1h-2zM13 6h2v1h-2zM3 7h1v1h-1zM8 7h3v1h-3zM13 7h1v1h-1zM3 8h2v1h-2zM8 8h3v1h-3zM13 8h1v1h-1zM3 9h2v1h-2zM8 9h3v1h-3zM13 9h1v1h-1zM4 10h1v1h-1zM8 10h3v1h-3zM12 10h1v1h-1zM4 11h1v1h-1zM8 11h3v1h-3zM12 11h1v1h-1zM4 12h1v1h-1zM8 12h3v1h-3zM12 12h1v1h-1zM4 13h1v1h-1zM8 13h3v1h-3zM12 13h1v1h-1zM4 14h1v1h-1zM8 14h3v1h-3z"], ["D", "M12 7h1v1h-1zM11 8h2v1h-2zM11 9h2v1h-2zM11 10h1v1h-1zM11 11h1v1h-1zM11 12h1v1h-1zM11 13h1v1h-1zM11 14h1v1h-1z"], ["W", "M6 4h1v1h-1zM6 5h1v1h-1zM6 6h1v1h-1zM2 7h1v1h-1z"]],
  amber: [["O", "M5 1h3v1h-3zM4 2h1v1h-1zM8 2h3v1h-3zM3 3h1v1h-1zM11 3h1v1h-1zM3 4h1v1h-1zM12 4h1v1h-1zM2 5h1v1h-1zM13 5h1v1h-1zM1 6h1v1h-1zM14 6h1v1h-1zM1 7h1v1h-1zM14 7h1v1h-1zM1 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM13 10h1v1h-1zM2 11h1v1h-1zM12 11h1v1h-1zM3 12h1v1h-1zM12 12h1v1h-1zM4 13h3v1h-3zM9 13h3v1h-3zM7 14h2v1h-2z"], ["H", "M5 2h3v1h-3zM4 3h1v1h-1zM7 3h3v1h-3zM6 4h4v1h-4zM3 5h6v1h-6zM2 6h4v1h-4z"], ["B", "M10 3h1v1h-1zM10 4h2v1h-2zM9 5h4v1h-4zM6 6h3v1h-3zM12 6h2v1h-2zM2 7h7v1h-7zM2 8h6v1h-6zM3 9h5v1h-5zM3 10h5v1h-5zM3 11h4v1h-4z"], ["D", "M9 6h3v1h-3zM9 7h5v1h-5zM8 8h5v1h-5zM8 9h5v1h-5zM8 10h5v1h-5zM7 11h5v1h-5zM4 12h8v1h-8zM7 13h2v1h-2z"], ["W", "M5 3h2v1h-2zM4 4h2v1h-2z"]],
  emerald: [["O", "M4 0h7v1h-7zM3 1h1v1h-1zM11 1h1v1h-1zM2 2h1v1h-1zM12 2h1v1h-1zM2 3h1v1h-1zM13 3h1v1h-1zM2 4h1v1h-1zM13 4h1v1h-1zM2 5h1v1h-1zM13 5h1v1h-1zM2 6h1v1h-1zM13 6h1v1h-1zM2 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM13 10h1v1h-1zM2 11h1v1h-1zM13 11h1v1h-1zM2 12h1v1h-1zM13 12h1v1h-1zM2 13h1v1h-1zM12 13h1v1h-1zM3 14h1v1h-1zM11 14h1v1h-1zM4 15h7v1h-7z"], ["H", "M4 1h7v1h-7zM3 2h1v1h-1zM5 2h5v1h-5zM3 3h7v1h-7zM3 4h2v1h-2zM3 5h2v1h-2zM3 6h2v1h-2zM3 7h2v1h-2zM3 8h2v1h-2zM3 9h2v1h-2zM3 10h2v1h-2zM3 11h1v1h-1z"], ["B", "M5 4h5v1h-5zM5 5h1v1h-1zM8 5h3v1h-3zM5 6h1v1h-1zM7 6h4v1h-4zM5 7h6v1h-6zM5 8h6v1h-6zM5 9h6v1h-6zM5 10h6v1h-6zM5 11h5v1h-5z"], ["D", "M10 2h2v1h-2zM10 3h3v1h-3zM10 4h3v1h-3zM11 5h2v1h-2zM11 6h2v1h-2zM11 7h2v1h-2zM11 8h2v1h-2zM11 9h2v1h-2zM11 10h2v1h-2zM4 11h1v1h-1zM10 11h3v1h-3zM3 12h10v1h-10zM3 13h9v1h-9zM4 14h7v1h-7z"], ["W", "M4 2h1v1h-1zM6 5h2v1h-2zM6 6h1v1h-1z"]],
  cobalt: [["O", "M7 1h2v1h-2zM6 2h1v1h-1zM8 2h1v1h-1zM6 3h1v1h-1zM9 3h1v1h-1zM5 4h1v1h-1zM10 4h1v1h-1zM5 5h1v1h-1zM10 5h1v1h-1zM4 6h1v1h-1zM11 6h1v1h-1zM3 7h1v1h-1zM12 7h1v1h-1zM2 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM13 10h1v1h-1zM3 11h1v1h-1zM12 11h1v1h-1zM3 12h1v1h-1zM12 12h1v1h-1zM3 13h1v1h-1zM11 13h1v1h-1zM4 14h1v1h-1zM10 14h1v1h-1zM5 15h5v1h-5z"], ["H", "M7 2h1v1h-1zM6 4h2v1h-2zM6 5h2v1h-2zM5 6h1v1h-1zM7 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM3 8h2v1h-2zM3 9h2v1h-2z"], ["B", "M8 3h1v1h-1zM8 4h2v1h-2zM8 5h2v1h-2zM8 6h3v1h-3zM7 7h1v1h-1zM9 7h3v1h-3zM6 8h2v1h-2zM12 8h1v1h-1zM5 9h3v1h-3zM3 10h5v1h-5zM4 11h3v1h-3z"], ["D", "M8 7h1v1h-1zM8 8h4v1h-4zM8 9h5v1h-5zM8 10h5v1h-5zM7 11h5v1h-5zM4 12h8v1h-8zM4 13h7v1h-7zM5 14h5v1h-5z"], ["W", "M7 3h1v1h-1zM6 6h1v1h-1zM5 7h1v1h-1zM5 8h1v1h-1z"]],
  violet: [["O", "M9 0h1v1h-1zM8 1h1v1h-1zM10 1h3v1h-3zM7 2h1v1h-1zM13 2h1v1h-1zM7 3h1v1h-1zM13 3h1v1h-1zM6 4h1v1h-1zM12 4h1v1h-1zM5 5h1v1h-1zM12 5h1v1h-1zM5 6h1v1h-1zM12 6h1v1h-1zM5 7h1v1h-1zM12 7h1v1h-1zM4 8h1v1h-1zM11 8h1v1h-1zM4 9h1v1h-1zM11 9h1v1h-1zM13 9h1v1h-1zM4 10h1v1h-1zM12 10h2v1h-2zM3 11h1v1h-1zM10 11h1v1h-1zM14 11h1v1h-1zM3 12h1v1h-1zM9 12h1v1h-1zM11 12h1v1h-1zM14 12h1v1h-1zM4 13h1v1h-1zM8 13h1v1h-1zM12 13h2v1h-2zM5 14h1v1h-1zM7 14h1v1h-1zM12 14h1v1h-1zM6 15h1v1h-1z"], ["H", "M8 2h1v1h-1zM7 4h3v1h-3zM6 5h1v1h-1zM8 5h2v1h-2zM6 6h1v1h-1zM8 6h2v1h-2zM6 7h4v1h-4zM5 8h1v1h-1zM7 8h2v1h-2zM5 9h4v1h-4zM5 10h4v1h-4zM4 11h4v1h-4zM4 12h4v1h-4zM5 13h3v1h-3zM6 14h1v1h-1z"], ["B", "M9 1h1v1h-1zM9 2h4v1h-4zM9 3h4v1h-4zM10 4h2v1h-2zM10 5h1v1h-1zM11 11h2v1h-2zM12 12h2v1h-2z"], ["D", "M11 5h1v1h-1zM10 6h2v1h-2zM10 7h2v1h-2zM9 8h2v1h-2zM9 9h2v1h-2zM9 10h3v1h-3zM8 11h2v1h-2zM8 12h1v1h-1z"], ["W", "M8 3h1v1h-1zM7 5h1v1h-1zM7 6h1v1h-1zM6 8h1v1h-1zM13 11h1v1h-1z"]],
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
      <p aria-hidden="true">
        <span>Theme</span>
        <b key={on}>{THEMES.find((t) => t[0] === on)?.[1]}</b>
      </p>
      <div>
        {THEMES.map(([id, label, turn]) => (
          <button
            key={id}
            type="button"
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
            <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
              {GEMS[id].map(([k, d]) => (
                <path key={k} data-k={k} d={d} />
              ))}
            </svg>
          </button>
        ))}
      </div>
    </div>
  )
}
