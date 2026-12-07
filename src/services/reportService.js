import { severityLabels } from '../data/managerData'

function escapeField(value) {
  return `"${String(value ?? '').replace(/"/g, '""')}"`
}

export function exportAuditReport(events) {
  const headers = [
    'Protocolo',
    'Severidade',
    'Evento',
    'Operadora',
    'Quando',
    'Situação'
  ]

  const rows = events.map(item => [
    item.id,
    severityLabels[item.severity],
    item.event,
    item.operator,
    item.date,
    item.status
  ])

  const csv = [headers, ...rows]
    .map(row => row.map(escapeField).join(';'))
    .join('\r\n')

  const blob = new Blob(
    ['\uFEFF', csv],
    { type: 'text/csv;charset=utf-8;' }
  )

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = 'accessflow-relatorio-auditoria-demo.csv'

  document.body.appendChild(link)
  link.click()
  link.remove()

  setTimeout(() => URL.revokeObjectURL(url), 1000)
}