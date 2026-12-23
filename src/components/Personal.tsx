import * as React from "react"
import { Themes } from "@/components/Themes"
import { PixelIcon, type PixelName } from "@/components/PixelIcon"
import { Hud, type Item } from "@/components/Hud"
import { Panel, Socials } from "@/components/ui"
import { Piano } from "@/components/Piano"
import { useTaps } from "@/use-taps"
import { EXTRACURRICULARS, PERSONAL_SOCIALS, CHARACTER, READING, TRACKER, VAULT } from "@/content"

type Open = "interests" | "extra" | "tracker" | "socials" | null

const ENTRIES: { id: Exclude<Open, null>; key: string; label: string; hint: string; icon: PixelName; about: string }[] = [
  { id: "interests", key: "i", label: "Interests", hint: "Comics, music", icon: "book", about: "What I read and what I listen to." },
  { id: "tracker", key: "r", label: "Reading Log", hint: "Don't judge", icon: "skull", about: "My reading list. You were warned." },
  { id: "extra", key: "x", label: "Side Quests", hint: "Extracurriculars", icon: "star", about: "Clubs, hackathons, CTFs and a piano you can play." },
  { id: "socials", key: "s", label: "Socials", hint: "6 links", icon: "party", about: "Chess, Spotify, Discord and the rest." },
]

function Interests() {
  return (
    <>
      <h3>Reading</h3>
      <p>{READING}</p>
      <h3>Music</h3>
      <p>I listen to a lot of it.</p>
    </>
  )
}

/* Six ratings drawn as a hexagon, the way games show a build. */
function CharacterSheet() {
  const at = (i: number, r: number) => {
    const a = (Math.PI / 3) * i - Math.PI / 2
    return [160 + Math.cos(a) * r, 105 + Math.sin(a) * r] as const
  }
  const ring = (r: number) => CHARACTER.stats.map((_, i) => at(i, r).join(",")).join(" ")
  const R = 76
  return (
    <div className="sheet">
      <p className="sheet-class">
        <small>Class</small>
        {CHARACTER.className}
      </p>
      <svg className="radar" viewBox="0 0 320 210" role="img" aria-label={CHARACTER.stats.map(([n, v]) => `${n} ${v} out of 10`).join(", ")}>
        {[0.25, 0.5, 0.75, 1].map((k) => (
          <polygon key={k} className="web" points={ring(R * k)} />
        ))}
        {CHARACTER.stats.map(([name], i) => (
          <line key={name} className="web" x1={160} y1={105} x2={at(i, R)[0]} y2={at(i, R)[1]} />
        ))}
        <polygon className="shape" points={CHARACTER.stats.map(([, v], i) => at(i, (R * v) / 10).join(",")).join(" ")} />
        {CHARACTER.stats.map(([name, v], i) => {
          const [x, y] = at(i, R + 17)
          return (
            <text key={name} x={x} y={y + 5} textAnchor={Math.abs(x - 160) < 2 ? "middle" : x > 160 ? "start" : "end"}>
              {name} <tspan>{v}</tspan>
            </text>
          )
        })}
      </svg>
      <div className="moves">
        <p>
          <small>Special move</small>
          {CHARACTER.special}
        </p>
        <p data-weak>
          <small>Weakness</small>
          {CHARACTER.weakness}
        </p>
      </div>
    </div>
  )
}

export function Personal() {
  const [open, setOpen] = React.useState<Open>(null)
  const close = () => setOpen(null)
  // Easter egg: four quick taps on the name.
  const secret = useTaps(4, () => window.open(VAULT, "_blank", "noopener,noreferrer"))
  const items: Item[] = ENTRIES.map((e) => ({ ...e, run: () => setOpen(e.id) }))
  return (
    <>
      <div className="hud hud-personal">
        <div className="who" data-in>
          <h1 onClick={secret}>Daniel</h1>
          <Themes />
        </div>
        <Hud label="Personal menu" title="Side B menu" hello="Off the record. Choose wisely." name="Daniel" role="Off the record" portrait="/portrait-personal.jpg" items={items} tabs={[{ label: "Stats", body: <CharacterSheet /> }]} />
      </div>

      {open === "interests" && <Panel title="Interests" variant="personal" onClose={close}><Interests /></Panel>}
      {open === "socials" && <Panel title="Personal socials" variant="personal" onClose={close}><Socials list={PERSONAL_SOCIALS} /></Panel>}
      {open === "extra" && (
        <Panel title="Extracurriculars" variant="personal" wide onClose={close}>
          <div className="extra">
            <ul>
              {EXTRACURRICULARS.map((x) => (
                <li key={x.title}>
                  <h3>{x.title}</h3>
                  <small>{x.when}</small>
                  <p>{x.what}</p>
                  {x.title === "Piano" && <Piano />}
                </li>
              ))}
            </ul>
            <figure>
              <a href="/certificate.webp" target="_blank" rel="noreferrer">
                <img src="/certificate.webp" alt="Certificate of attendance, Hacktoberfest Hack Day Chennai, 5 October 2026" width={553} height={396} />
              </a>
              <figcaption>Hacktoberfest 2026</figcaption>
            </figure>
          </div>
        </Panel>
      )}
      {open === "tracker" && (
        <Panel title="Hold on" variant="personal" onClose={close}>
          <div className="warning">
            <PixelIcon name="skull" size={96} />
            <p>Before proceeding: please don’t judge my reading list. You’ve been warned.</p>
            <div className="row">
              <a className="btn solid" href={TRACKER} target="_blank" rel="noreferrer" onClick={() => setTimeout(close, 50)}>Continue to my list</a>
              <button type="button" className="btn" onClick={close}>Go back</button>
            </div>
            <small>Opens comick.dev in a new tab.</small>
          </div>
        </Panel>
      )}
    </>
  )
}
