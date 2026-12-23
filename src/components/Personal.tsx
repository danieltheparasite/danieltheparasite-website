import * as React from "react"
import { PixelIcon, type PixelName } from "@/components/PixelIcon"
import { Hud, type Item } from "@/components/Hud"
import { Panel, Socials } from "@/components/ui"
import { Piano } from "@/components/Piano"
import { blip } from "@/sound"
import { EXTRACURRICULARS, PERSONAL_SOCIALS, SHELVES, TRACKER } from "@/content"

type Open = "interests" | "extra" | "tracker" | "socials" | null

const ENTRIES: { id: Exclude<Open, null>; key: string; label: string; hint: string; icon: PixelName; about: string }[] = [
  { id: "interests", key: "i", label: "Interests", hint: "Comics, music", icon: "book", about: "What I read and what I listen to." },
  { id: "tracker", key: "r", label: "Reading Log", hint: "Don't judge", icon: "skull", about: "My reading list. You were warned." },
  { id: "extra", key: "x", label: "Side Quests", hint: "Extracurriculars", icon: "star", about: "Clubs, hackathons, CTFs and piano." },
  { id: "socials", key: "s", label: "Socials", hint: "6 links", icon: "party", about: "Chess, Spotify, Discord and the rest." },
]

const BAG: { name: string; icon: PixelName; open: Exclude<Open, null> }[] = [
  { name: "Manhwa", icon: "book", open: "interests" },
  { name: "Piano", icon: "note", open: "interests" },
  { name: "Chess", icon: "pawn", open: "socials" },
  { name: "Certificate", icon: "star", open: "extra" },
]

function Interests() {
  const [on, setOn] = React.useState(0)
  const s = SHELVES[on]
  return (
    <>
      <div className="shelf" role="tablist" aria-label="What I read">
        {SHELVES.map((b, i) => (
          <button key={b.id} type="button" role="tab" aria-selected={i === on} onClick={() => setOn(i)} style={{ background: b.colour, height: `${[12.5, 11.2, 11.9, 13.2][i]}rem` }}>
            <span aria-hidden="true">{b.native}</span>
            <b>{b.title}</b>
          </button>
        ))}
      </div>
      <p className="shelf-text" role="tabpanel">{s.text}</p>
      <h3>Music</h3>
      <p>I listen to a lot of it, and I played piano up to Trinity College London Grade 5. Go on, try a key.</p>
      <Piano />
    </>
  )
}

export function Personal() {
  const [open, setOpen] = React.useState<Open>(null)
  const close = () => setOpen(null)
  const items: Item[] = ENTRIES.map((e) => ({ ...e, run: () => setOpen(e.id) }))
  const bag = (
    <>
      <h3>Inventory</h3>
      <ul className="slots">
        {BAG.map((b) => (
          <li key={b.name}>
            <button type="button" onClick={() => { blip("select"); setOpen(b.open) }}>
              <PixelIcon name={b.icon} size={30} />
              <span>{b.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  )
  return (
    <>
      <div className="hud hud-personal">
        <div className="who" data-in>
          <h1>Daniel</h1>
        </div>
        <Hud label="Personal menu" title="Side B menu" hello="Off the record. Choose wisely." name="Daniel" role="Off the record" portrait="/portrait-personal.jpg" items={items} tab={{ label: "Bag", body: bag }} />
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
