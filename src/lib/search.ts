import MiniSearch from 'minisearch'
import type { Company } from './types'
import { words } from './normalize'

export function createSearch(companies: Company[]) {
  const index = new MiniSearch<Company>({
    idField: 'company_number',
    fields: ['name', 'old_name'],
    tokenize: words,
  })
  index.addAll(companies)
  const byNumber = new Map(companies.map((c) => [c.company_number, c]))

  return function search(query: string): Company[] {
    const text = query.trim()
    if (!text) return companies

    // A single word containing a digit is treated as a company number
    const compact = text.replace(/[\s-]/g, '').toUpperCase()
    if (/^[A-Z]{0,6}\d[A-Z0-9]*$/.test(compact)) {
      return companies.filter((c) => c.company_number.includes(compact))
    }

    return index
      .search(text, {
        combineWith: 'AND', // every typed word must match
        prefix: true, // half-typed words
        fuzzy: (w) => (w.length < 4 ? false : w.length < 6 ? 1 : 2), // typos
        boost: { name: 2 }, // current name ranks above old name
      })
      .map((r) => byNumber.get(r.id)!)
  }
}
