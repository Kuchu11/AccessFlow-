import { useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

import MetricCard from '../components/MetricCard'

import {
  operatorIndicators,
  operatorLines,
  hourlyValidations
} from '../data/operatorData'

const filters = [
  { id: 'all', label: 'Todas' },
  { id: 'nfc', label: 'NFC' },
  { id: 'qr', label: 'QR Code' }
]

function formatNumber(value) {
  return value.toLocaleString('pt-BR')
}

function OperatorDashboard() {
  const [filter, setFilter] = useState('all')

  const filteredLines = operatorLines.map(line => ({
    name: line.name,
    value: filter === 'all'
      ? line.nfc + line.qr
      : line[filter]
  }))

  const highestValue = Math.max(
    ...filteredLines.map(line => line.value),
    1
  )

  return (
    <section className="operator-dashboard">
      <header className="dashboard-heading">
        <div>
          <span>Operadora A</span>
          <h1>Linhas e validações</h1>
        </div>

        <small>Atualizado às 14:05 · Demo</small>
      </header>

      <div className="institutional-metrics">
        {operatorIndicators.map(indicator => (
          <MetricCard
            key={indicator.label}
            {...indicator}
          />
        ))}
      </div>

      <section className="dashboard-panel">
        <header className="dashboard-panel-header">
          <h2>Embarques por linha · hoje</h2>

          <div className="dashboard-filters">
            {filters.map(item => (
              <button
                key={item.id}
                aria-pressed={filter === item.id}
                className={
                  filter === item.id ? 'selected' : ''
                }
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </header>

        <div className="operator-lines">
          {filteredLines.map(line => (
            <div
              className="operator-line"
              key={line.name}
            >
              <span>{line.name}</span>

              <div
                className="operator-line-track"
                aria-hidden="true"
              >
                <div
                  className="operator-line-progress"
                  style={{
                    width: `${
                      line.value / highestValue * 100
                    }%`
                  }}
                />
              </div>

              <strong>
                {formatNumber(line.value)}
              </strong>
            </div>
          ))}
        </div>
      </section>

      <section className="dashboard-panel">
        <header className="dashboard-panel-header">
          <h2>Validações por hora</h2>
        </header>

        <div className="operator-hourly-chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={hourlyValidations}
              barCategoryGap="12%"
              margin={{
                top: 10,
                right: 0,
                bottom: 0,
                left: 0
              }}
            >
              <XAxis
                dataKey="hour"
                axisLine={false}
                tickLine={false}
                interval={0}
                tick={{
                  fontSize: 11,
                  fill: 'var(--panel-muted)'
                }}
              />

              <Tooltip
                cursor={{
                  fill: 'var(--panel-hover)'
                }}
                contentStyle={{
                  background: 'var(--panel-surface)',
                  border: '1px solid var(--panel-border)',
                  borderRadius: 10,
                  color: 'var(--panel-text)',
                  fontSize: 12
                }}
                itemStyle={{
                  color: 'var(--panel-text)'
                }}
                labelFormatter={hour => `${hour}h`}
                formatter={value => [
                  formatNumber(value),
                  'Validações'
                ]}
              />

              <Bar
                dataKey="normal"
                stackId="validations"
                fill="#3159C7"
                radius={[4, 4, 0, 0]}
              />

              <Bar
                dataKey="peak"
                stackId="validations"
                fill="#BE3026"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <p className="dashboard-chart-note">
          Picos no início da manhã e no fim da tarde.
        </p>
      </section>
    </section>
  )
}

export default OperatorDashboard