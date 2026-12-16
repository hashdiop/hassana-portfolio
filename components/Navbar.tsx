'use client'

import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useLang } from '@/context/LangContext'
import { useTheme } from '@/context/ThemeContext'
import ChdMark from '@/components/ChdMark'

const LINKS = [
  { href: '#about',    fr: 'À propos',    en: 'About'    },
  { href: '#services', fr: 'Services',    en: 'Services' },
  { href: '#skills',   fr: 'Compétences', en: 'Skills'   },
  { href: '#projects', fr: 'Projets',     en: 'Projects' },
]

const STYLES = `
.nav-shell { position: fixed; top: 14px; left: 0; right: 0; z-index: 100; display: flex; justify-content: center; padding: 0 14px; pointer-events: none; }
.nav-pill {
  pointer-events: auto; display: flex; align-items: center; gap: 4px;
  padding: 6px; border-radius: 999px;
  background: var(--glass); border: 1px solid var(--line);
  backdrop-filter: blur(16px) saturate(1.4); -webkit-backdrop-filter: blur(16px) saturate(1.4);
  transition: box-shadow .3s, border-color .3s;
}
.nav-pill.scrolled { border-color: var(--line-2); box-shadow: var(--shadow); }
.nav-logo { display: flex; align-items: center; gap: 8px; padding: 0 12px 0 8px; height: 36px; font-weight: 600; letter-spacing: .02em; }
.nav-link { height: 36px; padding: 0 14px; display: inline-flex; align-items: center; border-radius: 999px; font-size: 14px; color: var(--text-2); transition: color .2s, background .2s; }
.nav-link:hover { color: var(--text); background: var(--hover); }
.nav-cta { height: 36px; padding: 0 16px; display: inline-flex; align-items: center; border-radius: 999px; font-size: 14px; font-weight: 500; background: var(--accent); color: var(--on-accent); transition: background .2s; }
.nav-cta:hover { background: var(--accent-hover); }
.nav-sep { width: 1px; height: 20px; background: var(--line-2); margin: 0 4px; }
.nav-icon { width: 36px; height: 36px; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; color: var(--text-2); transition: color .2s, background .2s; }
.nav-icon:hover { color: var(--text); background: var(--hover); }
.nav-lang { display: flex; padding: 3px; border-radius: 999px; background: var(--hover); }
.nav-lang button { height: 30px; padding: 0 10px; border-radius: 999px; font-size: 12px; font-weight: 500; color: var(--text-3); transition: color .2s, background .2s; }
.nav-lang button.on { background: var(--tile-2); color: var(--text); }
.nav-desktop { display: flex; align-items: center; gap: 2px; }
.nav-burger { display: none; }
.nav-sheet {
  pointer-events: auto; position: absolute; top: 60px; left: 14px; right: 14px;
  display: flex; flex-direction: column; gap: 4px; padding: 8px; border-radius: 22px;
  background: var(--glass-2); border: 1px solid var(--line-2); box-shadow: var(--shadow);
  backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
  animation: sheet-in .25s cubic-bezier(.16,1,.3,1);
}
.nav-sheet a { padding: 14px 16px; border-radius: 14px; font-size: 16px; }
.nav-sheet a:hover { background: var(--hover); }
@keyframes sheet-in { from { opacity: 0; transform: translateY(-8px); } }
@media (max-width: 820px) {
  .nav-desktop { display: none; }
  .nav-burger { display: inline-flex; }
  .nav-pill { width: 100%; justify-content: space-between; }
}
`

export default function Navbar() {
  const { lang, setLang } = useLang()
  const { mode, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const langToggle = (
    <div className="nav-lang" role="group" aria-label="Langue">
      {(['fr', 'en'] as const).map(l => (
        <button key={l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)} aria-pressed={lang === l}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )

  const toLight = mode === 'dark'
  const themeLabel = lang === 'fr'
    ? (toLight ? 'Passer en mode clair' : 'Passer en mode sombre')
    : (toLight ? 'Switch to light mode' : 'Switch to dark mode')
  const themeBtn = (
    <button className="nav-icon" onClick={toggle} aria-label={themeLabel} title={themeLabel}>
      {toLight ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  )

  return (
    <header className="nav-shell">
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      <nav className={`nav-pill ${scrolled ? 'scrolled' : ''}`}>
        <a href="#hero" className="nav-logo" onClick={go('#hero')} aria-label="CHD — haut de page">
          <ChdMark size={22} /> CHD
        </a>

        <div className="nav-desktop">
          {LINKS.map(l => (
            <a key={l.href} href={l.href} className="nav-link" onClick={go(l.href)}>{l[lang]}</a>
          ))}
          <span className="nav-sep" />
          {langToggle}
          {themeBtn}
          <a href="#contact" className="nav-cta" onClick={go('#contact')}>Contact</a>
        </div>

        <div className="nav-burger" style={{ alignItems: 'center', gap: 4 }}>
          {langToggle}
          {themeBtn}
          <button className="nav-icon" onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="nav-sheet">
          {LINKS.map(l => (
            <a key={l.href} href={l.href} onClick={go(l.href)}>{l[lang]}</a>
          ))}
          <a href="#contact" onClick={go('#contact')} style={{ color: 'var(--accent)' }}>Contact</a>
        </div>
      )}
    </header>
  )
}
