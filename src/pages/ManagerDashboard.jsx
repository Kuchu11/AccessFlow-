import { useState } from 'react'
import {
  CalendarDays,
  Download,
  ShieldAlert,
  X
} from 'lucide-react'

import MetricCard from '../components/MetricCard'

import {
  managerIndicators,
  auditEvents,
  severityLabels,
  eventTypes
} from '../data/managerData'

import { exportAuditReport } from '../services/reportService'
import '../styles/manager.css'

function ManagerDashboard() {
  const [period, setPeriod] = useState('7')
  const [operator, setOperator] = useState('all')
  const [eventType, setEventType] = useState('all')
  const [selectedCase, setSelectedCase] = useState(null)

  const filteredEvents = auditEvents.filter(item => {
    const matchesPeriod = item.daysAgo < Number(period)

    const matchesOperator =
      operator === 'all' || item.operator === operator

    const matchesType =
      eventType === 'all' || item.type === eventType

    return matchesPeriod && matchesOperator && matchesType
  })

  const activeCase = filteredEvents.find(
    item => item.id === selectedCase
  )

  return (
    <section className="manager-dashboard">
      <header className="dashboard-heading">
        <div>
          <span>Órgão gestor de mobilidade</span>
          <h1>Auditoria</h1>
        </div>

        <small>Atualizado às 14:05 · Demo</small>
      </header>

      <div className="audit-filters">
        <div className="audit-period">
          <CalendarDays size={18} />

          <select
            aria-label="Período"
            value={period}
            onChange={event => setPeriod(event.target.value)}
          >
            <option value="1">Hoje</option>
            <option value="7">Últimos 7 dias</option>
            <option value="30">Últimos 30 dias</option>
          </select>
        </div>

        <select
          aria-label="Operadora"
          value={operator}
          onChange={event => setOperator(event.target.value)}
        >
          <option value="all">Todas as operadoras</option>
          <option value="Operadora A">Operadora A</option>
          <option value="Operadora B">Operadora B</option>
          <option value="Operadora C">Operadora C</option>
        </select>

        <select
          aria-label="Tipo de evento"
          value={eventType}
          onChange={event => setEventType(event.target.value)}
        >
          {eventTypes.map(item => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>

        <button
          className="audit-export"
          disabled={filteredEvents.length === 0}
          onClick={() => exportAuditReport(filteredEvents)}
        >
          <Download size={18} />
          Exportar relatório
        </button>
      </div>

      <div className="institutional-metrics">
        {managerIndicators.map(indicator => (
          <MetricCard
            key={indicator.label}
            {...indicator}
          />
        ))}
      </div>

      <section className="audit-table-panel">
        <div className="dashboard-table-wrapper">
          <table className="audit-table">
            <thead>
              <tr>
                <th>Severidade</th>
                <th>Evento</th>
                <th>Operadora</th>
                <th>Quando</th>
                <th aria-label="Ações" />
              </tr>
            </thead>

            <tbody>
              {filteredEvents.map(item => (
                <tr
                  key={item.id}
                  className={`audit-row ${item.severity}`}
                >
                  <td>
                    <span
                      className={`audit-severity ${item.severity}`}
                    >
                      {severityLabels[item.severity]}
                    </span>
                  </td>

                  <td>{item.event}</td>
                  <td>{item.operator}</td>
                  <td>{item.date}</td>

                  <td>
                    {item.severity === 'high' && (
                      <button
                        className="audit-case-button"
                        aria-expanded={selectedCase === item.id}
                        onClick={() =>
                          setSelectedCase(previous =>
                            previous === item.id ? null : item.id
                          )
                        }
                      >
                        Abrir caso
                      </button>
                    )}
                  </td>
                </tr>
              ))}

              {filteredEvents.length === 0 && (
                <tr>
                  <td colSpan={5} className="audit-empty">
                    Nenhum evento encontrado para os filtros selecionados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {activeCase && (
        <section
          className="dashboard-panel audit-case"
          aria-labelledby="audit-case-title"
        >
          <header className="dashboard-panel-header">
            <div className="audit-case-heading">
              <ShieldAlert size={23} />
              <h2 id="audit-case-title">Detalhes do caso</h2>
            </div>

            <button
              className="audit-close"
              aria-label="Fechar detalhes"
              onClick={() => setSelectedCase(null)}
            >
              <X size={22} />
            </button>
          </header>

          <div className="audit-case-grid">
            <div>
              <span>Protocolo</span>
              <strong>{activeCase.id}</strong>
            </div>

            <div>
              <span>Severidade</span>
              <strong>
                {severityLabels[activeCase.severity]}
              </strong>
            </div>

            <div>
              <span>Operadora</span>
              <strong>{activeCase.operator}</strong>
            </div>

            <div>
              <span>Quando</span>
              <strong>{activeCase.date}</strong>
            </div>

            <div>
              <span>Situação</span>
              <strong>{activeCase.status}</strong>
            </div>
          </div>

          <div className="audit-case-description">
            <h3>{activeCase.event}</h3>
            <p>{activeCase.description}</p>
          </div>

          <p className="dashboard-chart-note">
            Caso fictício. Acesso exclusivo para consulta.
          </p>
        </section>
      )}

      <p className="audit-note">
        {filteredEvents.length} de {auditEvents.length} ocorrências
        demonstrativas exibidas. Os indicadores representam o
        consolidado fictício dos últimos 7 dias.
      </p>
    </section>
  )
}

export default ManagerDashboard