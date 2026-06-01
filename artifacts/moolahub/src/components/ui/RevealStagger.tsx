import { type CSSProperties, type ReactNode } from "react"
import { useInView } from "../../hooks/useInView"

type RevealStaggerProps = {
  children: ReactNode
  className?: string
  baseDelay?: number
}

export function RevealStagger({
  children,
  className = "",
  baseDelay = 0,
}: RevealStaggerProps) {
  const { ref, isVisible } = useInView()

  return (
    <div
      ref={ref}
      className={`reveal-stagger ${isVisible ? "is-visible" : ""} ${className}`.trim()}
      style={{ "--reveal-stagger-base": `${baseDelay}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}
