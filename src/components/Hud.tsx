import * as React from "react"
import { PixelIcon, type PixelName } from "@/components/PixelIcon"
import { blip } from "@/sound"

export interface Item {
  key: string
  label: string
  hint: string
  icon: PixelName
  about: string
  run?: () => void
  href?: string
}

function ChennaiClock() {
  const [now, set] = React.useState(() => new Date())
  React.useEffect(() => {
    const id = window.setInterval(() => set(new Date()), 10_000)
    return () => clearInterval(id)
  }, [])
  return <time>Chennai {now.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" })}</time>
}

/** The right-hand game menu shared by both rooms. */
/** RPG-style text box: types out what the highlighted entry does. */
function Dialogue({ text }: { text: string }) {
  const [n, setN] = React.useState(0)
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(text.length)
    setN(0)
    const id = window.setInterval(() => setN((v) => (v >= text.length ? (clearInterval(id), v) : v + 2)), 24)
    return () => clearInterval(id)
  }, [text])
  return (
    <p className="dialogue" aria-hidden="true">
      {text.slice(0, n)}
      <i />
    </p>
  )
}

export function Hud({ label, title, hello, name, role, portrait, items, tab, footer }: {
  label: string
  title: string
  hello: string
  name: string
  role: string
  portrait: string
  items: Item[]
  tab: { label: string; body: React.ReactNode }
  footer?: React.ReactNode
}) {
  const [at, setAt] = React.useState(0)
  const [says, setSays] = React.useState(hello)
  const root = React.useRef<HTMLElement>(null)

  React.useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || document.querySelector("dialog[open]")) return
      const el = root.current?.querySelector<HTMLElement>(`[data-key="${e.key.toLowerCase()}"]`)
      if (el) {
        setAt(0)
        el.click()
      }
    }
    window.addEventListener("keydown", on)
    return () => window.removeEventListener("keydown", on)
  }, [])

  const arrows = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0
    if (!step) return
    const all = [...root.current!.querySelectorAll<HTMLElement>("[data-key]")]
    const i = all.indexOf(document.activeElement as HTMLElement)
    if (i < 0) return
    e.preventDefault()
    all[(i + step + all.length) % all.length].focus()
  }

  const hover = (it: Item) => {
    setSays(it.about)
    blip("move")
  }

  return (
    <nav className="dock" aria-label={label} ref={root} data-in>
      <p className="ribbon" aria-hidden="true">{title}</p>
      <div className="card">
        <img src={portrait} alt="" width={210} height={250} />
        <div>
          <b>{name}</b>
          <span>{role}</span>
          <ChennaiClock />
        </div>
      </div>

      <div className="tabs" role="group" aria-label="Menu pages">
        {["Menu", tab.label].map((t, i) => (
          <button key={t} type="button" aria-pressed={at === i} onClick={() => { setAt(i); blip("select") }}>{t}</button>
        ))}
      </div>

      <div className="screen">
        {/* The menu stays mounted so its keyboard shortcuts keep working. */}
        <ul className="menu" hidden={at !== 0} onKeyDown={arrows}>
          {items.map((it, n) => {
            const inner = (
              <>
                <i aria-hidden="true"><PixelIcon name={it.icon} /></i>
                <span>{it.label}</span>
                <small>{it.hint}</small>
                <kbd aria-hidden="true">{it.key}</kbd>
              </>
            )
            const props = {
              "data-key": it.key,
              onPointerEnter: () => hover(it),
              onFocus: () => hover(it),
            }
            return (
              <li key={it.key} style={{ "--n": n } as React.CSSProperties}>
                {it.href ? (
                  <a {...props} href={it.href} download="Daniel_Robinson_Resume.pdf" onClick={() => blip("select")}>{inner}</a>
                ) : (
                  <button {...props} type="button" onClick={() => { blip("select"); it.run?.() }}>{inner}</button>
                )}
              </li>
            )
          })}
        </ul>
        {at === 1 && <div className="page">{tab.body}</div>}
      </div>
      {at === 0 && <Dialogue text={says} />}
      {footer}
      <p className="controls" aria-hidden="true">
        <span><kbd>↑</kbd><kbd>↓</kbd> move</span>
        <span><kbd>Enter</kbd> select</span>
        <span><kbd>Esc</kbd> back</span>
      </p>
    </nav>
  )
}
