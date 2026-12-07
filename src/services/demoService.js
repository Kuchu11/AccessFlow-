const storageKeys = [
  'accessflow-balances',
  'accessflow-tickets',
  'accessflow-history',
  'accessflow-registered-profiles',
  'accessflow-security',
  'accessflow-preferences'
]

export function resetDemo() {
  storageKeys.forEach(key => {
    localStorage.removeItem(key)
  })
}