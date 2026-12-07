import {
  useParams,
  useNavigate,
  Navigate
} from 'react-router-dom'
import { LockKeyhole } from 'lucide-react'
import { cards } from '../data/cards'
import { isCardBlocked } from '../services/securityService'
import Boarding from '../pages/Boarding'
import TicketBoarding from '../pages/TicketBoarding'
import '../styles/boarding.css'

function BoardingAccess() {
  const { cardId } = useParams()
  const navigate = useNavigate()

  const card = cards.find(item => item.id === cardId)

  if (!card) {
    return <Navigate to="/" replace />
  }

  if (isCardBlocked(cardId)) {
    return (
      <main className="mobile-layout boarding-page">
        <button
          className="boarding-close"
          onClick={() => navigate('/')}
        >
          Fechar
        </button>

        <section className="boarding-feedback">
          <div className="boarding-symbol denied">
            <LockKeyhole size={44} strokeWidth={2} />
          </div>

          <h1>Cartão bloqueado</h1>

          <strong>{card.name}</strong>

          <p>
            Este cartão está temporariamente indisponível.
            Desbloqueie-o para voltar a embarcar.
          </p>

          <button
            className="boarding-primary-button"
            onClick={() => navigate('/bloqueio')}
          >
            Gerenciar cartão
          </button>

          <button
            className="boarding-secondary-button"
            onClick={() => navigate('/')}
          >
            Voltar para carteira
          </button>
        </section>
      </main>
    )
  }

  return cardId === 'ticket'
    ? <TicketBoarding />
    : <Boarding />
}

export default BoardingAccess