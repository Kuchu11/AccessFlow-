import { beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import {
  getBalances,
  rechargeCard,
  validateBoarding,
  formatBalance
} from '../src/services/boardingService.js'
import {
  getTickets,
  purchaseTickets,
  consumeTicket
} from '../src/services/ticketService.js'
import { formatCurrency, parseCurrency } from '../src/services/currencyService.js'
import { isValidPayment, confirmPayment } from '../src/services/paymentService.js'
import { getHistory } from '../src/services/historyService.js'
import { blockCard, unblockCard, isCardBlocked, requestReplacement, getReplacementRequests } from '../src/services/securityService.js'
import { registerProfile, getRegisteredProfiles } from '../src/services/registrationService.js'
import { getPreferences, savePreferences } from '../src/services/preferencesService.js'
import { resetDemo } from '../src/services/demoService.js'

const storage = new Map()
const storageApi = {
  getItem: key => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, String(value)),
  removeItem: key => storage.delete(key)
}
const initialBalances = { student: 2, studentCredit: 1200, transport: 5000, single: 2160 }

beforeEach(() => {
  storage.clear()
  Object.defineProperty(globalThis, 'localStorage', {
    value: storageApi,
    configurable: true
  })
})

test('restaura saldo inicial e tolera JSON inválido, nulo ou não estruturado', () => {
  assert.deepEqual(getBalances(), initialBalances)
  for (const value of ['{', 'null', '[]', 'false', '"abc"', '42']) {
    localStorage.setItem('accessflow-balances', value)
    assert.deepEqual(getBalances(), initialBalances)
  }
})

test('valida cada saldo independentemente e preserva centavos legítimos', () => {
  localStorage.setItem('accessflow-balances', JSON.stringify({
    student: 0, studentCredit: 1255, transport: -1, single: 0, other: 4
  }))
  assert.deepEqual(getBalances(), { student: 0, studentCredit: 1255, transport: 5000, single: 0 })
  for (const invalid of [null, '1255', 12.55, -1, Number.MAX_SAFE_INTEGER + 1]) {
    localStorage.setItem('accessflow-balances', JSON.stringify({
      student: 3, studentCredit: invalid, transport: invalid, single: invalid
    }))
    assert.deepEqual(getBalances(), initialBalances)
  }
})

test('recarga em centavos, limites seguros, histórico e cartão correto', () => {
  const count = getHistory().length
  assert.equal(rechargeCard('student', 1255), true)
  assert.equal(getBalances().studentCredit, 2455)
  assert.equal(getBalances().student, 2)
  assert.equal(getHistory()[0].amount, 1255)
  assert.equal(rechargeCard('single', 500), true)
  assert.equal(getBalances().single, 2660)
  for (const invalid of [499, -1, 500.5, '500', Infinity, NaN]) {
    assert.equal(rechargeCard('single', invalid), false)
  }
  assert.equal(rechargeCard('transport', 500), false)
  assert.equal(rechargeCard('single', Number.MAX_SAFE_INTEGER), false)
  assert.equal(getHistory().length, count + 2)
  const max = Number.MAX_SAFE_INTEGER
  localStorage.setItem('accessflow-balances', JSON.stringify({ single: max - 500 }))
  assert.equal(rechargeCard('single', 500), true)
  assert.equal(getBalances().single, max)
  assert.equal(rechargeCard('single', 500), false)
})

test('embarque desconta uma viagem estudantil ou tarifa e não altera saldo se recusado', () => {
  assert.deepEqual(validateBoarding('student'), { approved: true, balance: 1 })
  assert.equal(getHistory()[0].amount, 0)
  assert.equal(getBalances().studentCredit, 1200)
  assert.deepEqual(validateBoarding('student'), { approved: true, balance: 0 })
  const count = getHistory().length
  assert.equal(validateBoarding('student').approved, false)
  assert.equal(validateBoarding('unknown').approved, false)
  assert.equal(getHistory().length, count)
  assert.deepEqual(validateBoarding('single'), { approved: true, balance: 1620 })
  assert.equal(getHistory()[0].amount, 540)
  assert.deepEqual(validateBoarding('transport'), { approved: true, balance: 4460 })
})

test('bloqueio impede embarque e não elimina saldo ou passagens', () => {
  assert.equal(blockCard('unknown'), false)
  assert.equal(blockCard('single'), true)
  assert.equal(blockCard('ticket'), true)
  assert.equal(isCardBlocked('single'), true)
  assert.equal(validateBoarding('single').approved, false)
  assert.equal(consumeTicket().approved, false)
  assert.deepEqual(getBalances(), initialBalances)
  assert.equal(getTickets(), 2)
  assert.equal(unblockCard('single'), true)
  assert.equal(validateBoarding('single').approved, true)
})

