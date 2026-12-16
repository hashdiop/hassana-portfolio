'use client'

import { Code2, Database, Wrench, ShieldCheck } from 'lucide-react'
import { useLang } from '@/context/LangContext'
import TechIcon from '@/components/TechIcon'
import { motion } from 'motion/react'
import { Grid, SectionHead, tileVariants, tileHover } from '@/components/Motion'

const CATS = [
  { icon: Code2,       fr: 'Frontend', en: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'TailwindCSS', 'Redux'] },
  { icon: Database,    fr: 'Backend',  en: 'Backend',  items: ['Node.js', 'Express', 'MongoDB', 'REST APIs', 'JWT'] },
  { icon: Wrench,      fr: 'Outils',   en: 'Tools',    items: ['Git', 'GitHub', 'Docker', 'Vercel'] },
  { icon: ShieldCheck, fr: 'Sécurité', en: 'Security', items: ['JWT', 'api-security', 'cyber-basics'] },
]

const LABELS: Record<string, { fr: string; en: string }> = {
  'api-security': { fr: 'Sécurité des APIs',          en: 'API security' },
  'cyber-basics': { fr: 'Bases en cybersécurité',     en: 'Cybersecurity basics' },
}

export default function Skills() {
  const { lang } = useLang()
  const fr = lang === 'fr'

  return (
    <section id="skills" className="wrap section">
      <SectionHead title={fr ? 'Compétences' : 'Skills'} num="03" />

      <Grid>
        {CATS.map(c => (
          <motion.div key={c.en} variants={tileVariants} whileHover={tileHover} className="tile hover" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--accent-bg)', color: 'var(--accent-text)' }}>
                <c.icon size={18} />
              </span>
              <p style={{ fontWeight: 600, fontSize: 16 }}>{c[lang]}</p>
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {c.items.map(item => (
                <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15, color: 'var(--text-2)' }}>
                  <TechIcon name={item} size={16} /> {LABELS[item]?.[lang] ?? item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </Grid>
    </section>
  )
}
