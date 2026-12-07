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

  return total
}

export function consumeTicket() {
  const quantity = getTickets()

  if (quantity <= 0) {
    return {
      approved: false,
      quantity: 0
    }
  }

  const remaining = quantity - 1

  localStorage.setItem(STORAGE_KEY, String(remaining))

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