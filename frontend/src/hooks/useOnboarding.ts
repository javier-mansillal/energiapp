import { useEffect, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import { api } from '@/lib/api'
import { setActiveHogarId } from '@/lib/activeHogar'

type OnboardingStatus = 'loading' | 'completed' | 'pending' | 'error'

// Tiempo mínimo que mostramos el spinner antes de resolver, para que el
// estado de carga no parpadee cuando el backend responde rápido o falla al instante.
const MIN_LOADING_MS = 1500

function afterMinDelay(minMs: number, startedAt: number, fn: () => void) {
  const wait = Math.max(0, minMs - (Date.now() - startedAt))
  setTimeout(fn, wait)
}

// Consulta si el usuario ya completó el onboarding (tiene al menos un hogar)
// y sincroniza el hogar activo desde la BD para la sesión actual.
// Recibe el usuario autenticado: sin sesión no consulta (el guard redirige a /login).
export function useOnboarding(user: User | null) {
  const userId = user?.id ?? null
  const [result, setResult] = useState<{
    userId: string | null
    status: OnboardingStatus
  }>({ userId: null, status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    // Sin sesión no tiene sentido consultar: el guard decide redirigir a /login.
    if (!userId) return

    let mounted = true
    const startedAt = Date.now()
    api
      .get<{ completed: boolean; hogarId?: string | null }>('/onboarding')
      .then((d) => {
        afterMinDelay(MIN_LOADING_MS, startedAt, () => {
          if (mounted) {
            // La BD es la fuente de verdad para el hogar activo del usuario:
            // sobrescribimos siempre el caché local para evitar que quede un
            // hogar de otra cuenta o un hogar eliminado.
            setActiveHogarId(d.completed ? (d.hogarId ?? null) : null)
            setResult({
              userId,
              status: d.completed ? 'completed' : 'pending',
            })
          }
        })
      })
      // Si la API falla (backend caído, red, etc.) no podemos confirmar el
      // estado del onboarding: lo marcamos como error para que la UI ofrezca
      // reintentar en vez de mandar al onboarding por error.
      .catch(() => {
        afterMinDelay(MIN_LOADING_MS, startedAt, () => {
          if (mounted) setResult({ userId, status: 'error' })
        })
      })
    return () => {
      mounted = false
    }
  }, [userId, attempt])

  const status: OnboardingStatus =
    !userId || result.userId !== userId ? 'loading' : result.status

  return {
    completed: status === 'completed',
    // Sin sesión no hay nada que cargar: el guard decide redirigir a /login.
    loading: status === 'loading' && userId !== null,
    error: status === 'error' && userId !== null,
    retry: () => {
      setResult({ userId: null, status: 'loading' })
      setAttempt((n) => n + 1)
    },
  }
}