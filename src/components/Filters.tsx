interface Props {
  label: string
  value: string
  options: string[]
  onChange: (v: string) => void
}

export function Filter({ label, value, options, onChange }: Props) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}
      className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm">
      <option value="">{label}</option>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  )
}
