const STORAGE_KEY = 'accessflow-history'

function createDemoHistory() {
  const now = Date.now()

  return [
    {
      id: 'demo-1',
      type: 'trip',
      title: 'Centro - Conjunto Ceará',
      description: 'Vale-Transporte · NFC',
      amount: 540,
      date: new Date(now - 3600000).toISOString(),
      pending: true
    },
    {
      id: 'demo-2',
      type: 'trip',
      title: 'Parangaba - Unifor',
      description: 'Passe Livre · NFC',
      amount: 0,
      date: new Date(now - 7200000).toISOString()
    },
    {
      id: 'demo-3',
      type: 'trip',
      title: 'Unifor - Parangaba',
      description: 'Passe Livre · NFC',
      amount: 0,
      date: new Date(now - 86400000).toISOString()
    },
    {
      id: 'demo-4',
      type: 'recharge',
      title: 'Recarga por Pix',
      description: 'Bilhete Único',
      amount: 5000,
      date: new Date(now - 90000000).toISOString()
    },
    {
      id: 'demo-5',
      type: 'trip',
      title: 'Parangaba - Unifor',
      description: 'Passagem avulsa · QR Code',
      amount: 540,
      date: new Date(now - 172800000).toISOString()
    }
  ]
}

export function getHistory() {
  const stored = localStorage.getItem(STORAGE_KEY)

  if (stored) {
    try {
      const history = JSON.parse(stored)

      if (Array.isArray(history)) {
        return history
      }
    } catch {
      return createDemoHistory()
    }
  }

  return createDemoHistory()
}

export function registerMovement(movement) {
  const history = getHistory()

  const newMovement = {
    ...movement,
    id: crypto.randomUUID(),
    date: new Date().toISOString()
  }

  const updatedHistory = [newMovement, ...history]

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedHistory)
  )

  return newMovement
}