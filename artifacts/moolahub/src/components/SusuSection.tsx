import { susuSection } from "../content/site"
import { Reveal } from "./ui/Reveal"
import { SectionLabel } from "./ui/SectionLabel"
import { SusuDiagram } from "./ui/SusuDiagram"

export function SusuSection() {
  return (
    <section id="susu" className="section-pad bg-paper-warm/45">
      <div className="container-x grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <SectionLabel>{susuSection.eyebrow}</SectionLabel>
            <h2 className="font-serif text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-ink">
              {susuSection.title}{" "}
              <span className="text-jade">{susuSection.titleAccent}</span>
            </h2>
            <p className="mt-5 max-w-[46ch] text-[1.0625rem] leading-relaxed text-ink-muted">
              {susuSection.intro}
            </p>
          </Reveal>
        </div>

        <div className="space-y-5">
          {susuSection.types.map((type, index) => (
            <Reveal key={type.name} delay={index * 90}>
              <article className="overflow-hidden rounded-[1.35rem] border border-line bg-paper">
                <div className="border-b border-line bg-green-light/40 px-6 py-5">
                  <SusuDiagram
                    variant={index === 0 ? "rotating" : "accumulating"}
                    className="mx-auto h-auto w-full max-w-[280px]"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-[1.35rem] font-semibold tracking-[-0.02em] text-ink">
                    {type.name}
                  </h3>
                  <p className="mt-3 text-[1rem] leading-relaxed text-ink-muted">
                    {type.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
