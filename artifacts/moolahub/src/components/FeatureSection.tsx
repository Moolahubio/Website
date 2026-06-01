import { features, whySection } from "../content/site"
import { Reveal } from "./ui/Reveal"
import { SectionLabel } from "./ui/SectionLabel"

export function FeatureSection() {
  return (
    <section id="features" className="section-pad">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionLabel>{whySection.eyebrow}</SectionLabel>
              <h2 className="font-serif text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-ink">
                {whySection.title}{" "}
                <span className="text-jade">{whySection.titleAccent}</span>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-6 max-w-[36ch] text-[1.0625rem] leading-relaxed text-ink-muted">
                {whySection.intro}
              </p>
            </Reveal>
          </div>

          <div className="space-y-5">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 60}>
                <article className="grid gap-4 rounded-[1.25rem] border border-line bg-paper p-6 transition-colors hover:border-line-strong sm:grid-cols-[5rem_1fr] sm:items-start">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-light text-[0.6875rem] font-bold tracking-[0.12em] text-jade uppercase sm:h-auto sm:w-auto sm:rounded-none sm:bg-transparent sm:pt-1">
                    {feature.tag}
                  </div>
                  <div>
                    <h3 className="font-serif text-[1.35rem] font-semibold tracking-[-0.02em] text-ink">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-[1rem] leading-relaxed text-ink-muted">
                      {feature.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
