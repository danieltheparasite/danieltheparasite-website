import * as React from "react"
import { PixelIcon } from "@/components/PixelIcon"
import { Hud, type Item } from "@/components/Hud"
import { BombFull, BombMini } from "@/components/Bomb"
import { Panel, Socials, useCopy } from "@/components/ui"
import { useLeetCodeStats } from "@/hooks/use-leetcode-stats"
import { EDUCATION, EMAIL, LEETCODE_USER, PRO_SOCIALS, PROJECTS, RESUME, SKILLS } from "@/content"

const Skyline = React.lazy(() => import("@/components/Skyline"))

type Open = "socials" | "education" | "projects" | "github" | "leetcode" | null

export function Professional() {
  const [open, setOpen] = React.useState<Open>(null)
  const lc = useLeetCodeStats(LEETCODE_USER)
  const { state, copy } = useCopy()
  const close = () => setOpen(null)

  const items: Item[] = [
    { key: "r", label: "Resume", hint: "Download PDF", icon: "save", about: "Save a copy of my resume as a PDF.", href: RESUME },
    { key: "c", label: "Copy Email", hint: state ? (state.ok ? "Copied!" : "Blocked") : "Proton", icon: "mail", about: "Copy my email address to your clipboard.", run: () => copy(EMAIL) },
    { key: "s", label: "Socials", hint: `${PRO_SOCIALS.length} links`, icon: "party", about: "Find me on LinkedIn, GitHub and more.", run: () => setOpen("socials") },
    { key: "e", label: "Education", hint: "and school", icon: "cap", about: "Where I have studied, school to VIT.", run: () => setOpen("education") },
    { key: "p", label: "Projects", hint: "and skills", icon: "hammer", about: "Things I have built, and what with.", run: () => setOpen("projects") },
    { key: "g", label: "Skyline", hint: "GitHub, live", icon: "towers", about: "My GitHub year, stacked into a city.", run: () => setOpen("github") },
    { key: "l", label: "LeetCode", hint: "Live counter", icon: "bomb", about: "Problems solved. It ticks.", run: () => setOpen("leetcode") },
  ]

  const top = Math.max(1, ...lc.stats.topics.map((t) => t.n))
  const skills = (
    <>
      <h3><PixelIcon name="star" size={14} /> LeetCode skill points</h3>
      <ul className="meters">
        {lc.stats.topics.map((t) => (
          <li key={t.name}>
            <span>{t.name}</span>
            <b>{t.n}</b>
            <i aria-hidden="true"><i style={{ width: `${(t.n / top) * 100}%` }} /></i>
          </li>
        ))}
      </ul>
      <p>{lc.live ? "Problems solved per topic, from LeetCode." : "Problems per topic, résumé figures, Oct 2026."}</p>
    </>
  )

  return (
    <>
      <div className="hud hud-pro">
        <div className="who" data-in>
          <h1>Daniel</h1>
          <p>Computer Science at VIT Chennai, 2026–2030. I build web tools, simulations and small AI assistants.</p>
        </div>

        <Hud label="Professional menu" title="Main menu" hello="Welcome. Pick something to begin." name="Daniel" role="CS student, VIT Chennai" portrait="/portrait-pro.jpg" items={items} tab={{ label: "Stats", body: skills }} footer={<BombMini lc={lc} onOpen={() => setOpen("leetcode")} />} />
        <p className="sr" role="status">{state ? (state.ok ? `Copied ${state.text}` : `Copy blocked. The address is ${state.text}`) : ""}</p>
        <div className="toast" data-show={Boolean(state)} aria-hidden="true">
          {state ? (state.ok ? `${state.text} copied to your clipboard` : `Copy blocked. Write to ${state.text}`) : ""}
        </div>
      </div>

      {open === "socials" && (
        <Panel title="Professional socials" variant="pro" onClose={close}>
          <Socials list={PRO_SOCIALS} />
        </Panel>
      )}
      {open === "education" && (
        <Panel title="Education and school" variant="pro" onClose={close}>
          <ol className="timeline">
            {EDUCATION.map((e) => (
              <li key={e.school} data-now={e.now}>
                <time>{e.when}</time>
                <h3>{e.school}</h3>
                <p>{e.what}</p>
              </li>
            ))}
          </ol>
        </Panel>
      )}
      {open === "projects" && (
        <Panel title="Projects and skills" variant="pro" wide onClose={close}>
          <ul className="projects">
            {PROJECTS.map((p) => (
              <li key={p.name}>
                <h3><a href={p.link} target="_blank" rel="noreferrer">{p.name}</a></h3>
                <p>{p.what}</p>
                <small>{p.stack} · {p.label}</small>
              </li>
            ))}
          </ul>
          <dl className="skills">
            {SKILLS.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </Panel>
      )}
      {open === "github" && (
        <Panel title="GitHub skyline" variant="pro" wide onClose={close}>
          <React.Suspense fallback={<div className="empty">Loading the skyline…</div>}>
            <Skyline />
          </React.Suspense>
        </Panel>
      )}
      {open === "leetcode" && (
        <Panel title="LeetCode counter" variant="pro" wide onClose={close}>
          <BombFull lc={lc} />
        </Panel>
      )}
    </>
  )
}
