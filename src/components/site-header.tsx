import { Download } from "lucide-react"

const links = [
  { href: "#stack", label: "Stack", mobile: false },
  { href: "#showcase", label: "Showcase", mobile: false },
  { href: "#activity", label: "Activity", mobile: false },
  { href: "#moments", label: "Moments", mobile: false },
  { href: "#education", label: "Education", mobile: false },
  { href: "#contact", label: "Elsewhere", mobile: true },
]

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-transparent bg-gradient-to-b from-background/90 to-transparent pt-[env(safe-area-inset-top)] backdrop-blur-[2px]">
      <nav aria-label="Primary" className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-blackletter text-[1.35rem] leading-none text-foreground">
          Daniel Robinson
        </a>
        <ul className="m-0 flex list-none items-center gap-4 p-0 text-[14px] sm:gap-7">
          {links.map((l) => (
            <li key={l.href} className={l.mobile ? "" : "hidden md:block"}>
              <a href={l.href} className="text-muted-foreground transition-colors hover:text-brand focus-visible:text-brand">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/Daniel_Robinson_Resume.pdf"
              download="Daniel_Robinson_Resume.pdf"
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border px-3.5 text-foreground transition-colors hover:border-brand hover:text-brand focus-visible:border-brand focus-visible:text-brand"
            >
              <Download aria-hidden className="size-3.5" />
              Résumé
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
