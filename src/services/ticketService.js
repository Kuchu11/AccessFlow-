import { registerMovement } from './historyService.js'
import { isCardBlocked } from './securityService.js'
export { formatCurrency } from './currencyService.js'

const STORAGE_KEY = 'accessflow-tickets'

export const TICKET_PRICE = 540

export function getTickets() {
  const stored = localStorage.getItem(STORAGE_KEY)

  const quantity = typeof stored === 'string' && /^\d+$/.test(stored)
    ? Number(stored)
    : NaN

  return Number.isSafeInteger(quantity) && quantity >= 0 ? quantity : 2
}

export function purchaseTickets(quantity) {
  if (![1, 2, 5, 10].includes(quantity)) {
    return null
  }

  const total = getTickets() + quantity

  if (!Number.isSafeInteger(total)) {
    return null
  }

  localStorage.setItem(STORAGE_KEY, String(total))

  registerMovement({
    type: 'recharge',
    title: 'Compra de passagens',
    description: `${quantity} ${
      quantity === 1 ? 'passagem avulsa' : 'passagens avulsas'
    } · Pix`,
    amount: quantity * TICKET_PRICE
  })

  return total
}

export function consumeTicket() {
  const quantity = getTickets()

  if (isCardBlocked('ticket')) {
    return {
      approved: false,
      quantity,
      message: 'Este cartão está bloqueado.'
    }
  }

  if (quantity <= 0) {
    return {
      approved: false,
      quantity: 0
    }
  }

  const remaining = quantity - 1

  localStorage.setItem(
    STORAGE_KEY,
    String(remaining)
  )

  registerMovement({
    type: 'trip',
    title: 'Embarque por QR Code',
    description: 'Passagem avulsa',
    amount: TICKET_PRICE
  })

  return {
    approved: true,
    quantity: remaining
  }
}
