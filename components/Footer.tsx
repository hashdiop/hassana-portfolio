'use client'

import { useLang } from '@/context/LangContext'
import ChdMark from '@/components/ChdMark'

export default function Footer() {
  const { lang } = useLang()
  return (
    <footer className="wrap" style={{ padding: '32px 20px 40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', borderTop: '1px solid var(--line)', paddingTop: 24, fontSize: 13, color: 'var(--text-3)' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }} suppressHydrationWarning>
          <ChdMark size={16} /> © {new Date().getFullYear()} Cheikh Hassana Diop · Dakar, Sénégal
        </span>
        <a href="#hero" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} style={{ color: 'var(--text-2)' }}>
          {lang === 'fr' ? 'Retour en haut ↑' : 'Back to top ↑'}
        </a>
      </div>
    </footer>
  )
}
