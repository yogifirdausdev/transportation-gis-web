export function conditionBadgeVariant(condition: string) {
  if (condition === 'Baik') return 'success'
  if (condition === 'Rusak Ringan') return 'warning'
  if (condition === 'Rusak Berat') return 'destructive'
  return 'outline'
}
