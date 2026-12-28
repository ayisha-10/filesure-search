import { useEffect, useMemo, useState } from 'react'
import Papa from 'papaparse'
import type { Company } from './lib/types'
import { createSearch } from './lib/search'
import { SearchBar } from './components/SearchBar'
import { Filter } from './components/Filters'
import { CompanyCard } from './components/CompanyCard'
import { EmptyState } from './components/EmptyState'

const unique = (values: string[]) => [...new Set(values)].sort()

export default function App() {
  const [companies, setCompanies] = useState<Company[]>([])
  const [load, setLoad] = useState<'loading' | 'ready' | 'error'>('loading')
  const [query, setQuery] = useState('')
  const [state, setState] = useState('')
  const [status, setStatus] = useState('')
  const [limit, setLimit] = useState(20)

  useEffect(() => {
    Papa.parse<Company>('/companies.csv', {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: ({ data }) => {
        setCompanies(data)
        setLoad(data[0]?.company_number ? 'ready' : 'error')
      },
      error: () => setLoad('error'),
    })
  }, [])

  const search = useMemo(() => createSearch(companies), [companies])
  const found = search(query)
  const results = found.filter((c) => (!state || c.state === state) && (!status || c.status === status))
  const clear = () => { setState(''); setStatus('') }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold">Company search</h1>
      <p className="mt-1 mb-5 text-sm text-slate-600">Spelling doesn’t have to be exact.</p>
      <SearchBar value={query} onChange={(v) => { setQuery(v); setLimit(20) }} />
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Filter label="All states" value={state} onChange={setState} options={unique(companies.map((c) => c.state))} />
        <Filter label="All statuses" value={status} onChange={setStatus} options={unique(companies.map((c) => c.status))} />
      </div>
      {load === 'loading' && <p className="py-12 text-center">Loading companies…</p>}
      {load === 'error' && <p className="py-12 text-center">Couldn’t load the company list. Please refresh.</p>}
      {load === 'ready' && (results.length === 0 ? (
        <EmptyState hidden={found.length} onClear={clear} />
      ) : (
        <>
          <p aria-live="polite" className="my-4 text-sm text-slate-600">{results.length} companies</p>
          <ul className="space-y-3">
            {results.slice(0, limit).map((c) => <CompanyCard key={c.company_number} company={c} />)}
          </ul>
          {results.length > limit && (
            <button onClick={() => setLimit(limit + 20)} className="mt-4 w-full rounded-lg border border-slate-300 bg-white py-2.5 text-sm">Show more</button>
          )}
        </>
      ))}
    </main>
  )
}
