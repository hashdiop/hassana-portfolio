'use client'

import { MotionConfig } from 'motion/react'
import ScrollToTop   from '@/components/ScrollToTop'
import Navbar        from '@/components/Navbar'
import Hero          from '@/components/Hero'
import About         from '@/components/About'
import Services      from '@/components/Services'
import Skills        from '@/components/Skills'
import Projects      from '@/components/Projects'
import Contact       from '@/components/Contact'
import Footer        from '@/components/Footer'

export default function Page() {
  return (
    <>
      {/* ── JSON-LD Structured Data ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([
          {
            '@context': 'https://schema.org',
            '@type':    'Person',
            name:       'Cheikh Hassana Diop',
            url:        'https://www.hashpro.tech',
            jobTitle:   'Développeur MERN Fullstack',
            sameAs: [
              'https://github.com/hashdiop',
              'https://www.linkedin.com/in/cheikh-hassana-diop-9a94b63a0',
            ],
            address: {
              '@type':         'PostalAddress',
              addressLocality: 'Dakar',
              addressCountry:  'SN',
            },
            knowsAbout: ['React', 'Node.js', 'MongoDB', 'Express', 'JavaScript', 'TypeScript'],
          },
          {
            '@context':   'https://schema.org',
            '@type':      'WebSite',
            name:         'CHD Dev',
            url:          'https://www.hashpro.tech',
            description:  'Portfolio de Cheikh Hassana Diop, développeur MERN Fullstack basé à Dakar.',
            inLanguage:   ['fr', 'en'],
            author: {
              '@type': 'Person',
              name:    'Cheikh Hassana Diop',
            },
          },
        ]) }}
      />

      {/* reducedMotion="user" : animations coupées si l'appareil demande moins de mouvement */}
      <MotionConfig reducedMotion="user">
        <ScrollToTop />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </>
  )
}
