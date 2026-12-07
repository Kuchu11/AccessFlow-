import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { QrCode, Check, X } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import {
  getTickets,
  consumeTicket
} from '../services/ticketService'
import '../styles/boarding.css'
import '../styles/tickets.css'

function TicketBoarding() {
  const navigate = useNavigate()
  const [quantity, setQuantity] = useState(getTickets)
  const [status, setStatus] = useState('waiting')
  const [ticks, setTicks] = useState(0)

  const remainingTime = 30 - (ticks % 30)
  const generation = Math.floor(ticks / 30)

  useEffect(() => {
    if (status !== 'waiting' || quantity <= 0) {
      return
    }

    const interval = setInterval(() => {
      setTicks(previous => previous + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [status, quantity])

  function handleApproval() {
    const result = consumeTicket()

    setQuantity(result.quantity)
    setStatus(result.approved ? 'approved' : 'denied')
  }

  return (
    <main className="mobile-layout boarding-page">
      <button
        className="boarding-close"
        onClick={() => navigate('/')}
      >
        Fechar
      </button>

      <article className="boarding-card ticket-card">
        <div className="boarding-card-header">
          <div>
            <p>Tarifa inteira</p>
            <h2>Passagens avulsas</h2>
          </div>

          <QrCode size={24} />
        </div>

        <div className="boarding-card-footer">
          <div>
            <p>Restam</p>
            <strong>
              {quantity} {quantity === 1 ? 'passagem' : 'passagens'}
            </strong>
          </div>

          <div className="card-identification">
            <span className="card-status">
              {quantity > 0 ? 'Ativo' : 'Sem saldo'}
            </span>

            <span className="card-avatar">CA</span>
          </div>
        </div>
      </article>

      {status === 'waiting' && quantity > 0 && (
        <>
          <section className="ticket-qr-section">
            <div className="ticket-qr">
              <QRCodeSVG
                value={`ACCESSFLOW-DEMO-${generation}-${quantity}`}
                size={196}
                fgColor="#171735"
                bgColor="#FFFFFF"
                level="M"
                marginSize={4}
              />
            </div>

            <h2>Mostre ao leitor da catraca</h2>

            <p>
              Novo código em 00:
              {String(remainingTime).padStart(2, '0')}
            </p>
          </section>

          <div className="boarding-simulation">
            <p>SIMULAR NO PROTÓTIPO</p>

            <div className="simulation-buttons">
              <button onClick={handleApproval}>
                Leitura aprovada
              </button>

              <button onClick={() => setStatus('denied')}>
                Leitura negada
              </button>
            </div>
          </div>
        </>
      )}

      {status === 'waiting' && quantity === 0 && (
        <section className="boarding-feedback">
          <div className="boarding-symbol denied">
            <X size={46} />
          </div>

          <h1>Sem passagens disponíveis</h1>

          <p>Compre novas passagens para continuar viajando.</p>

          <Link className="ticket-action-link" to="/passagens">
            Comprar passagens
          </Link>
        </section>
      )}

      {status === 'approved' && (
        <section className="boarding-feedback" role="status">
          <div className="boarding-symbol approved">
            <Check size={46} strokeWidth={3} />
          </div>

          <h1>Embarque aprovado</h1>

          <p>Boa viagem!</p>

          <strong>
            Restam {quantity}{' '}
            {quantity === 1 ? 'passagem' : 'passagens'}
          </strong>

          <button
            className="boarding-primary-button"
            onClick={() => navigate('/')}
          >
            Concluir
          </button>
        </section>
      )}

      {status === 'denied' && (
        <section className="boarding-feedback" role="alert">
          <div className="boarding-symbol denied">
            <X size={46} strokeWidth={3} />
          </div>

          <h1>Embarque negado</h1>

          <p>Não foi possível validar seu QR Code.</p>

          <button
            className="boarding-primary-button"
            onClick={() => setStatus('waiting')}
          >
            Tentar novamente
          </button>

          <button
            className="boarding-secondary-button"
            onClick={() => navigate('/')}
          >
            Voltar para carteira
          </button>
        </section>
      )}
    </main>
  )
}

export default TicketBoarding