'use client'

import { Monitor, Server, ShoppingCart, LayoutDashboard } from 'lucide-react'
import { useLang } from '@/context/LangContext'
import { SERVICES, PROCESS } from '@/lib/data'
import { TKey } from '@/lib/i18n'
import { motion } from 'motion/react'
import { Grid, SectionHead, tileVariants, tileHover } from '@/components/Motion'

const ICONS = { Monitor, Server, ShoppingCart, LayoutDashboard }
// Taille de chaque tuile service dans la grille (dans l'ordre de SERVICES)
const SPANS = ['c2', '', '', 'c3']

export default function Services() {
  const { lang, t } = useLang()
  const fr = lang === 'fr'

  return (
    <section id="services" className="wrap section">
      <SectionHead title={fr ? 'Ce que je construis' : 'What I build'} num="02" />

      <Grid>
        {SERVICES.map((s, i) => {
          const Icon = ICONS[s.icon]
          return (
            <motion.div key={s.id} variants={tileVariants} whileHover={tileHover} className={`tile hover ${SPANS[i]}`} style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 220 }}>
              <span style={{ width: 42, height: 42, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--accent-bg)', color: 'var(--accent-text)' }}>
                <Icon size={20} />
              </span>
              <p className="t-title">{t(s.titleKey as TKey)}</p>
              <p className="body-text" style={{ flex: 1 }}>{t(s.descKey as TKey)}</p>
              <div className="chips">
                {s.tags.map(tag => <span key={tag} className="chip">{tag}</span>)}
              </div>
            </motion.div>
          )
        })}

        {/* Méthode */}
        <motion.div variants={tileVariants} className="tile accent" style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 220 }}>
          <p className="eyebrow">{fr ? 'Ma méthode' : 'How I work'}</p>
          <ol style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14, flex: 1, justifyContent: 'center' }}>
            {PROCESS.map((p, i) => (
              <motion.li
                key={p.step}
                style={{ display: 'flex', alignItems: 'center', gap: 12 }}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
              >
                <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--accent)', color: 'var(--on-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600, flexShrink: 0 }}>
                  {p.step}
                </span>
                <span style={{ fontWeight: 600, fontSize: 16 }}>{t(p.titleKey as TKey)}</span>
              </motion.li>
            ))}
          </ol>
          <p className="muted" style={{ fontSize: 14 }}>
            {fr ? 'Du brief à la mise en ligne, en toute transparence.' : 'From brief to launch, fully transparent.'}
          </p>
        </motion.div>
      </Grid>
    </section>
  )
}
