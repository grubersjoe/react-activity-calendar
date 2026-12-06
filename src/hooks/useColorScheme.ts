import { useSyncExternalStore } from 'react'
import type { ColorScheme } from '../types'

const query = '(prefers-color-scheme: dark)'

function subscribe(onChange: () => void) {
  const mediaQuery = window.matchMedia(query)
  mediaQuery.addEventListener('change', onChange)

  return () => {
    mediaQuery.removeEventListener('change', onChange)
  }
}

export function useColorScheme() {
  return useSyncExternalStore<ColorScheme>(
    subscribe,
    () => (window.matchMedia(query).matches ? 'dark' : 'light'),
    () => 'light',
  )
}
