const STORAGE_KEY = 'accessflow-registered-profiles'

const validProfiles = ['student', 'transport', 'ticket']

export function getRegisteredProfiles() {
  const stored = localStorage.getItem(STORAGE_KEY)

  if (!stored) {
    return []
  }

  try {
    const profiles = JSON.parse(stored)

    return Array.isArray(profiles)
      ? profiles.filter(profile => validProfiles.includes(profile))
      : []
  } catch {
    return []
  }
}

export function registerProfile(profileId) {
  if (!validProfiles.includes(profileId)) {
    return false
  }

  const profiles = getRegisteredProfiles()

  if (!profiles.includes(profileId)) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([...profiles, profileId])
    )
  }

  return true
}

export function isProfileRegistered(profileId) {
  return getRegisteredProfiles().includes(profileId)
}