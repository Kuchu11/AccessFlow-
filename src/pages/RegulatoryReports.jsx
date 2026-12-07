import { Download, FileText, ShieldCheck } from 'lucide-react'
import MetricCard from '../components/MetricCard'

import {
  managerIndicators,
  auditEvents
} from '../data/managerData'

import { exportAuditReport } from '../services/reportService'
import '../styles/manager.css'

function RegulatoryReports() {
  return (
    <section className="manager-dashboard">
      <header className="dashboard-heading">
        <div>
          <span>Órgão gestor de mobilidade</span>
          <h1>Relatórios regulatórios</h1>
        </div>

        <small>Dados demonstrativos</small>
      </header>

      <div className="institutional-metrics">
        {managerIndicators.map(indicator => (
          <MetricCard
            key={indicator.label}
            {...indicator}
          />
        ))}
      </div>

      <section className="dashboard-panel">
        <header className="dashboard-panel-header">
          <h2>Relatórios disponíveis</h2>
        </header>

        <div className="regulatory-report">
          <div className="regulatory-report-icon">
            <FileText size={26} />
          </div>

          <div className="regulatory-report-details">
            <h3>Relatório de eventos de segurança</h3>

            <p>
              Amostra demonstrativa dos últimos 7 dias · CSV
            </p>

            <small>
              {auditEvents.length} ocorrências disponíveis
            </small>
          </div>

          <button
            className="audit-export"
            onClick={() => exportAuditReport(auditEvents)}
          >
            <Download size={18} />
            Exportar CSV
          </button>
        </div>
      </section>

      <div className="regulatory-information">
        <ShieldCheck size={25} />

        <div>
          <h3>Acesso somente para consulta</h3>

          <p>
            Os relatórios auxiliam na visualização demonstrativa
            de ocorrências. Não representam documentos oficiais
            nem permitem alterações nos dados dos passageiros.
          </p>
        </div>
      </div>
    </section>
  )
}

export default RegulatoryReports