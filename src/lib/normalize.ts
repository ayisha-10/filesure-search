// Words that almost every company has, so they don't help tell companies apart.
// "India" is deliberately NOT here: it separates real near-twins.
const LEGAL = new Set(['private', 'pvt', 'limited', 'ltd'])

export const words = (text: string) =>
  text.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w && !LEGAL.has(w))
