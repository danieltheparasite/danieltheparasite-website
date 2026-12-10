import * as React from "react"
import { ArrowDown, Check, Copy, Download, Plus } from "lucide-react"
import { faceSrc } from "@/lib/moods"
import { EMAIL, copyText } from "@/components/copy-email"
import { RESUME_HREF } from "@/components/contact"

/**
 * "Open to internships and projects", as a paper tag with the site's hatch shadow and one of my drawn faces.
 * The face reacts: it perks up when you reach for the tag, smiles when it opens and goes soft when you copy my email.
 * Opening it shows the three ways to reach me.
 */
export function OpenTo() {
  const [open, setOpen] = React.useState(false)
  const [hover, setHover] = React.useState(false)
  const [copy, setCopy] = React.useState<"idle" | "copied" | "failed">("idle")
  const root = React.useRef<HTMLDivElement>(null)
  const tag = React.useRef<HTMLButtonElement>(null)
  const timer = React.useRef<number>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  // Close on Escape, or on a press anywhere outside the tag and its panel.
  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        tag.current?.focus()
      }
    }
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onDown)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onDown)
    }
  }, [open])

  const tilt = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = tag.current
    if (!el || e.pointerType !== "mouse") return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(700px) rotateY(${(x * 7).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg) translateY(-2px)`
  }
  const untilt = () => {
    if (tag.current) tag.current.style.transform = ""
    setHover(false)
  }

  const doCopy = async () => {
    const ok = await copyText(EMAIL)
    setCopy(ok ? "copied" : "failed")
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopy("idle"), 2600)
  }

  const face = copy === "copied" ? "heart" : open ? "smile" : hover ? "excited" : "normal"
  const row =
    "group/row flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-5 py-3.5 text-left text-foreground no-underline transition-[padding,color] duration-300 hover:pl-7 hover:text-brand focus-visible:pl-7 focus-visible:text-brand"

  return (
    <div ref={root} className="w-full max-w-[26rem]">
      <div className="group relative inline-block max-w-full">
        <span aria-hidden className="hatch absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-sm text-brand/50 transition-transform duration-300 group-hover:translate-x-2.5 group-hover:translate-y-2.5" />
        <button
          ref={tag}
          type="button"
          aria-expanded={open}
          aria-controls="open-to-panel"
          onClick={() => setOpen((o) => !o)}
          onPointerEnter={() => setHover(true)}
          onPointerMove={tilt}
          onPointerLeave={untilt}
          onFocus={() => setHover(true)}
          onBlur={() => setHover(false)}
          className="relative flex max-w-full cursor-pointer items-center gap-4 rounded-sm border border-foreground/40 bg-background py-2 pr-5 pl-2 text-left text-foreground transition-transform duration-200 ease-out will-change-transform"
        >
          <img src={faceSrc(face)} alt="" width={40} height={53} draggable={false} className="h-[3.4rem] w-[2.55rem] shrink-0 rounded-[2px] border border-foreground/30 bg-muted object-cover" />
          <span className="min-w-0">
            <span className="block font-engraved text-[1.2rem] leading-tight italic sm:text-[1.3rem]">Open to internships and projects</span>
            <span className="mt-0.5 block text-[13px] text-muted-foreground">{open ? "Pick one, or press Escape" : "Tap to see how to reach me"}</span>
          </span>
          <Plus aria-hidden className={`size-5 shrink-0 text-muted-foreground transition-transform duration-300 ${open ? "rotate-45 text-brand" : ""}`} strokeWidth={1.25} />
        </button>
      </div>

      <div
        id="open-to-panel"
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ease-out motion-reduce:transition-none ${open ? "mt-5 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <ul className="m-0 list-none rounded-sm border border-foreground/30 bg-background p-0">
            <li className="border-b border-border">
              <button type="button" onClick={doCopy} aria-label={`Copy my email address, ${EMAIL}`} className={row}>
                <span>
                  <span className="block font-engraved text-[1.25rem] leading-tight">Copy my email</span>
                  <span aria-live="polite" className="block text-[14px] text-muted-foreground">
                    {copy === "copied" ? "Copied to your clipboard" : copy === "failed" ? "Your browser blocked copying" : EMAIL}
                  </span>
                </span>
                {copy === "copied" ? <Check aria-hidden className="size-5 shrink-0 text-brand" /> : <Copy aria-hidden className="size-5 shrink-0 text-muted-foreground group-hover/row:text-brand" />}
              </button>
            </li>
            <li className="border-b border-border">
              <a href={RESUME_HREF} download="Daniel_Robinson_Resume.pdf" className={row}>
                <span>
                  <span className="block font-engraved text-[1.25rem] leading-tight">Download my résumé</span>
                  <span className="block text-[14px] text-muted-foreground">One page, PDF</span>
                </span>
                <Download aria-hidden className="size-5 shrink-0 text-muted-foreground group-hover/row:text-brand" />
              </a>
            </li>
            <li>
              <a href="#process" onClick={() => setOpen(false)} className={row}>
                <span>
                  <span className="block font-engraved text-[1.25rem] leading-tight">See how a project goes</span>
                  <span className="block text-[14px] text-muted-foreground">Five steps, in plain words</span>
                </span>
                <ArrowDown aria-hidden className="size-5 shrink-0 text-muted-foreground group-hover/row:text-brand" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
