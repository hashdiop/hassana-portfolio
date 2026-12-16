'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { useLang } from '@/context/LangContext'
import { PROJECTS, Project } from '@/lib/data'
import { motion } from 'motion/react'
import { Grid, SectionHead, tileVariants, tileHover } from '@/components/Motion'

const GitHubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
  </svg>
)

const STYLES = `
.proj { display: flex; flex-direction: column; gap: 16px; }
.proj-shot { position: relative; border-radius: 14px; overflow: hidden; background: var(--tile-2); border: 1px solid var(--line); aspect-ratio: 16/10; }
.proj.big .proj-shot { aspect-ratio: 16/10; }
.proj.big .t-title { font-size: 26px; }
.proj.big .chips { margin-top: auto; }
.proj.wide .proj-shot { aspect-ratio: 16/7; }
@media (max-width: 560px) { .proj.wide .proj-shot { aspect-ratio: 16/10; } }
.proj-shot img { transition: transform .6s cubic-bezier(.16,1,.3,1); }
.proj:hover .proj-shot img { transform: scale(1.03); }
.proj-bar { position: absolute; top: 0; left: 0; right: 0; height: 26px; display: flex; align-items: center; gap: 5px; padding: 0 10px; background: var(--hover); }
.proj-bar i { width: 7px; height: 7px; border-radius: 50%; background: var(--line-2); }
.proj-mock { position: absolute; inset: 26px 0 0; display: flex; align-items: center; justify-content: center; font-size: 64px; font-weight: 700; letter-spacing: -.04em; }
.proj-links { display: flex; flex-wrap: wrap; gap: 8px; }
`

function Shot({ p }: { p: Project }) {
  return (
    <div className="proj-shot" style={{ background: `linear-gradient(135deg, ${p.color}26, ${p.color}08)` }}>
      {p.image ? (
        <Image src={p.image} alt={p.title} fill sizes="(max-width: 900px) 100vw, 560px" style={{ objectFit: 'cover', objectPosition: 'top' }} />
      ) : (
        <>
          <div className="proj-bar"><i /><i /><i /></div>
          <div className="proj-mock" style={{ color: p.color }}>{p.title.split(' ').map(w => w[0]).join('').slice(0, 2)}</div>
        </>
      )}
    </div>
  )
}

const hasLink = (url: string) => url && url !== '#'

export default function Projects() {
  const { lang } = useLang()
  const fr = lang === 'fr'
  // Projet phare d'abord, puis ceux qui ont un site en ligne
  const score = (p: Project) => (p.featured ? 2 : 0) + (hasLink(p.live) ? 1 : 0)
  const sorted = [...PROJECTS].sort((a, b) => score(b) - score(a))

  return (
    <section id="projects" className="wrap section">
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      <SectionHead title={fr ? 'Projets' : 'Projects'} num="04" />

      <Grid>
        {sorted.map((p, i) => {
          const big = !!p.featured
          // 1er = grande tuile, 2e = tuile large, les autres = tuiles simples
          const wide = !big && i === 1
          const span = big ? 'c2 r2 big' : wide ? 'c2 wide' : ''
          return (
            <motion.article key={p.id} variants={tileVariants} whileHover={tileHover} className={`tile hover proj ${span}`}>
              <Shot p={p} />
              <div>
                {big && <p className="eyebrow" style={{ color: 'var(--accent-text)', marginBottom: 6 }}>{fr ? 'Projet phare' : 'Featured'}</p>}
                <h3 className="t-title">{p.title}</h3>
                <p className="body-text" style={{ marginTop: 6 }}>{fr ? p.descFr : p.descEn}</p>
              </div>
              <div className="chips">
                {p.tags.map(tag => <span key={tag} className="chip">{tag}</span>)}
              </div>
              {(hasLink(p.live) || hasLink(p.github)) && (
                <div className="proj-links">
                  {hasLink(p.live) && (
                    <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                      {fr ? 'Voir le site' : 'Live site'} <ArrowUpRight size={14} />
                    </a>
                  )}
                  {hasLink(p.github) && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                      <GitHubIcon /> Code
                    </a>
                  )}
                </div>
              )}
            </motion.article>
          )
        })}
      </Grid>
    </section>
  )
}
