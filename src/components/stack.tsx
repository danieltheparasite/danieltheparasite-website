import * as React from "react"
import { Section, SectionHead } from "@/components/section"
import { useInView } from "@/hooks/use-in-view"

interface Tool {
  name: string
  what: string
}
interface Group {
  name: string
  blurb: string
  tools: Tool[]
}

const GROUPS: Group[] = [
  {
    name: "Design",
    blurb: "Making things look and feel right is where I'm strongest.",
    tools: [
      { name: "UI and UX design", what: "Layouts and flows that are clear the first time you use them." },
      { name: "Visual design", what: "Type, colour and composition with a point of view." },
      { name: "Interaction design", what: "Hover, motion and feedback that make a page feel alive." },
    ],
  },
  {
    name: "Languages",
    blurb: "What the code is written in.",
    tools: [
      { name: "Python", what: "Scripting, simulation and problem solving." },
      { name: "JavaScript", what: "The language of the browser, and of Node." },
      { name: "TypeScript", what: "JavaScript with types, so bigger codebases stay safe." },
      { name: "HTML5", what: "Semantic structure for every page." },
      { name: "CSS3", what: "Layout, theming and animation." },
    ],
  },
  {
    name: "Web",
    blurb: "How sites and apps get built and served.",
    tools: [
      { name: "React", what: "Interfaces built from reusable components." },
      { name: "Next.js", what: "Full-stack React with server rendering." },
      { name: "Vite", what: "Fast builds and instant reloads while I work." },
      { name: "Tailwind CSS", what: "Utility-first styling, at speed." },
      { name: "Node.js", what: "JavaScript on the server." },
      { name: "Vercel serverless functions", what: "Backend endpoints without running a server." },
    ],
  },
  {
    name: "Graphics and motion",
    blurb: "3D, animation and anything that moves.",
    tools: [
      { name: "Three.js and WebGL", what: "Interactive 3D, right in the browser." },
      { name: "Framer Motion", what: "Declarative animation for React." },
      { name: "GSAP", what: "Precise, timeline-based animation." },
      { name: "anime.js", what: "Lightweight animation for the DOM and SVG." },
    ],
  },
  {
    name: "AI",
    blurb: "Putting language models to work.",
    tools: [
      { name: "Gemini API", what: "Google's models, called from my own apps." },
      { name: "Gemma", what: "Open-weight language models." },
      { name: "Retrieval-augmented generation", what: "Answers grounded in a body of real documents." },
      { name: "Structured LLM output with Zod", what: "Model replies checked against a schema." },
    ],
  },
  {
    name: "Science, networking and security",
    blurb: "Simulation, peer-to-peer connections and encryption.",
    tools: [
      { name: "NumPy", what: "Fast numerical computing in Python." },
      { name: "Matplotlib", what: "Plots and figures from data." },
      { name: "Qiskit", what: "Quantum circuits and simulation." },
      { name: "WebRTC with PeerJS", what: "Direct browser-to-browser connections." },
      { name: "AES-GCM encryption", what: "Authenticated encryption for sensitive data." },
    ],
  },
  {
    name: "Shipping",
    blurb: "Version control, automation and deployment.",
    tools: [
      { name: "Git", what: "A history for every change." },
      { name: "GitHub", what: "Hosting, review and collaboration." },
      { name: "GitHub Actions", what: "Automated checks and workflows." },
      { name: "Vercel", what: "One step from code to a live URL." },
    ],
  },
]

const STEPS = [
  { n: "1", name: "Direct", text: "I set the design, the structure and the feel." },
  { n: "2", name: "Iterate", text: "I push each version until it looks and works right." },
  { n: "3", name: "Debug", text: "I trace what breaks and fix it before anyone sees it." },
  { n: "4", name: "Ship", text: "I put it live, so it can be opened and judged." },
]

