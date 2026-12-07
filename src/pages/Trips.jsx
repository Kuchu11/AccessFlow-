import { useState } from 'react'
import { BusFront, ArrowDownLeft, Clock } from 'lucide-react'
import { getHistory } from '../services/historyService'
import { formatCurrency } from '../services/ticketService'
import '../styles/trips.css'

const filters = [
  { id: 'all', label: 'Tudo' },
  { id: 'trip', label: 'Viagens' },
  { id: 'recharge', label: 'Recargas' }
]

const periods = [
  { id: 'week', label: 'Últimos 7 dias' },
  { id: 'month', label: 'Mês atual' }
]

function formatDate(value) {
  return new Date(value).toLocaleString('pt-BR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  })
}

function getPeriodStart(period, referenceDate) {
  const date = new Date(referenceDate)

  date.setHours(0, 0, 0, 0)

  if (period === 'week') {
    date.setDate(date.getDate() - 6)
  } else {
    date.setDate(1)
  }

  return date.getTime()
}

function Trips() {
  const [history] = useState(getHistory)
  const [referenceDate] = useState(() => new Date())
  const [filter, setFilter] = useState('all')
  const [period, setPeriod] = useState('week')

  const periodStart = getPeriodStart(
    period,
    referenceDate
  )

  const periodHistory = history.filter(
    item => new Date(item.date).getTime() >= periodStart
  )

  const income = periodHistory
    .filter(item => item.type === 'recharge')
    .reduce((total, item) => total + item.amount, 0)

  const expenses = periodHistory
    .filter(item => item.type === 'trip')
    .reduce((total, item) => total + item.amount, 0)

  const filteredHistory = periodHistory
    .filter(item => filter === 'all' || item.type === filter)
    .sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <section className="trips-page">
      <h1>Viagens</h1>

      <div className="trips-summary">
        <article className="trips-summary-card">
          <span>Entradas</span>

          <strong className="income">
            {formatCurrency(income)}
          </strong>
        </article>

        <article className="trips-summary-card">
          <span>Saídas</span>

          <strong className="expense">
            {formatCurrency(expenses)}
          </strong>
        </article>
      </div>

      <div className="trips-filters">
        {filters.map(item => (
          <button
            key={item.id}
            className={filter === item.id ? 'selected' : ''}
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="trips-periods">
        {periods.map(item => (
          <button
            key={item.id}
            className={period === item.id ? 'selected' : ''}
            aria-pressed={period === item.id}
            onClick={() => setPeriod(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="trips-list">
        {filteredHistory.length > 0 ? (
          filteredHistory.map(item => {
            const isRecharge = item.type === 'recharge'
            const Icon = isRecharge ? ArrowDownLeft : BusFront

            return (
              <article
                key={item.id}
                className="trip-item"
              >
                <div
                  className={`trip-icon ${
                    isRecharge ? 'recharge' : ''
                  }`}
                >
                  <Icon size={21} strokeWidth={1.8} />
                </div>

                <div className="trip-details">
                  <h3>{item.title}</h3>

                  <p>{formatDate(item.date)}</p>

                  <small>{item.description}</small>

                  {item.pending && (
                    <span className="trip-pending">
                      Pendente de sincronização
                    </span>
                  )}
                </div>

                <strong
                  className={`trip-amount ${
                    isRecharge ? 'income' : ''
                  }`}
                >
                  {isRecharge
                    ? '+ '
                    : item.amount > 0
                      ? '- '
                      : ''}
                  {formatCurrency(item.amount)}
                </strong>
              </article>
            )
          })
        ) : (
          <div className="trips-empty">
            <Clock size={36} strokeWidth={1.5} />

            <h2>Nenhuma movimentação</h2>

            <p>
              Não há registros para o período selecionado.
            </p>
          </div>
        )}
      </div>

      <p className="trips-footer">
        Histórico de movimentações demonstrativas
      </p>
    </section>
  )
}

export default Trips