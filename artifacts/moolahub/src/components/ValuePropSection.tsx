import { valueProp } from "../content/site"
import { Reveal } from "./ui/Reveal"

export function ValuePropSection() {
  return (
    <section
      aria-label="Core value proposition"
      className="border-y border-line bg-green-light/40 py-12 md:py-16"
    >
      <div className="container-x text-center">
        <Reveal>
          <h2 className="font-serif text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
            {valueProp.headline}
          </h2>
          <p className="mx-auto mt-5 w-full text-[1.0625rem] leading-[1.75] text-ink-muted md:text-[1.125rem]">
            {valueProp.description}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
