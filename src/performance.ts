// set = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// count = 3
// winners = [5, 6, 9]

function pickWinners<T extends any>({
  set,
  count,
}: {
  set: T[]
  count: number
}): T[] {
  if (set.length === 0) return []
  if (count === 0) return []
  if (count === set.length) return set
  const winners = new Set<T>()
  const max = Math.min(count, set.length)
  while (winners.size < max) {
    const idx = Math.floor(Math.random() * set.length)
    const pick = set[idx]
    if (!winners.has(pick)) winners.add(pick)
  }
  return Array.from(winners)
}

// (Set()).has()
// [].includes()
