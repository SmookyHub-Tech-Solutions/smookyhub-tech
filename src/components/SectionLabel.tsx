interface SectionLabelProps {
  index: string
  label: string
}

export default function SectionLabel({ index, label }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="annotation text-[11px] text-amber border border-line px-2 py-1">
        {index}
      </span>
      <span className="annotation text-[11px] text-faint">{label}</span>
      <span className="flex-1 h-px bg-line" />
    </div>
  )
}
