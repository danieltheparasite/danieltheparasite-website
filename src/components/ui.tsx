import * as React from "react"
import gsap from "gsap"
import { BookOpen, Code2, Copy, Check, ArrowUpRight, X } from "lucide-react"
import { siProtonmail, siGmail, siGithub, siLeetcode, siCodewars, siX, siChessdotcom, siInstagram, siSpotify, siDiscord } from "simple-icons"
import type { Social } from "@/content"
import { blip } from "@/sound"

export const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Older browsers and non-secure pages.
    const ta = document.createElement("textarea")
    ta.value = text
    ta.style.cssText = "position:fixed;opacity:0"
    const host = document.querySelector("dialog[open]") ?? document.body
    host.appendChild(ta)
    ta.select()
    let ok = false
    try {
      ok = document.execCommand("copy")
    } catch {
      /* reported as failed */
    }
    ta.remove()
    return ok
  }
}

export function useCopy() {
  const [state, setState] = React.useState<{ text: string; ok: boolean } | null>(null)
  const t = React.useRef(0)
  React.useEffect(() => () => clearTimeout(t.current), [])
  const copy = async (text: string) => {
    const ok = await copyText(text)
    setState({ text, ok })
    clearTimeout(t.current)
    t.current = window.setTimeout(() => setState(null), 2600)
  }
  return { state, copy }
}

const BRAND: Record<string, { path: string }> = {
  proton: siProtonmail, gmail: siGmail, github: siGithub, leetcode: siLeetcode, codewars: siCodewars,
  x: siX, chess: siChessdotcom, instagram: siInstagram, spotify: siSpotify, discord: siDiscord,
}

export function Icon({ name }: { name: string }) {
  const b = BRAND[name]
  if (b)
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d={b.path} />
      </svg>
    )
  if (name === "linkedin")
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <rect x="1.5" y="1.5" width="21" height="21" rx="2.5" fill="currentColor" />
        <text x="12" y="17.5" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="14" fill="#100c0d">in</text>
      </svg>
    )
  const L = name === "manhwa" ? BookOpen : Code2
  return <L size={22} strokeWidth={1.6} aria-hidden="true" />
}

export function Socials({ list }: { list: Social[] }) {
  const { state, copy } = useCopy()
  return (
    <>
      <ul className="socials">
        {list.map((s) => (
          <li key={s.name}>
            {s.href ? (
              <a href={s.href} target="_blank" rel="noreferrer">
                <Icon name={s.icon} />
                <span>
                  <b>{s.name}</b>
                  <small>{s.handle}</small>
                </span>
                <ArrowUpRight className="end" size={18} aria-hidden="true" />
              </a>
            ) : (
              <div className="mail">
                <a href={`mailto:${s.email}`} aria-label={`Write to ${s.email}`}>
                  <Icon name={s.icon} />
                  <span>
                    <b>{s.name}</b>
                    <small>{s.handle}</small>
                  </span>
                </a>
                <button type="button" onClick={() => copy(s.email!)} aria-label={`Copy ${s.email}`}>
                  {state?.text === s.email && state?.ok ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
      <p className="said" role="status">
        {state ? (state.ok ? `Copied ${state.text}` : "Your browser blocked copying. Select the address instead.") : ""}
      </p>
    </>
  )
}

export function Panel({ title, variant, wide, onClose, children }: { title: string; variant: "pro" | "personal"; wide?: boolean; onClose: () => void; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDialogElement>(null)
  const id = React.useId()
  React.useEffect(() => {
    const d = ref.current!
    const opener = document.activeElement as HTMLElement | null
    if (!d.open) d.showModal()
    document.documentElement.classList.add("locked")
    const tween = still() ? null : gsap.fromTo(d, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" })
    return () => {
      tween?.kill()
      document.documentElement.classList.remove("locked")
      if (d.open) d.close()
      opener?.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      ref={ref}
      className={`panel panel-${variant}${wide ? " wide" : ""}`}
      aria-labelledby={id}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onMouseDown={(e) => e.target === ref.current && onClose()}
    >
      <div className="panel-box">
        <header>
          <h2 id={id}>{title}</h2>
          <button type="button" onClick={() => { blip("back"); onClose() }} aria-label="Close">
            <X size={20} />
          </button>
        </header>
        <div className="panel-body">{children}</div>
      </div>
    </dialog>
  )
}
