export function EmptyState({ hidden, onClear }: { hidden: number; onClear: () => void }) {
  return (
    <div className="py-12 text-center text-slate-600">
      <p className="font-semibold text-slate-900">No companies found</p>
      {hidden > 0 ? (
        <>
          <p className="mt-1 text-sm">{hidden} match(es) are hidden by your filters.</p>
          <button onClick={onClear} className="mt-3 rounded-lg bg-blue-700 px-4 py-2 text-sm text-white">Clear filters</button>
        </>
      ) : (
        <p className="mt-1 text-sm">Check the spelling, type fewer words, or use the company number.</p>
      )}
    </div>
  )
}
