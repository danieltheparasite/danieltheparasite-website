import * as React from "react"
import { face, faceName, FACES } from "@/content"
import { blip } from "@/sound"

/*  My drawings are hidden: each click on me in either room turns up one more. */

const KEY = "portfolio-faces"
const read = () => {
  try {
    return Math.max(0, Number(localStorage.getItem(KEY)) || 0)
  } catch {
    return 0
  }
}

export function FaceEggs({ style }: { style: React.CSSProperties }) {
  const [found, setFound] = React.useState(read)
  const [shown, setShown] = React.useState<number | null>(null)

  React.useEffect(() => {
    if (shown === null) return
    const on = (e: KeyboardEvent) => e.key === "Escape" && setShown(null)
    window.addEventListener("keydown", on)
    return () => window.removeEventListener("keydown", on)
  }, [shown])

  const poke = () => {
    // New faces first; after all twenty, go round again.
    setShown(found < FACES.length ? found : ((shown ?? -1) + 1) % FACES.length)
    const next = Math.min(FACES.length, found + 1)
    setFound(next)
    blip("select")
    try {
      localStorage.setItem(KEY, String(next))
    } catch {
      /* optional */
    }
  }

  return (
    <>
      <button type="button" className="egg egg-face" style={style} onClick={poke} aria-label="Daniel, at his desk" />
      {shown !== null && (
        <figure className="found" key={shown}>
          <img src={face(FACES[shown])} alt={`Drawing of me: ${faceName(FACES[shown])}`} width={420} height={560} />
          <figcaption role="status">
            <b>{faceName(FACES[shown])}</b>
            <span>{found} of {FACES.length} found</span>
          </figcaption>
          <button type="button" onClick={() => setShown(null)} aria-label="Put the drawing away">×</button>
        </figure>
      )}
    </>
  )
}
