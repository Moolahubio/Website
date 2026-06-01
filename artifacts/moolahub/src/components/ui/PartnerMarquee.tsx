import { techSection } from "../../content/site"

const partners = techSection.partners

function PartnerLogo({ name, logo }: (typeof partners)[number]) {
  return (
    <img
      src={logo}
      alt={name}
      className="partner-logo h-8 w-auto max-w-[9.5rem] object-contain opacity-80 transition-opacity duration-200 hover:opacity-100 md:h-9"
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  )
}

export function PartnerMarquee() {
  const track = [...partners, ...partners]

  return (
    <div
      className="partner-marquee relative mt-10 overflow-hidden"
      aria-label="Technology partners"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-paper-warm/50 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-paper-warm/50 to-transparent" />

      <ul className="partner-marquee-static hidden flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-14">
        {partners.map((partner) => (
          <li key={partner.name} className="flex items-center justify-center">
            <PartnerLogo {...partner} />
          </li>
        ))}
      </ul>

      <div className="partner-marquee-track flex w-max items-center">
        {track.map((partner, index) => (
          <div
            key={`${partner.name}-${index}`}
            className="flex shrink-0 items-center justify-center px-10 md:px-14"
          >
            <PartnerLogo {...partner} />
          </div>
        ))}
      </div>
    </div>
  )
}
