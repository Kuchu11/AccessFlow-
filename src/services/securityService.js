const STORAGE_KEY = 'accessflow-security'

const validCards = ['student', 'transport', 'single', 'ticket']

const replaceableCards = ['student', 'transport', 'single']

function getSecurityData() {
  const stored = localStorage.getItem(STORAGE_KEY)

  try {
    const data = JSON.parse(stored)

    return {
      blocked: Array.isArray(data?.blocked) ? data.blocked : [],
      requests: Array.isArray(data?.requests) ? data.requests : []
    }
  } catch {
    return {
      blocked: [],
      requests: []
    }
  }
}

function saveSecurityData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function isCardBlocked(cardId) {
  return getSecurityData().blocked.includes(cardId)
}

export function blockCard(cardId) {
  if (!validCards.includes(cardId)) {
    return false
  }

  const data = getSecurityData()

  if (!data.blocked.includes(cardId)) {
    data.blocked.push(cardId)
    saveSecurityData(data)
  }

  return true
}

export function unblockCard(cardId) {
  if (!validCards.includes(cardId)) {
    return false
  }

  const data = getSecurityData()

  data.blocked = data.blocked.filter(id => id !== cardId)

  saveSecurityData(data)

  return true
}

export function getReplacementRequests() {
  return getSecurityData().requests
}

export function requestReplacement(cardId) {
  if (!replaceableCards.includes(cardId)) {
    return null
  }

  const data = getSecurityData()

  const existing = data.requests.find(
    request => request.cardId === cardId
  )

  if (existing) {
    return existing
  }

  const request = {
    id: `AF-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    cardId,
    status: 'Solicitada',
    date: new Date().toISOString()
  }

  data.requests.push(request)

  saveSecurityData(data)

  return request
}