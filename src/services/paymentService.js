import { rechargeCard } from './boardingService.js'
import { purchaseTickets, TICKET_PRICE } from './ticketService.js'

export function isValidPayment(payment) {
  if (!payment ||
      !Number.isSafeInteger(payment.amount) ||
      !['pix', 'card'].includes(payment.method)) {
    return false
  }

  const validTicket =
    payment.kind === 'ticket' &&
    [1, 2, 5, 10].includes(payment.quantity) &&
    payment.amount === payment.quantity * TICKET_PRICE &&
    payment.method === 'pix'

  const validRecharge =
    payment.kind === 'recharge' &&
    ['student', 'single'].includes(payment.cardId) &&
    payment.amount >= 500

  return validTicket || validRecharge
}

export function confirmPayment(payment) {
  if (!isValidPayment(payment)) {
    return false
  }

  return payment.kind === 'ticket'
    ? purchaseTickets(payment.quantity) !== null
    : rechargeCard(payment.cardId, payment.amount)
}
