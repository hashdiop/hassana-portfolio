'use client'

import { ShieldCheck, Terminal } from 'lucide-react'
import { useLang } from '@/context/LangContext'
import { CERTIFICATIONS } from '@/lib/data'

const CERT_ICONS = { Shield: ShieldCheck, Terminal }

export default function About() {
  const { lang } = useLang()
  const fr = lang === 'fr'

  const stats = [
    { v: '3+',   l: fr ? "ans d'expérience" : 'years of experience' },
    { v: '10+',  l: fr ? 'projets livrés'   : 'projects delivered'  },
    { v: '100%', l: fr ? 'code livré'       : 'code delivered'      },
  ]

  return (
    <section id="about" className="wrap section">
      <div className="section-head reveal">
        <h2>{fr ? 'À propos' : 'About'}</h2>
        <p>01</p>
      </div>

      <div className="bento">
        <div className="tile c2 r2 reveal" style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 32 }}>
          <p className="eyebrow">{fr ? 'Qui suis-je' : 'Who I am'}</p>
          <p style={{ fontSize: 19, lineHeight: 1.5, letterSpacing: '-.01em' }}>
            {fr
              ? 'Développeur MERN Fullstack basé à Dakar, je transforme des idées en produits web performants et maintenables.'
              : 'MERN Fullstack developer based in Dakar, I turn ideas into robust and maintainable web products.'}
          </p>
          <p className="muted">
            {fr
              ? "Ma formation en mathématiques et informatique me donne une lecture systémique des problèmes. Je ne code pas seulement une feature : je comprends pourquoi elle doit fonctionner ainsi et comment elle s'intègre dans l'ensemble (architecture, sécurité des APIs, logique algorithmique)."
              : "My background in mathematics and computer science gives me a systemic view of problems. I don't just code a feature: I understand why it should work that way and how it fits into the whole (architecture, API security, algorithmic logic)."}
          </p>
        </div>

        {CERTIFICATIONS.map(c => {
          const Icon = CERT_ICONS[c.icon]
          return (
            <div key={c.id} className="tile hover reveal" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20, minHeight: 170 }}>
              <span style={{ width: 42, height: 42, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${c.color}1f`, color: c.color }}>
                <Icon size={20} />
              </span>
              <div>
                <p className="eyebrow">{fr ? 'Certification' : 'Certification'}</p>
                <p style={{ fontWeight: 600, marginTop: 4, lineHeight: 1.3 }}>{fr ? c.titleFr : c.titleEn}</p>
                <p className="muted" style={{ fontSize: 13, marginTop: 2 }}>{c.issuer}</p>
              </div>
            </div>
          )
        })}

        <div className="tile c2 reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 12 }}>
          {stats.map(s => (
            <div key={s.v}>
              <p style={{ fontSize: 'clamp(28px,3.4vw,38px)', fontWeight: 600, letterSpacing: '-.03em', color: 'var(--accent)' }}>{s.v}</p>
              <p className="muted" style={{ fontSize: 13 }}>{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
