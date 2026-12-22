import { allTaxonomyTypes, taxonomy } from '../data/taxonomy'
import { products } from '../data/products'
import type { Product } from '../types'

const normalize = (value: string) => value
  .toLocaleLowerCase()
  .normalize('NFKC')
  .replace(/[^\p{L}\p{M}\p{N}\s]/gu, ' ')
  .replace(/\s+/g, ' ')
  .trim()

const tokenize = (value: string) => normalize(value).split(' ').filter(Boolean)

type SearchField = { value: string; tokens: string[]; weight: number }
const field = (value: string | undefined, weight: number): SearchField | null => {
  const clean = normalize(value ?? '')
  if (!clean) return null
  const tokens = tokenize(clean)

  // Keep a compact alias for numeric model names split by punctuation in the
  // catalogue (WH-1000XM5) while a shopper types the same code without it.
  const compactModel = clean.replace(/\s+/g, '')
  if (/\d/.test(compactModel) && compactModel.length >= 6) tokens.push(compactModel)

  return { value: clean, tokens, weight }
}

/** Restricted Damerau-Levenshtein: adjacent transpositions count as one typo. */
function editDistanceWithin(left: string, right: string, limit: number): number | null {
  if (Math.abs(left.length - right.length) > limit) return null
  if (left === right) return 0
  if (!left.length) return right.length <= limit ? right.length : null
  if (!right.length) return left.length <= limit ? left.length : null

  let previousPrevious: number[] | undefined
  let previous = Array.from({ length: right.length + 1 }, (_, index) => index)

  for (let i = 1; i <= left.length; i++) {
    const current = new Array<number>(right.length + 1)
    current[0] = i
    for (let j = 1; j <= right.length; j++) {
      const substitution = previous[j - 1] + (left[i - 1] === right[j - 1] ? 0 : 1)
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        substitution,
      )
      if (
        i > 1 && j > 1 && previousPrevious
        && left[i - 1] === right[j - 2]
        && left[i - 2] === right[j - 1]
      ) {
        current[j] = Math.min(current[j], previousPrevious[j - 2] + 1)
      }
    }
    previousPrevious = previous
    previous = current
  }

  return previous[right.length] <= limit ? previous[right.length] : null
}

/** Exact, prefix and typo matches are deliberately scored differently. */
function tokenMatchQuality(queryToken: string, candidateToken: string): number {
  if (queryToken === candidateToken) return 100
  if (candidateToken.startsWith(queryToken)) return queryToken.length === 1 ? 24 : 68

  // A middle-of-word fragment is useful for model codes and brand names, but
  // only after three characters so one- and two-letter queries stay precise.
  if (queryToken.length >= 3 && candidateToken.includes(queryToken)) return 54
  if (queryToken.length < 3 || candidateToken.length < 3) return 0

  // Bangla letters can contain combining marks; code-point edit distance can
  // over-match unrelated words. Keep Bangla exact/prefix/substring matching
  // and apply edit-distance fuzziness to Latin-script product terms.
  if (/[\u0980-\u09FF]/u.test(queryToken)) return 0

  // Permit one typo on short words (e.g. "sny" -> "sony") and two on long
  // model names. Adjacent transpositions count as a single edit.
  const shortest = Math.min(queryToken.length, candidateToken.length)
  const limit = shortest >= 9 ? 2 : 1
  const distance = editDistanceWithin(queryToken, candidateToken, limit)
  if (distance === null) return 0
  return 48 - distance * 12 - Math.abs(queryToken.length - candidateToken.length) * 2
}

function scoreFields(query: string, fields: SearchField[]): number | null {
  const clean = normalize(query)
  const words = tokenize(clean)
  if (!words.length) return null

  let score = 0
  for (const word of words) {
    let best = 0
    for (const item of fields) {
      for (const candidate of item.tokens) {
        const quality = tokenMatchQuality(word, candidate)
        if (quality > 0) best = Math.max(best, item.weight + quality)
      }
    }
    if (!best) return null
    score += best
  }

  const phraseField = fields.find(item => item.value.includes(clean))
  if (phraseField) score += phraseField.weight * 2 + 24
  return score
}

const typeIndex = new Map(allTaxonomyTypes.map(type => [type.slug, type]))
const groupIndex = new Map(taxonomy.flatMap(category =>
  category.groups.map(group => [group.slug, { ...group, categoryName: category.name }] as const),
))

const categoryDocuments = taxonomy.map(category => {
  const fields = [
    field(category.name, 24),
    ...category.synonyms.map(value => field(value, 21)),
    ...category.groups.flatMap(group => [
      field(group.name, 15),
      ...group.synonyms.map(value => field(value, 14)),
      ...group.types.flatMap(type => [
        field(type.name, 10),
        ...type.synonyms.map(value => field(value, 9)),
      ]),
    ]),
  ].filter(Boolean) as SearchField[]
  return { category, fields }
})

const productDocuments = products.map(product => {
  const type = typeIndex.get(product.type)
  const group = groupIndex.get(product.group)
  const category = taxonomy.find(item => item.slug === product.category)
  const fields = [
    field(product.name, 30),
    field(product.brand === 'Select' ? '' : product.brand, 25),
    field(type?.name, 20),
    ...(type?.synonyms ?? []).map(value => field(value, 19)),
    field(group?.name, 16),
    ...(group?.synonyms ?? []).map(value => field(value, 15)),
    field(category?.name, 13),
    ...(category?.synonyms ?? []).map(value => field(value, 12)),
  ].filter(Boolean) as SearchField[]
  return { product, fields }
})

export function searchCatalogue(query: string): Product[] {
  const ranked = productDocuments.flatMap(({ product, fields }) => {
    const score = scoreFields(query, fields)
    return score === null ? [] : [{ product, score }]
  })

  return ranked
    .sort((a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name))
    .map(item => item.product)
}

export function matchingCategories(query: string) {
  return categoryDocuments
    .flatMap(({ category, fields }) => {
      const score = scoreFields(query, fields)
      return score === null ? [] : [{ category, score }]
    })
    .sort((a, b) => b.score - a.score || a.category.name.localeCompare(b.category.name))
    .map(item => item.category)
}
