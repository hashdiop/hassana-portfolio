'use client'

import { Monitor, Server, ShoppingCart, LayoutDashboard } from 'lucide-react'
import { useLang } from '@/context/LangContext'
import { SERVICES, PROCESS } from '@/lib/data'
import { TKey } from '@/lib/i18n'

const ICONS = { Monitor, Server, ShoppingCart, LayoutDashboard }
// Taille de chaque tuile service dans la grille (dans l'ordre de SERVICES)
const SPANS = ['c2', '', '', 'c3']

export default function Services() {
  const { lang, t } = useLang()
  const fr = lang === 'fr'

  return (
    <section id="services" className="wrap section">
      <div className="section-head reveal">
        <h2>{fr ? 'Ce que je construis' : 'What I build'}</h2>
        <p>02</p>
      </div>

      <div className="bento">
        {SERVICES.map((s, i) => {
          const Icon = ICONS[s.icon]
          return (
            <div key={s.id} className={`tile hover reveal ${SPANS[i]}`} style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 220 }}>
              <span style={{ width: 42, height: 42, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--accent-bg)', color: 'var(--accent)' }}>
                <Icon size={20} />
              </span>
              <p className="t-title">{t(s.titleKey as TKey)}</p>
              <p className="muted" style={{ fontSize: 14, flex: 1 }}>{t(s.descKey as TKey)}</p>
              <div className="chips">
                {s.tags.map(tag => <span key={tag} className="chip">{tag}</span>)}
              </div>
            </div>
          )
        })}

        {/* Méthode */}
        <div className="tile accent reveal" style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 220 }}>
          <p className="eyebrow">{fr ? 'Ma méthode' : 'How I work'}</p>
          <ol style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, flex: 1, justifyContent: 'center' }}>
            {PROCESS.map(p => (
              <li key={p.step} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--on-accent)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600, flexShrink: 0 }}>
                  {p.step}
                </span>
                <span style={{ fontWeight: 600, fontSize: 16 }}>{t(p.titleKey as TKey)}</span>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ fontSize: 13 }}>
            {fr ? 'Du brief à la mise en ligne, en toute transparence.' : 'From brief to launch, fully transparent.'}
          </p>
        </div>
      </div>
    </section>
  )
}
