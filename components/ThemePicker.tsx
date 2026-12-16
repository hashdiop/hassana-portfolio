'use client'

import { useEffect } from 'react'
import { Check, X } from 'lucide-react'
import { THEMES, ThemeName, useAccent, apply } from '@/context/AccentContext'
import { useLang } from '@/context/LangContext'

export default function ThemePicker() {
  const { theme, setTheme, showPicker, closePicker } = useAccent()
  const { lang } = useLang()
  const fr = lang === 'fr'

  const close = () => { apply(theme); closePicker() }

  useEffect(() => {
    if (!showPicker) return
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') { apply(theme); closePicker() } }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [showPicker, closePicker, theme])

  if (!showPicker) return null

  return (
    <div
      role="dialog" aria-modal="true" aria-label={fr ? 'Couleur du site' : 'Site color'}
      onClick={close}
      style={{ position: 'fixed', inset: 0, zIndex: 300, background: 'rgba(5,5,7,.6)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
    >
      <div className="tile" onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: 440, padding: 24, boxShadow: '0 30px 80px rgba(0,0,0,.5)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
          <p className="t-title">{fr ? 'Couleur du site' : 'Site color'}</p>
          <button onClick={close} aria-label={fr ? 'Fermer' : 'Close'} className="muted" style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 999 }}>
            <X size={18} />
          </button>
        </div>
        <p className="muted" style={{ fontSize: 13, marginBottom: 18 }}>
          {fr ? 'Survolez pour prévisualiser, cliquez pour choisir.' : 'Hover to preview, click to choose.'}
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0,1fr))', gap: 8 }}>
          {(Object.entries(THEMES) as [ThemeName, typeof THEMES[ThemeName]][]).map(([key, t]) => {
            const active = theme === key
            return (
              <button
                key={key}
                onClick={() => setTheme(key)}
                onMouseEnter={() => apply(key)}
                onMouseLeave={() => apply(theme)}
                onFocus={() => apply(key)}
                onBlur={() => apply(theme)}
                aria-pressed={active}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '12px 4px', borderRadius: 14, border: `1px solid ${active ? t.accent : 'var(--line)'}`, background: active ? `rgba(${t.rgb},.08)` : 'var(--tile-2)' }}
              >
                <span style={{ width: 34, height: 34, borderRadius: '50%', background: t.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0a0a0a' }}>
                  {active && <Check size={16} />}
                </span>
                <span style={{ fontSize: 12, color: active ? 'var(--text)' : 'var(--text-2)' }}>{t.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
