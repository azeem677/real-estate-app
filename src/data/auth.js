const AUTH_SESSION_KEY = 'estatehub-authenticated'

export function isAuthenticated() {
  return window.sessionStorage.getItem(AUTH_SESSION_KEY) === 'true'
}

export function startSession() {
  window.sessionStorage.setItem(AUTH_SESSION_KEY, 'true')
}