function Method() {
  return (
    <div className="relative mb-14 sm:mb-16">
      <div aria-hidden className="hatch absolute inset-0 translate-x-3 translate-y-3 rounded-sm text-brand/40" />
      <div className="relative grid gap-8 rounded-sm border border-foreground/30 bg-background p-6 sm:p-8 lg:grid-cols-[minmax(0,21rem)_1fr] lg:gap-12">
        <div>
          <p className="m-0 text-[14px] text-brand">How I work</p>
          <h3 className="m-0 mt-3 font-engraved text-[clamp(1.8rem,3.6vw,2.3rem)] font-normal leading-tight">AI-accelerated development</h3>
          <p className="m-0 mt-4 text-foreground/90">I apply the whole stack through AI-assisted programming with Claude, and I stay the one in charge of every decision.</p>
        </div>
        <ol className="m-0 grid list-none gap-x-6 gap-y-5 p-0 sm:grid-cols-2">
          {STEPS.map((s) => (
            <li key={s.name} className="flex gap-4 border-t border-border pt-4">
              <span aria-hidden className="w-6 shrink-0 font-blackletter text-[1.7rem] leading-none text-brand">
                {s.n}
              </span>
              <span>
                <span className="block text-[1.05rem] font-medium">{s.name}</span>
                <span className="block text-[15px] text-muted-foreground">{s.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

export function Stack() {
  const [active, setActive] = React.useState(0)
  const [ref, seen] = useInView<HTMLDivElement>(0.1)
  const tabs = React.useRef<(HTMLButtonElement | null)[]>([])
  const group = GROUPS[active]

  const onKey = (e: React.KeyboardEvent) => {
    const last = GROUPS.length - 1
    let n = active
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = active === last ? 0 : active + 1
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = active === 0 ? last : active - 1
    else if (e.key === "Home") n = 0
    else if (e.key === "End") n = last
    else return
    e.preventDefault()
    setActive(n)
    tabs.current[n]?.focus()
  }

  return (
    <Section id="stack" mood="gold">
      <SectionHead title="The stack I build with.">
        Every tool here is one I can work in, because I work in all of them through AI-assisted programming. I direct, review and debug, and ideas reach live products far faster than writing every line by hand.
      </SectionHead>

      <Method />

      <div ref={ref} className="grid gap-8 md:grid-cols-[17rem_1fr] md:gap-12">
        <div
          role="tablist"
          aria-label="Skill categories"
          onKeyDown={onKey}
          className="-mx-5 flex gap-2 self-start overflow-x-auto px-5 pb-2 md:mx-0 md:flex-col md:gap-0 md:overflow-visible md:border-l md:border-border md:px-0 md:pb-0"
        >
          {GROUPS.map((g, i) => {
            const on = i === active
            return (
              <button
                key={g.name}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`stack-tab-${i}`}
                aria-selected={on}
                aria-controls="stack-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-left text-[15px] transition-colors duration-300 md:-ml-px md:whitespace-normal md:rounded-none md:border-0 md:border-l-2 md:bg-transparent md:px-5 md:py-3 md:font-engraved md:text-[1.3rem] md:leading-snug ${
                  on
                    ? "border-brand bg-brand font-medium text-background md:border-brand md:text-foreground"
                    : "border-border bg-transparent text-muted-foreground hover:border-foreground/40 hover:text-foreground md:border-transparent md:hover:border-foreground/40"
                }`}
              >
                {g.name}
              </button>
            )
          })}
        </div>

        <div id="stack-panel" role="tabpanel" aria-labelledby={`stack-tab-${active}`} tabIndex={0} className="min-w-0">
          <h3 className="m-0 font-engraved text-[clamp(1.9rem,4vw,2.7rem)] font-normal leading-tight">{group.name}</h3>
          <p className="m-0 mt-2 mb-6 text-muted-foreground">{group.blurb}</p>
          <ul key={active} className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 xl:grid-cols-3">
            {group.tools.map((t, i) => (
              <li
                key={t.name}
                style={{ "--i": i } as React.CSSProperties}
                className={`${seen ? "rise" : "opacity-0"} group relative overflow-hidden rounded-sm border border-border p-5 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-brand hover:bg-card`}
              >
                <span aria-hidden className="hatch pointer-events-none absolute inset-0 text-brand/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <h4 className="relative m-0 font-engraved text-[1.45rem] font-normal leading-tight transition-colors duration-300 group-hover:text-brand">{t.name}</h4>
                <p className="relative m-0 mt-2 text-[15px] text-muted-foreground">{t.what}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
