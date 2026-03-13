export function fmt(n: number): string {
  return n >= 1_000_000
    ? `${(n / 1_000_000).toFixed(2)}M`
    : n >= 1_000
      ? `${(n / 1_000).toFixed(1)}K`
      : n.toString()
}

export function formatCurrency(n: number, currency = "USD"): string {
  return `${currency} ${n.toLocaleString()}`
}