test('restaura passagens inválidas, preserva inteiros não negativos', () => {
  assert.equal(getTickets(), 2)
  for (const invalid of ['', ' ', 'null', 'NaN', '-1', '2.5', 'Infinity', '1e2', '9007199254740992']) {
    localStorage.setItem('accessflow-tickets', invalid)
    assert.equal(getTickets(), 2)
  }
  for (const valid of [0, 1255, Number.MAX_SAFE_INTEGER]) {
    localStorage.setItem('accessflow-tickets', valid)
    assert.equal(getTickets(), valid)
  }
})

test('compra e consumo de passagens usam inteiros, registram histórico e recusam overflow', () => {
  assert.equal(purchaseTickets(5), 7)
  assert.equal(getHistory()[0].amount, 2700)
  assert.deepEqual(consumeTicket(), { approved: true, quantity: 6 })
  assert.equal(getHistory()[0].amount, 540)
  assert.equal(purchaseTickets(3), null)
  localStorage.setItem('accessflow-tickets', 0)
  assert.deepEqual(consumeTicket(), { approved: false, quantity: 0 })
  localStorage.setItem('accessflow-tickets', Number.MAX_SAFE_INTEGER)
  assert.equal(purchaseTickets(1), null)
  assert.equal(getTickets(), Number.MAX_SAFE_INTEGER)
})

test('pagamento recusa estados inválidos e confirma as duas modalidades simuladas', () => {
  const validTicket = { kind: 'ticket', quantity: 2, amount: 1080, method: 'pix' }
  const validRecharge = { kind: 'recharge', cardId: 'single', amount: 1255, method: 'card' }
  for (const invalid of [null, {}, { ...validTicket, method: 'card' }, { ...validTicket, amount: 1 },
    { ...validRecharge, amount: 499 }, { ...validRecharge, cardId: 'transport' }]) {
    assert.equal(isValidPayment(invalid), false)
    assert.equal(confirmPayment(invalid), false)
  }
  assert.equal(confirmPayment(validTicket), true)
  assert.equal(getTickets(), 4)
  assert.equal(confirmPayment(validRecharge), true)
  assert.equal(getBalances().single, 3415)
  localStorage.setItem('accessflow-tickets', Number.MAX_SAFE_INTEGER)
  assert.equal(confirmPayment(validTicket), false)
})

test('moeda BRL mantém centavos exatos, inclusive próximos ao limite seguro', () => {
  assert.equal(parseCurrency('12,55'), 1255)
  assert.equal(parseCurrency('12.55'), 1255)
  assert.equal(parseCurrency('5'), 500)
  assert.equal(parseCurrency('90071992547409,91'), Number.MAX_SAFE_INTEGER)
  for (const invalid of ['', 'abc', '-5', '0.001', '1e3', '90071992547409,92']) {
    assert.equal(parseCurrency(invalid), null)
  }
  assert.match(formatCurrency(1255), /^R\$\s12,55$/)
  assert.match(formatCurrency(Number.MAX_SAFE_INTEGER), /^R\$\s90\.071\.992\.547\.409,91$/)
  assert.equal(formatBalance('student', 1), '1 de 2')
})

test('cadastro, segurança, preferências e reset preservam armazenamento externo', () => {
  assert.equal(registerProfile('student'), true)
  assert.equal(registerProfile('student'), true)
  assert.equal(registerProfile('invalid'), false)
  assert.deepEqual(getRegisteredProfiles(), ['student'])
  const replacement = requestReplacement('single')
  assert.equal(requestReplacement('single').id, replacement.id)
  assert.equal(requestReplacement('ticket'), null)
  assert.equal(getReplacementRequests().length, 1)
  savePreferences({ theme: 'dark', lowBalanceAlerts: false })
  assert.deepEqual(getPreferences(), { theme: 'dark', lowBalanceAlerts: false })
  purchaseTickets(1)
  rechargeCard('single', 500)
  blockCard('single')
  localStorage.setItem('external', 'preserve')
  resetDemo()
  assert.deepEqual(getBalances(), initialBalances)
  assert.equal(getTickets(), 2)
  assert.deepEqual(getRegisteredProfiles(), [])
  assert.equal(isCardBlocked('single'), false)
  assert.deepEqual(getReplacementRequests(), [])
  assert.equal(getHistory().length, 5)
  assert.deepEqual(getPreferences(), { theme: 'light', lowBalanceAlerts: true })
  assert.equal(localStorage.getItem('external'), 'preserve')
})
