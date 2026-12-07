const STORAGE_KEY = 'accessflow-preferences'

const defaultPreferences = {
  theme: 'light',
  lowBalanceAlerts: true
}

export function getPreferences() {
  try {
    const stored = JSON.parse(
      localStorage.getItem(STORAGE_KEY)
    )

    return {
      theme: stored?.theme === 'dark' ? 'dark' : 'light',
      lowBalanceAlerts:
        typeof stored?.lowBalanceAlerts === 'boolean'
          ? stored.lowBalanceAlerts
          : defaultPreferences.lowBalanceAlerts
    }
  } catch {
    return { ...defaultPreferences }
  }
}

export function savePreferences(preferences) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(preferences)
  )
}