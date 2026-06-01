import { differentiation } from "../content/site"
import { Reveal } from "./ui/Reveal"
import { SectionLabel } from "./ui/SectionLabel"

export function DifferentiationSection() {
  return (
    <section className="section-pad">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionLabel>{differentiation.eyebrow}</SectionLabel>
              <h2 className="font-serif text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-ink">
                {differentiation.title}{" "}
                <span className="text-jade">{differentiation.titleAccent}</span>
              </h2>
              <p className="mt-6 max-w-[40ch] text-[1.0625rem] leading-relaxed text-ink-muted">
                {differentiation.intro}
              </p>
            </Reveal>
          </div>

          <ul className="space-y-4">
            {differentiation.pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 60}>
                <li className="rounded-[1.25rem] border border-line bg-paper p-6">
                  <h3 className="font-serif text-[1.2rem] font-semibold tracking-[-0.02em] text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[1rem] leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
