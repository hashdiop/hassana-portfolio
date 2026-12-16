'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Retour en haut"
      tabIndex={visible ? 0 : -1}
      style={{
        position: 'fixed', bottom: 24, right: 24, zIndex: 90,
        width: 46, height: 46, borderRadius: '50%',
        background: 'var(--tile-2)', border: '1px solid var(--line-2)', color: 'var(--text)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(12px)',
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity .3s, transform .3s, background .2s',
      }}
    >
      <ArrowUp size={18} />
    </button>
  )
}
