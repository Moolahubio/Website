import { trustSection } from "../content/site"
import { Reveal } from "./ui/Reveal"
import { SectionLabel } from "./ui/SectionLabel"

export function TrustSection() {
  return (
    <section id="trust" className="section-pad">
      <div className="container-x">
        <Reveal>
          <div className="overflow-hidden rounded-[1.75rem] border border-line bg-ink text-paper">
            <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
              <div>
                <SectionLabel>{trustSection.eyebrow}</SectionLabel>
                <blockquote className="font-serif text-[clamp(1.5rem,3vw,2.125rem)] leading-[1.18] font-medium tracking-[-0.02em] text-paper">
                  “{trustSection.quote}”
                </blockquote>
              </div>

              <ul className="grid gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10 sm:grid-cols-2">
                {trustSection.items.map((item, index) => (
                  <li
                    key={item.title}
                    className="bg-ink p-6"
                    style={{ animationDelay: `${index * 80}ms` }}
                  >
                    <h3 className="font-serif text-[1.2rem] font-semibold text-paper">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[0.9875rem] leading-relaxed text-paper/72">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
