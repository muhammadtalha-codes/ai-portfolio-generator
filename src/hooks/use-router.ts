import { useState, useCallback } from 'react'

export type Route =
  | { name: 'landing' }
  | { name: 'dashboard' }
  | { name: 'create' }
  | { name: 'edit'; id: string }
  | { name: 'view'; id: string }

export function useRouter() {
  const [route, setRoute] = useState<Route>({ name: 'landing' })

  const navigate = useCallback((r: Route) => {
    setRoute(r)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return { route, navigate }
}
