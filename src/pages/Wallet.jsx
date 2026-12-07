import { useState } from 'react'
import { Plus, Wifi } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import TransportCard from '../components/TransportCard'
import { cards } from '../data/cards'
import { getTickets } from '../services/ticketService'

function Wallet() {
  const navigate = useNavigate()
  const [tickets] = useState(getTickets)

  const walletCards = cards.map(card =>
    card.id === 'ticket'
      ? {
          ...card,
          quantity: tickets,
          status: tickets > 0 ? 'Ativo' : 'Sem saldo'
        }
      : card
  )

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