import { registerMovement } from './historyService.js'
import { isCardBlocked } from './securityService.js'
import { formatCurrency } from './currencyService.js'

const STORAGE_KEY = 'accessflow-balances'

const initialBalances = {
  student: 2,
  studentCredit: 1200,
  transport: 5000,
  single: 2160
}

const cardNames = {
  student: 'Carteira Estudantil',
  transport: 'Vale-Transporte',
  single: 'Bilhete Único'
}

export function getBalances() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY))

    return Object.fromEntries(
      Object.entries(initialBalances).map(([key, initialValue]) => {
        const value = stored?.[key]
        const valid = Number.isSafeInteger(value) &&
          value >= 0 &&
          (key !== 'student' || value <= initialBalances.student)

        return [key, valid ? value : initialValue]
      })
    )
  } catch {
    return { ...initialBalances }
  }
}

export function validateBoarding(cardId) {
  if (isCardBlocked(cardId)) {
    return {
      approved: false,
      message: 'Este cartão está bloqueado.'
    }
  }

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

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(balances)
  )

  registerMovement({
    type: 'trip',
    title: 'Embarque por aproximação',
    description: cardId === 'student'
      ? 'Passe Livre · NFC'
      : `${cardNames[cardId]} · NFC`,
    amount: cardId === 'student' ? 0 : cost
  })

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
  const key = cardId === 'student'
    ? 'studentCredit'
    : 'single'

  const total = balances[key] + amount

  if (!Number.isSafeInteger(total)) {
    return false
  }

  balances[key] = total

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(balances)
  )

  registerMovement({
    type: 'recharge',
    title: 'Recarga de cartão',
    description: cardNames[cardId],
    amount
  })

  return true
}

export function formatBalance(cardId, balance) {
  if (cardId === 'student') {
    return `${balance} de 2`
  }

  return formatCurrency(balance)
}