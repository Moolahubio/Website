import { howSection } from "../content/site"
import { Reveal } from "./ui/Reveal"
import { SectionLabel } from "./ui/SectionLabel"

export function HowItWorks() {
  return (
    <section id="how" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionLabel>{howSection.eyebrow}</SectionLabel>
          <h2 className="max-w-[18ch] font-serif text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-ink">
            {howSection.title}{" "}
            <span className="text-jade">{howSection.titleAccent}</span>
          </h2>
        </Reveal>

        <ol className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {howSection.steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 70}>
              <li className="relative h-full list-none rounded-[1.25rem] border border-line bg-paper p-6">
                <span className="font-serif text-[2.5rem] leading-none font-semibold text-jade/25">
                  {step.number}
                </span>
                <h3 className="mt-4 font-serif text-[1.25rem] font-semibold tracking-[-0.02em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-[0.9875rem] leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
