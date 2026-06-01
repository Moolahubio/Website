import { brand } from "../../content/brand"
import { useTheme } from "../../theme/ThemeProvider"

type LogoProps = {
  variant?: "horizontal" | "mark"
  showTagline?: boolean
  size?: "sm" | "md" | "lg" | "xl"
  className?: string
  href?: string
  onClick?: () => void
}

const horizontalHeights = {
  sm: "h-7",
  md: "h-9",
  lg: "h-12",
  xl: "h-11 sm:h-12 md:h-14",
}

const markSizes = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-14 w-14",
  xl: "h-14 w-14 md:h-16 md:w-16",
}

export function Logo({
  variant = "horizontal",
  showTagline = false,
  size = "md",
  className = "",
  href,
  onClick,
}: LogoProps) {
  const { resolved } = useTheme()

  const logoSrc =
    variant === "mark"
      ? brand.logos.mark
      : resolved === "dark"
        ? brand.logos.horizontalDark
        : brand.logos.horizontal

  const logoImage =
    variant === "mark" ? (
      <img
        src={logoSrc}
        alt=""
        className={`shrink-0 rounded-[22%] object-contain ${markSizes[size]}`}
      />
    ) : (
      <img
        src={logoSrc}
        alt="MoolaHub"
        className={`w-auto shrink-0 object-contain ${horizontalHeights[size]}`}
      />
    )

  const content = (
    <div className={`inline-flex flex-col ${className}`}>
      {logoImage}
      {showTagline ? (
        <p className="mt-2 text-[0.8125rem] leading-snug font-medium tracking-[0.01em] text-ink-muted sm:text-[0.875rem]">
          {brand.tagline}
        </p>
      ) : null}
    </div>
  )

  if (href) {
    return (
      <a href={href} className="no-underline" onClick={onClick}>
        {content}
      </a>
    )
  }

  return content
}
