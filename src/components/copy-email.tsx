import * as React from "react"
import { Check, Copy } from "lucide-react"

export const EMAIL = "v.danielrobinson@proton.me"

/** Copies the address. Falls back to an old-style copy, and then to asking the visitor to select it. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const ta = document.createElement("textarea")
      ta.value = text
      ta.setAttribute("readonly", "")
      ta.style.cssText = "position:fixed;top:0;left:0;opacity:0"
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand("copy")
      ta.remove()
      return ok
    } catch {
      return false
    }
  }
}

/**
 * Click to copy my email address.
 * `large` is the big engraved line in the contact section; `chip` is the small pill in the hero.
 */
export function CopyEmail({ variant = "large" }: { variant?: "large" | "chip" }) {
  const [state, setState] = React.useState<"idle" | "copied" | "failed">("idle")
  const timer = React.useRef<number>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    const ok = await copyText(EMAIL)
    setState(ok ? "copied" : "failed")
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState("idle"), 2400)
  }

  if (variant === "chip") {
    return (
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy my email address, ${EMAIL}`}
        className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-1.5 text-[14px] text-foreground backdrop-blur transition-colors hover:border-brand hover:text-brand focus-visible:border-brand focus-visible:text-brand"
      >
        {state === "copied" ? <Check aria-hidden className="size-4 text-brand" /> : <Copy aria-hidden className="size-4 text-muted-foreground transition-colors group-hover:text-brand" />}
        <span aria-live="polite">{state === "copied" ? "Copied to your clipboard" : state === "failed" ? "Select the address by hand" : EMAIL}</span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy my email address, ${EMAIL}`}
      className="group block w-full cursor-pointer border-0 bg-transparent p-0 text-left text-foreground"
    >
      <span className="block break-all font-engraved text-[clamp(1.55rem,4.6vw,2.9rem)] italic leading-tight transition-colors duration-300 group-hover:text-brand group-focus-visible:text-brand">{EMAIL}</span>
      <span aria-live="polite" className="mt-3 inline-flex items-center gap-2 text-[14px] text-muted-foreground transition-colors group-hover:text-foreground">
        {state === "copied" ? (
          <>
            <Check aria-hidden className="size-4 text-brand" /> Copied to your clipboard
          </>
        ) : state === "failed" ? (
          <>Your browser blocked copying. Select the address above.</>
        ) : (
          <>
            <Copy aria-hidden className="size-4" /> Click to copy
          </>
        )}
      </span>
    </button>
  )
}
