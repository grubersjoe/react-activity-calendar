import { useSyncExternalStore } from 'react'

function subscribe() {
  return () => {} // nop
}

export function useIsClient() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}
