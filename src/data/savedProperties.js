import { useSyncExternalStore } from 'react'

const storageKey = 'estatehub-saved-properties'
const listeners = new Set()
let savedProperties

function getSavedProperties() {
  if (savedProperties) return savedProperties

  try {
    const stored = window.localStorage.getItem(storageKey)
    const parsed = stored ? JSON.parse(stored) : []
    savedProperties = Array.isArray(parsed)
      ? parsed.filter((property) => property && typeof property.id === 'string')
      : []
  } catch (error) {
    console.error('Unable to read saved properties from browser storage.', error)
    savedProperties = []
  }

  return savedProperties
}

function notifySubscribers() {
  listeners.forEach((listener) => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  const handleStorage = (event) => {
    if (event.key !== storageKey && event.key !== null) return

    savedProperties = undefined
    notifySubscribers()
  }

  window.addEventListener('storage', handleStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', handleStorage)
  }
}

export function useSavedProperties() {
  return useSyncExternalStore(subscribe, getSavedProperties, () => [])
}

export function toggleSavedProperty(property) {
  const current = getSavedProperties()
  const isSaved = current.some((savedProperty) => savedProperty.id === property.id)
  const updated = isSaved
    ? current.filter((savedProperty) => savedProperty.id !== property.id)
    : [...current, property]

  try {
    window.localStorage.setItem(storageKey, JSON.stringify(updated))
  } catch (error) {
    console.error('Unable to save property to browser storage.', error)
    throw error
  }

  savedProperties = updated
  notifySubscribers()
  return !isSaved
}
