export const managerIndicators = [
  {
    label: 'Eventos de segurança',
    value: '1.284',
    description: '7 dias'
  },
  {
    label: 'Casos suspeitos',
    value: '2',
    description: 'aguardando revisão'
  },
  {
    label: 'Tokens repetidos rejeitados',
    value: '37',
    description: 'reuso bloqueado'
  },
  {
    label: 'Bloqueios remotos',
    value: '96',
    description: 'pelos próprios usuários'
  }
]

export const auditEvents = [
  {
    id: 'AF-2026-001',
    severity: 'high',
    type: 'credential',
    event: 'Mesma credencial em Messejana e na Barra do Ceará em 6 min',
    operator: 'Operadora A',
    date: 'hoje, 07:08',
    daysAgo: 0,
    status: 'Aguardando revisão',
    description: 'Identificação de utilizações da mesma credencial em locais distintos durante um intervalo reduzido.'
  },
  {
    id: 'AF-2026-002',
    severity: 'high',
    type: 'token',
    event: 'Token repetido rejeitado 4 vezes no mesmo validador',
    operator: 'Operadora B',
    date: 'hoje, 06:51',
    daysAgo: 0,
    status: 'Aguardando revisão',
    description: 'Registro demonstrativo de tentativas repetidas de utilização de um token já rejeitado.'
  },
  {
    id: 'AF-2026-003',
    severity: 'medium',
    type: 'sync',
    event: 'Validador sem sincronizar há 26 h',
    operator: 'Operadora C',
    date: 'ontem, 22:10',
    daysAgo: 1,
    status: 'Em acompanhamento'
  },
  {
    id: 'AF-2026-004',
    severity: 'low',
    type: 'block',
    event: 'Bloqueio remoto pelo usuário · perda',
    operator: 'Operadora A',
    date: 'ontem, 18:20',
    daysAgo: 1,
    status: 'Registrado'
  },
  {
    id: 'AF-2026-005',
    severity: 'low',
    type: 'replacement',
    event: 'Pedido de 2ª via registrado',
    operator: 'Operadora A',
    date: 'hoje, 08:02',
    daysAgo: 0,
    status: 'Registrado'
  }
]

export const severityLabels = {
  high: 'Alta',
  medium: 'Média',
  low: 'Baixa'
}

export const eventTypes = [
  { id: 'all', label: 'Todos os eventos' },
  { id: 'credential', label: 'Credenciais suspeitas' },
  { id: 'token', label: 'Tokens repetidos' },
  { id: 'sync', label: 'Sincronização' },
  { id: 'block', label: 'Bloqueios remotos' },
  { id: 'replacement', label: 'Segunda via' }
]