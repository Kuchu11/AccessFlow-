import MetricCard from '../components/MetricCard'
import { operatorRecharges } from '../data/operatorData'
import { formatCurrency } from '../services/ticketService'

function OperatorRecharges() {
  const totalAmount = operatorRecharges.reduce(
    (total, item) => total + item.amount,
    0
  )

  const totalQuantity = operatorRecharges.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <section className="operator-dashboard">
      <header className="dashboard-heading">
        <div>
          <span>Operadora A</span>
          <h1>Recargas e repasse</h1>
        </div>

        <small>Dados demonstrativos</small>
      </header>

      <div className="institutional-metrics">
        <MetricCard
          label="Total em recargas"
          value={formatCurrency(totalAmount)}
          description="no período demonstrativo"
        />

        <MetricCard
          label="Operações registradas"
          value={totalQuantity.toLocaleString('pt-BR')}
          description="compras e recargas"
        />

        <MetricCard
          label="Repasse previsto"
          value={formatCurrency(totalAmount)}
          description="valor bruto simulado"
        />

        <MetricCard
          label="Acesso"
          value="Consulta"
          description="sem movimentações financeiras"
        />
      </div>

      <section className="dashboard-panel">
        <header className="dashboard-panel-header">
          <h2>Recargas por tipo de passe</h2>
        </header>

        <div className="dashboard-table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Tipo de passe</th>
                <th>Operações</th>
                <th>Valor total</th>
                <th>Situação</th>
              </tr>
            </thead>

            <tbody>
              {operatorRecharges.map(item => (
                <tr key={item.name}>
                  <td>{item.name}</td>

                  <td>
                    {item.quantity.toLocaleString('pt-BR')}
                  </td>

                  <td>
                    {formatCurrency(item.amount)}
                  </td>

                  <td>
                    <span className="dashboard-table-status">
                      Demonstrativo
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="dashboard-chart-note">
          Nenhuma operação financeira real é realizada
          por este painel.
        </p>
      </section>
    </section>
  )
}

export default OperatorRecharges