import { Section, SectionHead } from "@/components/section"
import { useInView } from "@/hooks/use-in-view"

const GROUPS: { name: string; items: string[] }[] = [
  { name: "Design", items: ["UI and UX design", "Visual design", "Interaction design"] },
  { name: "Languages", items: ["Python", "JavaScript", "TypeScript", "HTML5", "CSS3"] },
  { name: "Web", items: ["React", "Next.js", "Vite", "Tailwind CSS", "Node.js", "Vercel serverless functions"] },
  { name: "Graphics and motion", items: ["Three.js and WebGL", "Framer Motion", "GSAP", "anime.js"] },
  { name: "AI", items: ["Gemini API", "Gemma", "Retrieval-augmented generation", "Structured LLM output with Zod"] },
  { name: "Science, networking and security", items: ["NumPy", "Matplotlib", "Qiskit", "WebRTC with PeerJS", "AES-GCM encryption"] },
  { name: "Shipping", items: ["Git", "GitHub", "GitHub Actions", "Vercel"] },
]

const STEPS = [
  { n: "1", name: "Direct", text: "I set the design, the structure and the feel." },
  { n: "2", name: "Iterate", text: "I push each version until it looks and works right." },
  { n: "3", name: "Debug", text: "I trace what breaks and fix it before anyone sees it." },
  { n: "4", name: "Ship", text: "I put it live, so it can be opened and judged." },
]

function Method() {
  return (
    <aside className="relative self-start md:sticky md:top-24">
      <div aria-hidden className="hatch absolute inset-0 translate-x-3 translate-y-3 rounded-sm text-brand/40" />
      <div className="relative rounded-sm border border-foreground/30 bg-background p-6 sm:p-7">
        <p className="m-0 text-[14px] text-brand">How I work</p>
        <h3 className="m-0 mt-3 font-engraved text-[1.9rem] font-normal leading-tight">AI-accelerated development</h3>
        <p className="m-0 mt-4 text-foreground/90">I apply the whole stack through AI-assisted programming with Claude, and I stay the one in charge of every decision.</p>
        <ol className="m-0 mt-6 list-none border-t border-border p-0">
          {STEPS.map((s) => (
            <li key={s.name} className="flex gap-4 border-b border-border py-3">
              <span aria-hidden className="w-8 shrink-0 font-blackletter text-[1.5rem] leading-none text-brand">
                {s.n}
              </span>
              <span>
                <span className="block font-medium">{s.name}</span>
                <span className="block text-[14px] text-muted-foreground">{s.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  )
}

export function Stack() {
  const [ref, seen] = useInView<HTMLDListElement>(0.04)
  let n = 0
  return (
    <Section id="stack" mood="gold">
      <SectionHead title="The stack I build with.">
        Every tool here is one I can work in, because I work in all of them through AI-assisted programming. I direct, review and debug, and ideas reach live products far faster than writing every line by hand.
      </SectionHead>

      <div className="grid gap-12 md:grid-cols-[19rem_1fr] md:gap-16 lg:grid-cols-[21rem_1fr]">
        <Method />
        <dl ref={ref} className="m-0 border-t border-border">
          {GROUPS.map((g) => (
            <div key={g.name} className="grid gap-3 border-b border-border py-5 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
              <dt className="text-[14px] text-muted-foreground">{g.name}</dt>
              <dd className="m-0 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span
                    key={it}
                    style={{ transitionDelay: `${n++ * 35}ms` }}
                    className={`transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${seen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
                  >
                    <span className="block rounded-sm border border-border px-3 py-1.5 text-[14px] transition-[transform,color,border-color] duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand">
                      {it}
                    </span>
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
