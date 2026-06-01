import { useState, type FormEvent } from "react"
import { newsletter } from "../content/site"
import { Button } from "./ui/Button"
import { Reveal } from "./ui/Reveal"
import { SectionLabel } from "./ui/SectionLabel"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error")
      return
    }

    setStatus("success")
    setEmail("")
  }

  return (
    <section id="newsletter" className="section-pad border-t border-line bg-paper-warm/45">
      <div className="container-x">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
            <div>
              <SectionLabel>{newsletter.eyebrow}</SectionLabel>
              <h2 className="font-serif text-[clamp(1.75rem,4vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
                {newsletter.title}
              </h2>
              <p className="mt-4 max-w-[42ch] text-[1.0625rem] leading-relaxed text-ink-muted">
                {newsletter.description}
              </p>
            </div>

            <div>
              {status === "success" ? (
                <p
                  className="rounded-2xl border border-line bg-paper px-6 py-5 text-[1rem] leading-relaxed text-ink"
                  role="status"
                >
                  {newsletter.success}
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      placeholder={newsletter.placeholder}
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value)
                        if (status === "error") setStatus("idle")
                      }}
                      aria-invalid={status === "error"}
                      aria-describedby={
                        status === "error" ? "newsletter-error" : "newsletter-privacy"
                      }
                      className="min-w-0 flex-1 rounded-full border border-line bg-paper px-5 py-2.5 text-[0.9375rem] text-ink placeholder:text-ink-faint transition-colors focus:border-jade focus:outline-none"
                    />
                    <Button type="submit" variant="primary" className="shrink-0">
                      {newsletter.button}
                    </Button>
                  </div>

                  {status === "error" ? (
                    <p id="newsletter-error" className="text-[0.875rem] text-terracotta" role="alert">
                      {newsletter.error}
                    </p>
                  ) : null}

                  <p id="newsletter-privacy" className="text-[0.8125rem] text-ink-faint">
                    {newsletter.privacy}
                  </p>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
