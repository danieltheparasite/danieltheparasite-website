import { Section, SectionHead } from "@/components/section"

const ITEMS = [
  {
    figure: "Grade 5",
    note: "Piano",
    title: "Trinity College London",
    body: "I hold Grade 5 in piano from Trinity College London.",
  },
  {
    figure: "9 to 10",
    note: "Grades",
    title: "School editorial team",
    body: "I was on my school's editorial team through Grades 9 and 10.",
  },
  {
    figure: "£99",
    note: "About ₹12,000",
    title: "Websites, made with Claude",
    body: "I love making good-looking websites with Claude, and I've earned about £99 doing it.",
  },
]

export function Beyond() {
  return (
    <Section id="beyond" mood="rose">
      <SectionHead title="Beyond the classroom.">Music, editing and websites.</SectionHead>
      <ul className="m-0 list-none border-t border-border p-0">
        {ITEMS.map((it) => (
          <li key={it.title} className="group relative grid gap-3 border-b border-border py-7 transition-colors duration-300 hover:bg-card sm:grid-cols-[15rem_1fr] sm:items-center sm:gap-10 sm:px-4">
            <span aria-hidden className="hatch pointer-events-none absolute inset-0 text-brand/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative">
              <p className="m-0 font-blackletter text-[clamp(2.8rem,7vw,4.2rem)] leading-none text-brand tabular-nums transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-[1.03]">{it.figure}</p>
              <p className="m-0 mt-2 text-[14px] text-muted-foreground">{it.note}</p>
            </div>
            <div className="relative">
              <h3 className="m-0 font-engraved text-[1.7rem] font-normal leading-tight">{it.title}</h3>
              <p className="m-0 mt-2 max-w-[52ch] text-foreground/90">{it.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
