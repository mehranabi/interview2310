function pickWinners<T extends any>({
  set,
  count,
}: {
  set: T[]
  count: number
}): T[] {
  if (set.length === 0) return []
  const winners: T[] = []
  const max = Math.min(count, set.length)
  while (winners.length < max) {
    const idx = Math.floor(Math.random() * set.length)
    const pick = set[idx]
    if (!winners.includes(pick)) winners.push(pick)
  }
  return winners
}
