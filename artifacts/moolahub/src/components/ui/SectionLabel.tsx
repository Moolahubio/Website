type SectionLabelProps = {
  children: string
}

export function SectionLabel({ children }: SectionLabelProps) {
  return <p className="editorial-rule mb-5">{children}</p>
}
