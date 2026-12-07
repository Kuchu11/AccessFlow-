const STORAGE_KEY = 'accessflow-balances'

const initialBalances = {
  student: 2,
  transport: 5000,
  single: 2000
}

export function getBalances() {
  const stored = localStorage.getItem(STORAGE_KEY)

  return stored ? JSON.parse(stored) : { ...initialBalances }
}

export function validateBoarding(cardId) {
  const balances = getBalances()
  const cost = cardId === 'student' ? 1 : 540

  if (!Object.hasOwn(balances, cardId) || balances[cardId] < cost) {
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

export function formatBalance(cardId, balance) {
  if (cardId === 'student') {
    return `${balance} de 2`
  }

  return (balance / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })
}