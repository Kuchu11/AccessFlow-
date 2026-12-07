import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Info, Smartphone } from 'lucide-react'
import {
  TICKET_PRICE,
  purchaseTickets,
  formatCurrency
} from '../services/ticketService'
import '../styles/tickets.css'

const quantities = [1, 2, 5, 10]

function TicketPurchase() {
  const navigate = useNavigate()
  const [quantity, setQuantity] = useState(2)
  const [payment, setPayment] = useState(false)

  const total = quantity * TICKET_PRICE

  function confirmPurchase() {
    purchaseTickets(quantity)
    navigate('/embarque/ticket')
  }

  return (
    <main className="mobile-layout ticket-purchase">
      <header className="ticket-heading">
        <button
          aria-label="Voltar"
          onClick={() =>
            payment ? setPayment(false) : navigate('/recarga')
          }
        >
          <ChevronLeft size={22} />
        </button>

        <h2>{payment ? 'Pagamento por Pix' : 'Passagens avulsas'}</h2>
      </header>

      {!payment ? (
        <>
          <section className="purchase-introduction">
            <h1>Quantas viagens você vai fazer?</h1>

            <p>
              Para quem anda de ônibus de vez em quando.
              Sem cartão e sem vínculo com escola ou empresa.
            </p>
          </section>

          <div className="ticket-quantities">
            {quantities.map(item => (
              <button
                key={item}
                aria-pressed={quantity === item}
                className={quantity === item ? 'selected' : ''}
                onClick={() => setQuantity(item)}
              >
                <strong>{item}</strong>
                <span>
                  {item === 1 ? 'passagem' : 'passagens'}
                </span>
              </button>
            ))}
          </div>

          <section className="ticket-summary">
            <div>
              <span>Tarifa inteira</span>
              <span>{formatCurrency(TICKET_PRICE)} cada</span>
            </div>

            <div className="ticket-total">
              <strong>Total</strong>
              <strong>{formatCurrency(total)}</strong>
            </div>
          </section>

          <div className="ticket-information">
            <Info size={20} />

            <p>
              Cada passagem vale um embarque pelo QR Code.
              Funciona em qualquer celular, com ou sem NFC.
            </p>
          </div>

          <button
            className="ticket-primary-button"
            onClick={() => setPayment(true)}
          >
            Pagar com Pix · {formatCurrency(total)}
          </button>
        </>
      ) : (
        <>
          <section className="ticket-payment">
            <Smartphone size={48} />

            <h1>{formatCurrency(total)}</h1>

            <p>
              Compra de {quantity}{' '}
              {quantity === 1 ? 'passagem' : 'passagens'}
            </p>

            <div className="ticket-information">
              <Info size={20} />
              <p>
                Pagamento demonstrativo. Nenhum valor será cobrado.
              </p>
            </div>
          </section>

          <button
            className="ticket-primary-button"
            onClick={confirmPurchase}
          >
            Simular pagamento confirmado
          </button>
        </>
      )}
    </main>
  )
}

export default TicketPurchase