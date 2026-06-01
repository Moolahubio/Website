import { techSection } from "../content/site"
import { PartnerMarquee } from "./ui/PartnerMarquee"
import { Reveal } from "./ui/Reveal"
import { SectionLabel } from "./ui/SectionLabel"

export function TechSection() {
  return (
    <section
      id="tech"
      aria-label="Technology infrastructure"
      className="border-y border-line bg-paper-warm/50 py-12 md:py-16"
    >
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>{techSection.eyebrow}</SectionLabel>
            <h2 className="font-serif text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
              {techSection.title}{" "}
              <span className="text-jade">{techSection.titleAccent}</span>
            </h2>
            <p className="mt-5 w-full text-[1.0625rem] leading-relaxed text-ink-muted">
              {techSection.description}
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <PartnerMarquee />
        </Reveal>
      </div>
    </section>
  )
}
