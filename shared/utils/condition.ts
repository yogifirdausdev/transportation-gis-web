// Physical condition of installed road equipment. Only meaningful for EXISTING
// (Terpasang) locations; PLANNED locations always store DEFAULT_CONDITION.
export const CONDITIONS = ['Baik', 'Rusak Ringan', 'Rusak Berat', 'Belum Dinilai'] as const
export type Condition = (typeof CONDITIONS)[number]
export const DEFAULT_CONDITION: Condition = 'Belum Dinilai'

export function isCondition(value: unknown): value is Condition {
  return typeof value === 'string' && (CONDITIONS as readonly string[]).includes(value)
}

const aliases: Record<string, Condition> = {
  'baik': 'Baik',
  'bagus': 'Baik',
  'rusak ringan': 'Rusak Ringan',
  'rusak berat': 'Rusak Berat',
  'belum dinilai': 'Belum Dinilai',
  // Values from the v0.3 template, which mixed condition with compliance.
  'baik / sesuai': 'Baik',
  'baik/sesuai': 'Baik'
}

// v0.3 "not good / not compliant" doesn't say how damaged it is, so it needs a fresh assessment.
const legacyNeedsReview = new Set(['tidak baik / tidak sesuai', 'tidak baik/tidak sesuai', 'tidak baik'])

export function normalizeCondition(raw: string): { condition: Condition | null; legacy: boolean } {
  const key = raw.trim().toLowerCase().replace(/\s+/g, ' ')
  if (legacyNeedsReview.has(key)) return { condition: DEFAULT_CONDITION, legacy: true }
  return { condition: aliases[key] ?? null, legacy: false }
}

export function conditionForStatus(implementationStatus: string, condition: Condition): Condition {
  return implementationStatus === 'PLANNED' ? DEFAULT_CONDITION : condition
}
