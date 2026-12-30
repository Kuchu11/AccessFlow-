import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate, Navigate } from 'react-router-dom'
import { ChevronLeft, CreditCard } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { formatCurrency } from '../services/ticketService'
import { confirmPayment, isValidPayment } from '../services/paymentService'
import '../styles/recharge.css'

function PaymentScreen({ payment }) {
  const navigate = useNavigate()
  const [seconds, setSeconds] = useState(900)
  const [copyMessage, setCopyMessage] = useState('')
  const [showCode, setShowCode] = useState(false)
  const [error, setError] = useState('')
  const confirmed = useRef(false)

  const isPix = payment.method === 'pix'
  const isTicket = payment.kind === 'ticket'
  const expired = isPix && seconds === 0

  const destination = isTicket
    ? `${payment.quantity} ${
        payment.quantity === 1 ? 'passagem avulsa' : 'passagens avulsas'
      }`
    : payment.cardId === 'student'
      ? 'Carteira Estudantil'
      : 'Bilhete Único'

  const pixCode = `ACCESSFLOW-DEMO-PIX-${payment.amount}-${isTicket ? 'ticket' : payment.cardId}`

  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0')
  const remainingSeconds = String(seconds % 60).padStart(2, '0')

  useEffect(() => {
    if (!isPix) {
      return
    }

    const interval = setInterval(() => {
      setSeconds(previous => Math.max(0, previous - 1))
    }, 1000)

    return () => clearInterval(interval)
  }, [isPix])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(pixCode)
      setCopyMessage('Código demonstrativo copiado!')
    } catch {
      setShowCode(true)
      setCopyMessage('Copie o código exibido abaixo.')
    }
  }

  function handlePayment() {
    if (expired || confirmed.current) {
      return
    }

    confirmed.current = true

    if (confirmPayment(payment)) {
      navigate(isTicket ? '/embarque/ticket' : '/recarga', { replace: true })
      return
    }

    confirmed.current = false
    setError('Não foi possível confirmar o pagamento.')
  }

  return (
    <main className="mobile-layout payment-page">
      <header className="payment-header">
        <button
          aria-label="Voltar"
          onClick={() =>
            navigate(isTicket ? '/passagens' : '/recarga', {
              replace: true
            })
          }
        >
          <ChevronLeft size={22} />
        </button>

        <h2>{isPix ? 'Pagar com Pix' : 'Pagar com cartão'}</h2>
      </header>

      <section className="payment-content">
        <h1>{formatCurrency(payment.amount)}</h1>

        <p>para {destination}</p>

        {isPix ? (
          <>
            <div className="payment-qr">
              <QRCodeSVG
                value={pixCode}
                size={200}
                fgColor="#171735"
                bgColor="#FFFFFF"
                level="M"
                marginSize={4}
              />
            </div>

            <strong className="payment-expiration">
              {expired
                ? 'Código expirado'
                : `Expira em ${minutes}:${remainingSeconds}`}
            </strong>

            <button
              className="payment-copy"
              disabled={expired}
              onClick={handleCopy}
            >
              Copiar código Pix
            </button>

            {copyMessage && (
              <p role="status">{copyMessage}</p>
            )}

            {showCode && (
              <p className="payment-code">{pixCode}</p>
            )}
          </>
        ) : (
          <div className="payment-card-icon">
            <CreditCard size={58} strokeWidth={1.5} />
          </div>
        )}

        <p>
          Pagamento demonstrativo. Nenhum valor será cobrado.
          O saldo será atualizado após a confirmação simulada.
        </p>

        {error && <p role="alert">{error}</p>}
      </section>

      <div className="payment-simulation">
        <button
          disabled={expired}
          onClick={handlePayment}
        >
          Simular pagamento confirmado
        </button>
      </div>
    </main>
  )
}

function Payment() {
  const { state: payment } = useLocation()

  if (!isValidPayment(payment)) {
    return <Navigate to="/recarga" replace />
  }

  return <PaymentScreen payment={payment} />
}

export default Payment