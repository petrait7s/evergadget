import { allTaxonomyTypes, taxonomy } from '../data/taxonomy'
import { products } from '../data/products'
import type { Product } from '../types'

const normalize = (value: string) => value.toLocaleLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}\s-]/gu, ' ').replace(/\s+/g, ' ').trim()
const editDistanceOne = (left: string, right: string) => {
  if (Math.abs(left.length - right.length) > 1) return false
  if (left === right) return true
  let i = 0, j = 0, edits = 0
  while (i < left.length && j < right.length) {
    if (left[i] === right[j]) { i++; j++; continue }
    edits++
    if (edits > 1) return false
    if (left.length > right.length) i++
    else if (right.length > left.length) j++
    else { i++; j++ }
  }
  if (i < left.length || j < right.length) edits++
  return edits <= 1
}
const termsMatch = (query: string, terms: string[]) => {
  const normalized = terms.map(normalize).filter(Boolean)
  const queryWords = normalize(query).split(' ').filter(Boolean)
  return queryWords.every(word => normalized.some(term =>
    term.includes(word) || word.includes(term) || (word.length >= 5 && term.length >= 5 && editDistanceOne(word, term))
  ))
}
const typeIndex = new Map(allTaxonomyTypes.map(type => [type.slug, type]))
const groupIndex = new Map(taxonomy.flatMap(category => category.groups.map(group => [group.slug, { ...group, categoryName: category.name }] as const)))

export function searchCatalogue(query: string): Product[] {
  const clean = normalize(query)
  if (!clean) return []
  const ranked = products.flatMap(product => {
    const type = typeIndex.get(product.type)
    const group = groupIndex.get(product.group)
    const category = taxonomy.find(item => item.slug === product.category)
    const name = normalize(product.name)
    const brand = normalize(product.brand === 'Select' ? '' : product.brand)
    const fields = [
      { value: name, score: 12 },
      { value: brand, score: 9 },
      { value: normalize(type?.name ?? ''), score: 8 },
      { value: normalize(group?.name ?? ''), score: 7 },
      ...(group?.synonyms ?? []).map(value => ({ value: normalize(value), score: 7 })),
      { value: normalize(category?.name ?? ''), score: 6 },
      ...(type?.synonyms ?? []).map(value => ({ value: normalize(value), score: 5 })),
      ...(category?.synonyms ?? []).map(value => ({ value: normalize(value), score: 4 })),
    ].filter(Boolean) as Array<{ value: string; score: number }>
    const words = clean.split(' ').filter(Boolean)
    if (!words.every(word => fields.some(field => field.value.includes(word) || word.includes(field.value) || (word.length >= 5 && field.value.length >= 5 && editDistanceOne(word, field.value))))) return []
    const score = words.reduce((sum, word) => {
      const best = fields.filter(field => field.value.includes(word) || word.includes(field.value) || (word.length >= 5 && field.value.length >= 5 && editDistanceOne(word, field.value))).reduce((max, field) => Math.max(max, field.score), 0)
      return sum + best
    }, 0)
    return [{ product, score }]
  })
  return ranked.sort((a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name)).map(item => item.product)
}

export function matchingCategories(query: string) {
  const clean = normalize(query)
  if (!clean) return []
  return taxonomy.filter(category => {
    const terms = [category.name, ...category.synonyms, ...category.groups.flatMap(group => [group.name, ...group.synonyms, ...group.types.flatMap(type => [type.name, ...type.synonyms])])]
    return termsMatch(clean, terms)
  })
}
