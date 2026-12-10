import * as React from "react"
import { Plus } from "lucide-react"
import { Section, SectionHead } from "@/components/section"
import { RESUME_HREF } from "@/components/contact"

const QA: { q: string; a: React.ReactNode }[] = [
  { q: "Are you available?", a: "Yes. I'm open to internships and projects. Write to me with the details." },
  {
    q: "What do you build with?",
    a: "Mostly React, Next.js, TypeScript and Python, with Three.js when something should move in 3D. The whole list is in the stack section above.",
  },
  {
    q: "Do you use AI?",
    a: "Yes, openly. I build through AI-assisted programming with Claude. I direct the design, review what it writes and debug the result, and I answer for what ships.",
  },
  { q: "Have you been paid for design work?", a: "Yes. I've earned about ₹12,000 making websites with Claude." },
  { q: "Where are you?", a: "I'm a first-year Computer Science and Engineering student at VIT Chennai." },
  {
    q: "Can I see your résumé?",
    a: (
      <>
        Of course.{" "}
        <a href={RESUME_HREF} download="Daniel_Robinson_Resume.pdf" className="text-brand underline-offset-4 hover:underline">
          Download it here.
        </a>
      </>
    ),
  },
]

export function Questions() {
  return (
    <Section id="questions" mood="ash">
      <SectionHead title="Questions you might have.">Short answers, in case you're deciding whether to write to me.</SectionHead>
      <div className="max-w-3xl border-t border-border">
        {QA.map((item) => (
          <details key={item.q} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-engraved text-[clamp(1.35rem,3vw,1.8rem)] leading-tight transition-colors duration-300 marker:hidden hover:text-brand focus-visible:text-brand [&::-webkit-details-marker]:hidden">
              {item.q}
              <Plus aria-hidden className="size-6 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-45 group-open:text-brand" strokeWidth={1.25} />
            </summary>
            <p className="faq-a m-0 max-w-[58ch] pb-6 text-foreground/90">{item.a}</p>
          </details>
        ))}
      </div>
      <p className="m-0 mt-10 font-engraved text-[clamp(1.5rem,3.4vw,2.1rem)] italic">
        Something else?{" "}
        <a href="#write" className="text-brand underline decoration-brand/40 underline-offset-[6px] transition-[text-decoration-color] hover:decoration-brand">
          Write me.
        </a>
      </p>
    </Section>
  )
}
