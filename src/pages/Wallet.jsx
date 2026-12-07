import { useState } from 'react'
import { Plus, Wifi } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import TransportCard from '../components/TransportCard'
import { cards } from '../data/cards'
import { getTickets } from '../services/ticketService'
import { isCardBlocked } from '../services/securityService'

function Wallet() {
  const navigate = useNavigate()
  const [tickets] = useState(getTickets)

  const walletCards = cards.map(card => {
    const blocked = isCardBlocked(card.id)

    return {
      ...card,
      blocked,
      ...(card.id === 'ticket'
        ? { quantity: tickets }
        : {}),
      status: blocked
        ? 'Bloqueado'
        : card.id === 'ticket' && tickets === 0
          ? 'Sem saldo'
          : 'Ativo'
    }
  })

  return (
    <section className="wallet-page">
      <header className="wallet-header">
        <h1>Carteira</h1>

        <div className="wallet-actions">
          <div className="connection-status">
            <Wifi size={16} />
            <span>Online</span>
          </div>

          <button
            type="button"
            className="add-card-button"
            aria-label="Adicionar cartão"
            onClick={() => navigate('/cadastro')}
          >
            <Plus size={24} />
          </button>
        </div>
      </header>

      <div className="wallet-cards">
        {walletCards.map((card, index) => (
          <TransportCard
            key={card.id}
            card={card}
            expanded={index === walletCards.length - 1}
            onClick={() => navigate(`/embarque/${card.id}`)}
          />
        ))}
      </div>

      <p className="wallet-instruction">
        Toque em um cartão para embarcar
      </p>
    </section>
  )
}

export default Wallet