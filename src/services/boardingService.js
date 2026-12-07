const STORAGE_KEY = 'accessflow-balances'

const initialBalances = {
  student: 2,
  studentCredit: 1200,
  transport: 5000,
  single: 2160
}

export function getBalances() {
  const stored = localStorage.getItem(STORAGE_KEY)

  return stored
    ? { ...initialBalances, ...JSON.parse(stored) }
    : { ...initialBalances }
}

export function validateBoarding(cardId) {
  const balances = getBalances()
  const cost = cardId === 'student' ? 1 : 540

  if (
    !['student', 'transport', 'single'].includes(cardId) ||
    balances[cardId] < cost
  ) {
    return {
      approved: false,
      message: 'Saldo insuficiente para embarque.'
    }
  }

  balances[cardId] -= cost

  localStorage.setItem(STORAGE_KEY, JSON.stringify(balances))

  return {
    approved: true,
    balance: balances[cardId]
  }
}

export function rechargeCard(cardId, amount) {
  if (
    !['student', 'single'].includes(cardId) ||
    !Number.isSafeInteger(amount) ||
    amount < 500
  ) {
    return false
  }

  const balances = getBalances()
  const key = cardId === 'student' ? 'studentCredit' : 'single'

  balances[key] += amount

  localStorage.setItem(STORAGE_KEY, JSON.stringify(balances))

  return true
}

export function formatBalance(cardId, balance) {
  if (cardId === 'student') {
    return `${balance} de 2`
  }

  return (balance / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })
}