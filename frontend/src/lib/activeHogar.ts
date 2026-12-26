// Hogar activo/seleccionado. Se guarda en localStorage como caché local
// sincronizado con la BD (Usuario.hogarActivoId) para persistir entre páginas.
const KEY = 'energiapp-active-hogar'
const USER_KEY = 'energiapp-active-user'
const LEGACY_DRAFT_KEY = 'energiapp-onboarding-draft'

export function getActiveHogarId(): string | null {
  return localStorage.getItem(KEY)
}

export function setActiveHogarId(id: string | null) {
  if (id) localStorage.setItem(KEY, id)
  else localStorage.removeItem(KEY)
}

export function clearSessionCache() {
  localStorage.removeItem(KEY)
  localStorage.removeItem(USER_KEY)
  localStorage.removeItem(LEGACY_DRAFT_KEY)
}

// Evita que datos cacheados en localStorage se reutilicen entre cuentas distintas.
// Si cambia el usuario autenticado (o no hay sesión), limpia el caché local.
export function syncSessionCacheUser(userId: string | null) {
  if (!userId) {
    clearSessionCache()
    return
  }
  const previousUserId = localStorage.getItem(USER_KEY)
  if (previousUserId !== userId) {
    localStorage.removeItem(KEY)
    localStorage.removeItem(LEGACY_DRAFT_KEY)
  }
  localStorage.setItem(USER_KEY, userId)
}