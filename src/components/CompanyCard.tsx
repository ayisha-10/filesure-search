import type { Company } from '../lib/types'

const colours: Record<string, string> = {
  Active: 'bg-green-100 text-green-800',
  'Strike Off': 'bg-red-100 text-red-800',
  'Under Liquidation': 'bg-amber-100 text-amber-800',
}

export function CompanyCard({ company: c }: { company: Company }) {
  const date = new Date(c.incorporated).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  return (
    <li className="rounded-xl border border-slate-200 bg-white p-4 break-words">
      <div className="flex items-start justify-between gap-3">
        <h2 className="min-w-0 font-semibold">{c.name}</h2>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${colours[c.status] ?? 'bg-slate-100 text-slate-700'}`}>{c.status}</span>
      </div>
      {c.old_name && <p className="mt-1 text-sm text-slate-600">Formerly: {c.old_name}</p>}
      <p className="mt-2 font-mono text-xs text-slate-500">{c.company_number}</p>
      <p className="mt-1 text-sm text-slate-600">
        {c.state} · Incorporated {date} · Paid-up capital ₹{Number(c.paid_up_capital_inr).toLocaleString('en-IN')}
      </p>
    </li>
  )
}
