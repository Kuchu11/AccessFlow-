const formatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
})

export function formatCurrency(value) {
  if (typeof value !== 'bigint' && !Number.isSafeInteger(value)) {
    return formatter.format(0)
  }

  const cents = BigInt(value)
  const absolute = cents < 0n ? -cents : cents
  const whole = absolute / 100n
  const fraction = String(absolute % 100n).padStart(2, '0')
  const signedWhole = cents < 0n
    ? whole === 0n ? -0 : -whole
    : whole

  return formatter.formatToParts(signedWhole)
    .map(part => part.type === 'fraction' ? fraction : part.value)
    .join('')
}

export function parseCurrency(value) {
  const match = /^(\d+)(?:[,.](\d{0,2}))?$/.exec(value.trim())

  if (!match) {
    return null
  }

  const cents = BigInt(match[1]) * 100n +
    BigInt((match[2] ?? '').padEnd(2, '0'))

  return cents <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(cents) : null
}
