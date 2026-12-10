import { Section, SectionHead } from "@/components/section"

const STEPS = [
  { n: "1", title: "We talk", text: "Tell me what you need and who it's for. I ask a lot of questions before I draw anything." },
  { n: "2", title: "I design it", text: "I sketch the look and feel first, so you can react to something real before any code exists." },
  { n: "3", title: "I build it", text: "I build with AI-assisted programming. I direct every decision, and the work moves fast." },
  { n: "4", title: "It goes live", text: "I put it on a real address, so anyone can open it and judge it." },
  { n: "5", title: "After launch", text: "If something breaks or needs changing, tell me and I'll sort it out." },
]

export function Process() {
  return (
    <Section id="process" mood="gold">
      <SectionHead title="How a project with me goes.">Five steps, in plain words. The same ones I follow for a website, a tool or an internship task.</SectionHead>
      <ol className="m-0 grid list-none border-t border-border p-0 sm:grid-cols-2 lg:grid-cols-5">
        {STEPS.map((s) => (
          <li key={s.n} className="group relative overflow-hidden border-b border-border px-0 py-7 transition-colors duration-300 hover:bg-card sm:px-5 lg:border-r lg:last:border-r-0">
            <span aria-hidden className="hatch pointer-events-none absolute inset-0 text-brand/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <p aria-hidden className="relative m-0 font-blackletter text-[clamp(4rem,9vw,6rem)] leading-[0.9] text-brand transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105">
              {s.n}
            </p>
            <h3 className="relative m-0 mt-4 font-engraved text-[1.55rem] font-normal leading-tight">{s.title}</h3>
            <p className="relative m-0 mt-2 text-[15px] text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
