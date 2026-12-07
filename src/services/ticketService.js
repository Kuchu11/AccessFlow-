import { registerMovement } from './historyService'
import { isCardBlocked } from './securityService'

const STORAGE_KEY = 'accessflow-tickets'

export const TICKET_PRICE = 540

export function getTickets() {
  const stored = localStorage.getItem(STORAGE_KEY)

  return stored === null ? 2 : Number(stored)
}

export function purchaseTickets(quantity) {
  if (![1, 2, 5, 10].includes(quantity)) {
    return getTickets()
  }

  const total = getTickets() + quantity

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

export function formatCurrency(value) {
  return (value / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })
}