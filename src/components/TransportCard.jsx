import { Wifi, QrCode, LockKeyhole } from 'lucide-react'

function TransportCard({ card, expanded, onClick }) {
  return (
    <button
      type="button"
      className={`transport-card ${expanded ? 'expanded' : ''}`}
      style={{ backgroundColor: card.color }}
      onClick={onClick}
    >
      <div className="transport-card-header">
        <div>
          <p>
            {card.blocked
              ? 'Cartão bloqueado'
              : card.institution}
          </p>

          <h2>{card.name}</h2>
        </div>

        {card.blocked ? (
          <LockKeyhole size={24} />
        ) : card.type === 'nfc' ? (
          <Wifi size={24} className="nfc-icon" />
        ) : (
          <QrCode size={24} />
        )}
      </div>

      {expanded && (
        <div className="transport-card-footer">
          <div className="card-balance">
            <p>Restam</p>

            <strong>
              {card.quantity} {card.quantity === 1
                ? 'passagem'
                : 'passagens'}
            </strong>
          </div>

          <div className="card-identification">
            <span className="card-status">{card.status}</span>
            <span className="card-avatar">{card.initials}</span>
          </div>
        </div>
      )}
    </button>
  )
}

export default TransportCard