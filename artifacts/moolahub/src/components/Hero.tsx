import { brand, hero } from "../content/site"
import { Button } from "./ui/Button"
import { Reveal } from "./ui/Reveal"
import { RevealStagger } from "./ui/RevealStagger"
import { SavingsJarAnimation } from "./ui/SavingsJarAnimation"

const heroDescriptionSentences =
  hero.description.match(/[^.!?]+[.!?]+/g) ?? [hero.description]

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-[7.5rem] pb-16 md:pt-[9rem] md:pb-24"
    >
      <div
        className="pointer-events-none absolute -right-24 top-16 h-[28rem] w-[28rem] rounded-full bg-green-light opacity-70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-green-light/60 opacity-80 blur-3xl"
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute inset-y-8 right-0 hidden w-[min(100%,680px)] lg:block">
        <SavingsJarAnimation />
      </div>

      <div className="container-x relative z-10 w-full">
        <div className="h-fit w-fit lg:max-w-[48%]">
          <Reveal delay={80} className="w-fit">
            <h1 className="w-fit font-serif text-[clamp(2.25rem,6vw,4.25rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-ink">
              {hero.headline}
            </h1>
          </Reveal>

          <RevealStagger baseDelay={160} className="mt-6 w-fit space-y-4">
            {heroDescriptionSentences.map((sentence) => (
              <p
                key={sentence.trim()}
                className="reveal-stagger-item text-[1.125rem] leading-relaxed text-ink-muted"
              >
                {sentence.trim()}
              </p>
            ))}
          </RevealStagger>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="#cta" variant="primary">
                {hero.primaryCta}
                <span aria-hidden="true">→</span>
              </Button>
              <Button href="#how" variant="secondary">
                {hero.secondaryCta}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal
        delay={120}
        className="container-x relative z-10 mx-auto mt-10 max-w-md lg:hidden"
      >
        <div className="relative min-h-[22rem] overflow-hidden rounded-[2rem] border border-line bg-paper-warm/70 shadow-[0_24px_60px_-32px_rgba(12,21,18,0.12)]">
          <SavingsJarAnimation className="min-h-[22rem]" />
        </div>
      </Reveal>

      <p className="sr-only">{brand.tagline}</p>
    </section>
  )
}
