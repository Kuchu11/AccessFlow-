import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { QrCode, ChevronRight } from 'lucide-react'
import { getBalances } from '../services/boardingService'
import { formatCurrency } from '../services/ticketService'
import '../styles/recharge.css'

const amounts = [2000, 5000, 10000]

function Recharge() {
  const navigate = useNavigate()
  const [balances] = useState(getBalances)
  const [selectedCard, setSelectedCard] = useState('single')
  const [selectedAmount, setSelectedAmount] = useState(5000)
  const [customAmount, setCustomAmount] = useState('')
  const [method, setMethod] = useState('pix')

  const rechargeCards = [
    {
      id: 'student',
      name: 'Carteira Estudantil',
      color: '#19764A',
      balance: balances.studentCredit
    },
    {
      id: 'single',
      name: 'Bilhete Único',
      color: '#168B98',
      balance: balances.single
    }
  ]

  const amount = customAmount.trim() !== ''
    ? Math.round(Number(customAmount.replace(',', '.')) * 100)
    : selectedAmount

  const validAmount = Number.isSafeInteger(amount) && amount >= 500

  function handleContinue() {
    if (!validAmount) {
      return
    }

    navigate('/pagamento', {
      state: {
        kind: 'recharge',
        cardId: selectedCard,
        amount,
        method
      }
    })
  }

  return (
    <section className="recharge-page">
      <h1>Recarga</h1>

      <button
        className="recharge-ticket-link"
        onClick={() => navigate('/passagens')}
      >
        <QrCode size={21} />
        <strong>
          Sem benefício? Comprar passagens avulsas
        </strong>
        <ChevronRight size={20} />
      </button>

      <section className="recharge-group">
        <h2>Cartão</h2>

        <div className="recharge-cards">
          {rechargeCards.map(card => (
            <button
              key={card.id}
              aria-pressed={selectedCard === card.id}
              className={`recharge-option ${
                selectedCard === card.id ? 'selected' : ''
              }`}
              onClick={() => setSelectedCard(card.id)}
            >
              <span
                className="recharge-card-color"
                style={{ backgroundColor: card.color }}
              />

              <strong>{card.name}</strong>

              <small>
                Saldo {formatCurrency(card.balance)}
              </small>
            </button>
          ))}
        </div>
      </section>

      <section className="recharge-group">
        <h2>Valor</h2>

        <div className="recharge-amounts">
          {amounts.map(item => (
            <button
              key={item}
              aria-pressed={
                customAmount === '' && selectedAmount === item
              }
              className={`recharge-option ${
                customAmount === '' && selectedAmount === item
                  ? 'selected'
                  : ''
              }`}
              onClick={() => {
                setSelectedAmount(item)
                setCustomAmount('')
              }}
            >
              R$ {item / 100}
            </button>
          ))}
        </div>

        <label
          className="recharge-custom-label"
          htmlFor="custom-amount"
        >
          Outro valor (mínimo R$ 5,00)
        </label>

        <div className="recharge-input">
          <span>R$</span>

          <input
            id="custom-amount"
            type="text"
            inputMode="decimal"
            placeholder="0,00"
            value={customAmount}
            onChange={event => {
              const value = event.target.value

              if (/^\d{0,7}([,.]\d{0,2})?$/.test(value)) {
                setCustomAmount(value)
              }
            }}
          />
        </div>

        {customAmount !== '' && !validAmount && (
          <p className="recharge-error" role="alert">
            Informe um valor mínimo de R$ 5,00.
          </p>
        )}
      </section>

      <section className="recharge-group">
        <h2>Pagamento</h2>

        <div className="recharge-methods">
          {[
            { id: 'pix', label: 'Pix' },
            { id: 'card', label: 'Cartão de crédito ou débito' }
          ].map(item => (
            <button
              key={item.id}
              aria-pressed={method === item.id}
              className={`recharge-option ${
                method === item.id ? 'selected' : ''
              }`}
              onClick={() => setMethod(item.id)}
            >
              <span className="payment-radio" />
              <strong>{item.label}</strong>
            </button>
          ))}
        </div>
      </section>

      <button
        className="recharge-continue"
        disabled={!validAmount}
        onClick={handleContinue}
      >
        Continuar · {formatCurrency(validAmount ? amount : 0)}
      </button>
    </section>
  )
}

export default Recharge