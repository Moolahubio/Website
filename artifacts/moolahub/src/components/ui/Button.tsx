import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react"

type Variant = "primary" | "secondary" | "ghost"

const variants: Record<Variant, string> = {
  primary:
    "bg-jade text-paper hover:bg-[#0c865d] border border-transparent shadow-[0_1px_0_rgba(255,255,255,0.12)_inset,0_8px_24px_-8px_rgba(14,158,110,0.4)]",
  secondary:
    "bg-paper text-ink border border-line hover:border-line-strong hover:bg-paper-warm",
  ghost: "bg-transparent text-ink border border-transparent hover:bg-paper-warm",
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.9375rem] font-semibold transition-colors duration-200 no-underline"

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  className?: string
  href?: undefined
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant
  className?: string
  href: string
}

export function Button(props: ButtonProps | LinkProps) {
  const {
    variant = "primary",
    className = "",
    children,
    ...rest
  } = props
  const classes = `${base} ${variants[variant]} ${className}`

  if ("href" in rest && rest.href) {
    const { href, ...linkProps } = rest
    return (
      <a href={href} className={classes} {...linkProps}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...(rest as ButtonProps)}>
      {children}
    </button>
  )
}
