'use client'

import { createContext, useContext, useState, useEffect, useSyncExternalStore, ReactNode } from 'react'

export type ThemeName = 'jade' | 'cobalt' | 'amber' | 'coral' | 'violet'

export const THEMES: Record<ThemeName, { label: string; accent: string; hover: string; rgb: string }> = {
  jade:    { label: 'Jade',      accent: '#10b981', hover: '#059669', rgb: '16,185,129'  },
  cobalt:  { label: 'Cobalt',    accent: '#3b82f6', hover: '#2563eb', rgb: '59,130,246'  },
  amber:   { label: 'Ambre',     accent: '#d97706', hover: '#b45309', rgb: '217,119,6'   },
  coral:   { label: 'Corail',    accent: '#f97316', hover: '#ea580c', rgb: '249,115,22'  },
  violet:  { label: 'Améthyste', accent: '#8b5cf6', hover: '#7c3aed', rgb: '139,92,246'  },
}

const KEY = 'chd-accent'

export function apply(name: ThemeName) {
  const { accent, hover, rgb } = THEMES[name]
  const r = document.documentElement
  r.style.setProperty('--accent',        accent)
  r.style.setProperty('--accent-hover',  hover)
  r.style.setProperty('--accent-rgb',    rgb)
  r.style.setProperty('--accent-bg',     `rgba(${rgb},.08)`)
  r.style.setProperty('--accent-border', `rgba(${rgb},.22)`)
  r.style.setProperty('--accent-strong', `rgba(${rgb},.35)`)
  r.style.setProperty('--accent-grid',   `rgba(${rgb},.025)`)
}

interface Ctx {
  theme: ThemeName
  setTheme: (t: ThemeName) => void
  needsPick: boolean          // true on first visit
  showPicker: boolean         // navbar-triggered
  openPicker: () => void
  closePicker: () => void
}

const AccentContext = createContext<Ctx>({
  theme: 'jade', setTheme: () => {}, needsPick: false,
  showPicker: false, openPicker: () => {}, closePicker: () => {},
})

// Saved theme from localStorage: undefined on the server / during hydration,
// null when nothing valid is saved (first visit).
const subscribeNoop = () => () => {}
const readSaved = (): ThemeName | null => {
  const saved = localStorage.getItem(KEY) as ThemeName | null
  return saved && THEMES[saved] ? saved : null
}
const readSavedOnServer = (): ThemeName | null | undefined => undefined

export function AccentProvider({ children }: { children: ReactNode }) {
  const saved = useSyncExternalStore<ThemeName | null | undefined>(subscribeNoop, readSaved, readSavedOnServer)
  const [picked, setPicked]         = useState<ThemeName | null>(null)
  const [showPicker, setShowPicker] = useState(false)

  const theme: ThemeName = picked ?? saved ?? 'jade'
  const needsPick        = saved === null && picked === null

  useEffect(() => {
    if (saved !== undefined) apply(theme)
  }, [saved, theme])

  const setTheme = (t: ThemeName) => {
    localStorage.setItem(KEY, t)
    if (needsPick) {
      // First visit — apply without reload
      setPicked(t)
    } else {
      // Post-load change — reload for full consistency
      window.location.reload()
    }
    setShowPicker(false)
  }

  return (
    <AccentContext.Provider value={{
      theme, setTheme, needsPick,
      showPicker,
      openPicker:  () => setShowPicker(true),
      closePicker: () => setShowPicker(false),
    }}>
      {children}
    </AccentContext.Provider>
  )
}

export const useAccent = () => useContext(AccentContext)
