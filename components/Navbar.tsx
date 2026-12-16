'use client'

import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useLang } from '@/context/LangContext'
import { useTheme } from '@/context/ThemeContext'
import { motion, AnimatePresence } from 'motion/react'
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
.nav-lang button.on { color: var(--text); }
.nav-lang { isolation: isolate; }
.nav-desktop { isolation: isolate; }
.nav-desktop { display: flex; align-items: center; gap: 2px; }
.nav-burger { display: none; }
.nav-sheet {
  pointer-events: auto; position: absolute; top: 60px; left: 14px; right: 14px;
  display: flex; flex-direction: column; gap: 4px; padding: 8px; border-radius: 22px;
  background: var(--glass-2); border: 1px solid var(--line-2); box-shadow: var(--shadow);
  backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);

}
.nav-sheet a { padding: 14px 16px; border-radius: 14px; font-size: 16px; }
.nav-sheet a:hover { background: var(--hover); }
.nav-link { position: relative; }
.nav-link.active { color: var(--text); }
.nav-active { position: absolute; inset: 0; border-radius: 999px; background: var(--hover); z-index: -1; }
.nav-lang button { position: relative; }
.nav-lang-bg { position: absolute; inset: 0; border-radius: 999px; background: var(--tile-2); box-shadow: var(--tile-shadow); z-index: -1; }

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
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Section visible au milieu de l'écran → lien actif dans la navbar
  useEffect(() => {
    const ids = [...LINKS.map(l => l.href.slice(1)), 'contact']
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive('#' + e.target.id) }),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el) })
    const hero = document.getElementById('hero')
    const heroObs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive('') }, { rootMargin: '-45% 0px -50% 0px' })
    if (hero) heroObs.observe(hero)
    return () => { obs.disconnect(); heroObs.disconnect() }
  }, [])

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const langToggle = (id: string) => (
    <div className="nav-lang" role="group" aria-label="Langue">
      {(['fr', 'en'] as const).map(l => (
        <button key={l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)} aria-pressed={lang === l}>
          {lang === l && <motion.span layoutId={`lang-${id}`} className="nav-lang-bg" transition={{ type: 'spring', stiffness: 500, damping: 35 }} />}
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
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={mode}
          style={{ display: 'inline-flex' }}
          initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {toLight ? <Sun size={17} /> : <Moon size={17} />}
        </motion.span>
      </AnimatePresence>
    </button>
  )

  return (
    <header className="nav-shell">
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      <motion.nav
        className={`nav-pill ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <a href="#hero" className="nav-logo" onClick={go('#hero')} aria-label="CHD — haut de page">
          <ChdMark size={22} /> CHD
        </a>

        <div className="nav-desktop">
          {LINKS.map(l => (
            <a key={l.href} href={l.href} className={`nav-link ${active === l.href ? 'active' : ''}`} onClick={go(l.href)} aria-current={active === l.href ? 'true' : undefined}>
              {active === l.href && <motion.span layoutId="nav-active" className="nav-active" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              {l[lang]}
            </a>
          ))}
          <span className="nav-sep" />
          {langToggle('desk')}
          {themeBtn}
          <motion.a href="#contact" className="nav-cta" onClick={go('#contact')} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>Contact</motion.a>
        </div>

        <div className="nav-burger" style={{ alignItems: 'center', gap: 4 }}>
          {langToggle('mob')}
          {themeBtn}
          <button className="nav-icon" onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-sheet"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {[...LINKS, { href: '#contact', fr: 'Contact', en: 'Contact' }].map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={go(l.href)}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i }}
                style={l.href === '#contact' ? { color: 'var(--accent-text)' } : undefined}
              >
                {l[lang]}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
