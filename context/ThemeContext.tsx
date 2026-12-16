'use client'

import { createContext, useContext, useSyncExternalStore, ReactNode } from 'react'
import { Mode, THEME_KEY } from '@/lib/theme'

// La source de vérité est l'attribut data-theme de <html>
const subscribe = (cb: () => void) => {
  const obs = new MutationObserver(cb)
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => obs.disconnect()
}
const getMode = (): Mode => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
const getServerMode = (): Mode => 'dark'

interface Ctx { mode: Mode; toggle: () => void }

const ThemeContext = createContext<Ctx>({ mode: 'dark', toggle: () => {} })

export function ThemeProvider({ children }: { children: ReactNode }) {
  const mode = useSyncExternalStore(subscribe, getMode, getServerMode)

  const toggle = () => {
    const next: Mode = getMode() === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem(THEME_KEY, next) } catch {}
  }

  return <ThemeContext.Provider value={{ mode, toggle }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
