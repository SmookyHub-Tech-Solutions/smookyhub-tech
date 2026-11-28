interface SectionLabelProps {
  index?: string
  label: string
}
export default function SectionLabel({ label }: SectionLabelProps) {
  return <div className="section-label"><span className="accent-dot"/><span>{label}</span></div>
}
