import { useState } from 'react'
import { useNavigate, useParams, Navigate } from 'react-router-dom'
import { Nfc, Check, X } from 'lucide-react'
import { cards } from '../data/cards'
import {
  getBalances,
  validateBoarding,
  formatBalance
} from '../services/boardingService'
import '../styles/boarding.css'

function BoardingScreen({ card }) {
  const navigate = useNavigate()

  const [balance, setBalance] = useState(
    () => getBalances()[card.id]
  )

  const [status, setStatus] = useState('waiting')
  const [message, setMessage] = useState('')

  function handleApproval() {
    const result = validateBoarding(card.id)

    if (result.approved) {
      setBalance(result.balance)
      setStatus('approved')
    } else {
      setMessage(result.message)
      setStatus('denied')
    }
  }

  function handleDenial() {
    setMessage('Não foi possível validar seu cartão.')
    setStatus('denied')
  }

  return (
    <main className="mobile-layout boarding-page">
      <button
        className="boarding-close"
        onClick={() => navigate('/')}
      >
        Fechar
      </button>

      <article
        className="boarding-card"
        style={{ backgroundColor: card.color }}
      >
        <div className="boarding-card-header">
          <div>
            <p>{card.institution}</p>
            <h2>{card.name}</h2>
          </div>

          <Nfc size={24} />
        </div>

        <div className="boarding-card-footer">
          <div>
            <p>
              {card.id === 'student'
                ? 'Passe Livre hoje'
                : 'Saldo disponível'}
            </p>

            <strong>
              {formatBalance(card.id, balance)}
            </strong>
          </div>

          <div className="card-identification">
            <span className="card-status">Ativo</span>
            <span className="card-avatar">CA</span>
          </div>
        </div>
      </article>

      {status === 'waiting' && (
        <>
          <section className="boarding-feedback">
            <div className="boarding-symbol waiting">
              <Nfc size={46} strokeWidth={1.6} />
            </div>

            <h1>Aproxime do validador</h1>

            <p>
              Segure o celular perto do leitor até
              sentir a vibração.
            </p>

            <small>
              Mantenha o cartão aberto durante a validação.
            </small>
          </section>

          <div className="boarding-simulation">
            <p>SIMULAR NO PROTÓTIPO</p>

            <div className="simulation-buttons">
              <button onClick={handleApproval}>
                Leitura aprovada
              </button>

              <button onClick={handleDenial}>
                Leitura negada
              </button>
            </div>
          </div>
        </>
      )}

      {status === 'approved' && (
        <section className="boarding-feedback" role="status">
          <div className="boarding-symbol approved">
            <Check size={46} strokeWidth={3} />
          </div>

          <h1>Embarque aprovado</h1>

          <p>Boa viagem!</p>

          <strong>
            {card.id === 'student'
              ? `Passe Livre · restam ${balance} de 2 hoje`
              : `Saldo restante: ${formatBalance(card.id, balance)}`}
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

          <p>{message}</p>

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

function Boarding() {
  const { cardId } = useParams()

  const card = cards.find(
    item => item.id === cardId && item.type === 'nfc'
  )

  if (!card) {
    return <Navigate to="/" replace />
  }

  return <BoardingScreen key={card.id} card={card} />
}

export default Boarding