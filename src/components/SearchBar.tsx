export function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <input
      type="search"
      aria-label="Search companies"
      autoFocus
      maxLength={100}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Name, old name or company number"
      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-base shadow-sm focus:outline-2 focus:outline-blue-600"
    />
  )
}
