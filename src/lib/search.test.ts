import { readFileSync } from 'node:fs'
import Papa from 'papaparse'
import { expect, test } from 'vitest'
import { createSearch } from './search'
import type { Company } from './types'

const csv = readFileSync('public/companies.csv', 'utf8')
const data = Papa.parse<Company>(csv, { header: true, skipEmptyLines: true }).data
const search = createSearch(data)
const names = (q: string) => search(q).map((c) => c.name)

test('typo', () => expect(names('manthn logistcs')).toContain('Manthan Logistics Private Limited'))
test('word order', () => expect(names('logistics manthan')).toContain('Manthan Logistics Private Limited'))
test('half typed', () => expect(names('chandi text')).toContain('Chandika Textiles Private Limited'))
test('old name', () => expect(names('everline foods')[0]).toBe('Quillon Agro India Private Limited'))
test('number', () => expect(search('u63241up2023ptc100000')).toHaveLength(1))
test('partial number', () => expect(search('100137')[0].name).toBe('Bluepeak Infra India Limited'))
test('nonsense', () => expect(search('asdfgh qwerty')).toHaveLength(0))
test('India is kept', () => expect(names('chandika textiles india')).not.toContain('Chandika Textiles Private Limited'))
