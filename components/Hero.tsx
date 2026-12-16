'use client'

import { useSyncExternalStore } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Download, MapPin } from 'lucide-react'
import { useLang } from '@/context/LangContext'
import { MARQUEE_STACK } from '@/lib/tech'
import TechIcon from '@/components/TechIcon'

// Heure de Dakar, mise à jour chaque minute (rien côté serveur)
const subscribeClock = (cb: () => void) => {
  const id = setInterval(cb, 15_000)
  return () => clearInterval(id)
}
const dakarTime = () =>
  new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Dakar' }).format(new Date())
const noTime = () => '--:--'

const STYLES = `
.hero-intro { display: flex; flex-direction: column; justify-content: space-between; gap: 28px; min-height: 380px; padding: 32px; }
.hero-name { font-size: clamp(40px, 5.6vw, 68px); font-weight: 600; line-height: .98; letter-spacing: -.045em; }
.hero-name span { color: var(--accent); }
.hero-sub { font-size: 16.5px; color: var(--text-2); max-width: 46ch; margin-top: 18px; }
.hero-ctas { display: flex; flex-wrap: wrap; gap: 10px; }
.hero-photo { min-height: 380px; }
.hero-photo img { transition: transform .6s cubic-bezier(.16,1,.3,1); }
.hero-photo:hover img { transform: scale(1.04); }
.hero-photo-tag { position: absolute; left: 14px; bottom: 14px; right: 14px; display: flex; align-items: center; gap: 8px; padding: 10px 14px; border-radius: 14px; background: var(--glass); color: var(--text); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); font-size: 13px; }
.hero-small { display: flex; flex-direction: column; justify-content: space-between; gap: 14px; min-height: 183px; }
.hero-clock { font-family: var(--mono); font-size: 34px; font-weight: 500; letter-spacing: -.02em; }
.cv-tile { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.cv-tile .ic { width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: var(--accent-bg); color: var(--accent); transition: background .2s, color .2s; }
.cv-tile:hover .ic { background: var(--accent); color: var(--on-accent); }
@media (max-width: 900px) { .hero-intro, .hero-photo { min-height: 0; } .hero-photo { aspect-ratio: 4/5; } }
@media (max-width: 560px) { .hero-intro { padding: 24px; } .hero-photo { aspect-ratio: 1/1; } }
`

export default function Hero() {
  const { lang } = useLang()
  const time = useSyncExternalStore(subscribeClock, dakarTime, noTime)
  const fr = lang === 'fr'

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="wrap" style={{ paddingTop: 92 }}>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      <div className="bento">
        {/* Intro */}
        <div className="tile c2 r2 hero-intro reveal">
          <div>
            <p className="eyebrow">{fr ? 'Développeur MERN Fullstack' : 'MERN Fullstack Developer'}</p>
            <h1 className="hero-name" style={{ marginTop: 16 }}>
              Cheikh Hassana <span>Diop.</span>
            </h1>
            <p className="hero-sub">
              {fr
                ? "Je conçois et développe des applications web complètes, du backend Node.js à l'interface React, avec MongoDB au cœur."
                : 'I design and build complete web applications, from Node.js backend to React interface, with MongoDB at the core.'}
            </p>
          </div>
          <div className="hero-ctas">
            <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
              {fr ? 'Voir mes projets' : 'View projects'} <ArrowUpRight size={16} />
            </button>
            <button className="btn btn-ghost" onClick={() => scrollTo('contact')}>
              {fr ? 'Me contacter' : 'Contact me'}
            </button>
          </div>
        </div>

        {/* Photo */}
        <div className="tile flush r2 hero-photo reveal">
          <Image
            src="/photo2.jpeg"
            alt="Cheikh Hassana Diop"
            fill
            sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 280px"
            fetchPriority="high"
            loading="eager"
            style={{ objectFit: 'cover', objectPosition: 'center top' }}
          />
          <div className="hero-photo-tag">
            <MapPin size={14} style={{ color: 'var(--accent)' }} /> Dakar, Sénégal
          </div>
        </div>

        {/* Disponibilité */}
        <div className="tile accent hero-small reveal">
          <span className="dot" style={{ background: 'var(--on-accent)' }} />
          <div>
            <p className="t-title">{fr ? 'Disponible' : 'Available'}</p>
            <p className="muted" style={{ fontSize: 14 }}>
              {fr ? 'pour des missions freelance' : 'for freelance work'}
            </p>
          </div>
        </div>

        {/* Heure locale */}
        <div className="tile hero-small reveal">
          <p className="eyebrow">{fr ? 'Heure à Dakar' : 'Time in Dakar'}</p>
          <div>
            <p className="hero-clock" suppressHydrationWarning>{time}</p>
            <p className="muted" style={{ fontSize: 13 }}>GMT+0 · {fr ? 'je réponds sous 24 h' : 'reply within 24h'}</p>
          </div>
        </div>

        {/* Stack */}
        <div className="tile c3 reveal" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <p className="eyebrow">{fr ? 'Ma stack' : 'My stack'}</p>
          <div className="marquee">
            <div className="marquee-track">
              {[...MARQUEE_STACK, ...MARQUEE_STACK].map((name, i) => (
                <span key={`${name}-${i}`} className="chip" aria-hidden={i >= MARQUEE_STACK.length}>
                  <TechIcon name={name} /> {name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* CV */}
        <a href="/CV_HassanaDiop.pdf" download className="tile hover cv-tile reveal">
          <div>
            <p className="eyebrow">CV</p>
            <p className="t-title" style={{ marginTop: 6 }}>{fr ? 'Télécharger' : 'Download'}</p>
          </div>
          <span className="ic"><Download size={18} /></span>
        </a>
      </div>
    </section>
  )
}
