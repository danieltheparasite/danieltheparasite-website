import { Section, SectionHead } from "@/components/section"

const STEPS = [
  { when: "2026 to 2030", school: "VIT Chennai", what: "B.Tech in Computer Science and Engineering (Core)", now: true },
  { when: "2024 to 2026", school: "PACE, Nerul", what: "Classes 11 and 12, on the integrated JEE programme" },
  { when: "2020 to 2024", school: "Dr Pillai Global Academy", what: "Grades 7 to 10" },
  { when: "Until 2020", school: "Podar International School, Nerul", what: "Up to Grade 6" },
]

export function Education() {
  return (
    <Section id="education" mood="ash">
      <SectionHead title="Where I've studied.">From primary school to a B.Tech in Computer Science and Engineering.</SectionHead>
      <ol className="m-0 ml-2 list-none border-l border-border p-0 sm:ml-3">
        {STEPS.map((s) => (
          <li key={s.school} className="group relative grid gap-1 pb-10 pl-8 last:pb-0 sm:grid-cols-[11rem_1fr] sm:gap-8 sm:pl-12">
            <span
              aria-hidden
              className={`absolute top-2.5 -left-[6.5px] size-3 rounded-full border transition-transform duration-300 group-hover:scale-125 ${s.now ? "ember-flicker border-brand bg-brand" : "border-foreground/50 bg-background"}`}
            />
            <p className="m-0 pt-1 text-[14px] text-brand">
              {s.when}
              {s.now && <span className="ml-2 text-muted-foreground">Now</span>}
            </p>
            <div>
              <h3 className="m-0 font-engraved text-[1.7rem] font-normal leading-tight">{s.school}</h3>
              <p className="m-0 mt-1 max-w-[54ch] text-muted-foreground">{s.what}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
