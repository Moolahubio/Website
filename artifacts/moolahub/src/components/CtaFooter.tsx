import { cta, footer } from "../content/site"
import { Button } from "./ui/Button"
import { Logo } from "./ui/Logo"
import { Reveal } from "./ui/Reveal"

export function CtaFooter() {
  return (
    <>
      <section id="cta" className="section-pad border-t border-line">
        <div className="container-x text-center">
          <Reveal>
            <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-ink">
              {cta.title}
            </h2>
            <p className="mx-auto mt-5 w-full text-[1.0625rem] leading-relaxed text-ink-muted">
              {cta.description}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button href="#top" variant="primary">
                {cta.primary}
                <span aria-hidden="true">→</span>
              </Button>
              <Button href="#features" variant="secondary">
                {cta.secondary}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-line bg-paper-warm/50 pb-10 pt-14">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <Logo href="#top" size="md" showTagline />
              <div className="mt-5 space-y-3">
                <p className="max-w-[42ch] text-[0.875rem] leading-relaxed text-ink-muted">
                  <span className="font-semibold text-ink">Mission.</span>{" "}
                  {footer.mission}
                </p>
                <p className="max-w-[42ch] text-[0.875rem] leading-relaxed text-ink-muted">
                  <span className="font-semibold text-ink">Vision.</span>{" "}
                  {footer.vision}
                </p>
              </div>
            </Reveal>

            <div className="grid gap-8 sm:grid-cols-3">
              {footer.columns.map((column, index) => (
                <Reveal key={column.heading} delay={index * 50}>
                  <div>
                    <h3 className="text-[0.8125rem] font-semibold tracking-[0.08em] text-ink uppercase">
                      {column.heading}
                    </h3>
                    <ul className="mt-4 space-y-2">
                      {column.items.map((item) => {
                        const href =
                          item in footer.itemHrefs
                            ? footer.itemHrefs[item as keyof typeof footer.itemHrefs]
                            : "#"

                        return (
                        <li key={item}>
                          <a
                            href={href}
                            className="text-[0.9375rem] text-ink-muted no-underline transition-colors hover:text-ink"
                          >
                            {item}
                          </a>
                        </li>
                        )
                      })}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={120}>
            <p className="mt-12 border-t border-line pt-6 text-[0.8125rem] text-ink-faint">
              {footer.legal}
            </p>
          </Reveal>
        </div>
      </footer>
    </>
  )
}
