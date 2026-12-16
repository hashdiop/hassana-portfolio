'use client'

import { useState, useEffect } from 'react'
import { ArrowUpRight, Check, Copy, Loader2, Mail, Phone } from 'lucide-react'
import { useLang } from '@/context/LangContext'
import { motion, AnimatePresence } from 'motion/react'
import { Grid, SectionHead, tileVariants, tileHover } from '@/components/Motion'

const EMAIL      = 'hashdiop97@gmail.com'
const PHONE      = '+221 78 192 63 37'
const FORMSUBMIT = `https://formsubmit.co/ajax/${EMAIL}`
const GITHUB     = 'https://github.com/hashdiop'
const LINKEDIN   = 'https://www.linkedin.com/in/cheikh-hassana-diop-9a94b63a0'

export default function Contact() {
  const { lang } = useLang()
  const fr = lang === 'fr'
  const [form, setForm]     = useState({ name: '', email: '', msg: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [err, setErr]       = useState('')
  const [copied, setCopied] = useState(false)

  // Retour au formulaire 5 s après l'envoi
  useEffect(() => {
    if (status !== 'sent') return
    const t = setTimeout(() => setStatus('idle'), 5000)
    return () => clearTimeout(t)
  }, [status])

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.msg.trim()) {
      setErr(fr ? 'Merci de remplir tous les champs.' : 'Please fill in all fields.')
      return
    }
    setErr(''); setStatus('sending')
    try {
      const r = await fetch(FORMSUBMIT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.msg, _subject: `Message de ${form.name} — CHD Dev`, _captcha: 'false' }),
      })
      if (!r.ok) throw new Error()
      setStatus('sent'); setForm({ name: '', email: '', msg: '' })
    } catch { setStatus('error') }
  }

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true) } catch { window.location.href = `mailto:${EMAIL}` }
  }

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setErr(''); setForm(f => ({ ...f, [k]: e.target.value }))
  }

  const swap = { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8 }, transition: { duration: 0.25 } }

  return (
    <section id="contact" className="wrap section">
      <SectionHead title="Contact" num="05" />

      <Grid>
        {/* Formulaire */}
        <motion.div variants={tileVariants} className="tile accent c2 r2" style={{ padding: 32 }}>
          <p className="eyebrow">{fr ? 'Un projet en tête ?' : 'A project in mind?'}</p>
          <h3 style={{ fontSize: 'clamp(26px,3.2vw,34px)', fontWeight: 600, letterSpacing: '-.03em', lineHeight: 1.1, margin: '10px 0 20px' }}>
            {fr ? 'Travaillons ensemble.' : "Let's work together."}
          </h3>

          <AnimatePresence mode="wait" initial={false}>
            {status === 'sent' ? (
              <motion.div key="sent" {...swap} role="status" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '18px 0' }}>
                <motion.span
                  initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--accent)', color: 'var(--on-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Check size={20} />
                </motion.span>
                <div>
                  <p style={{ fontWeight: 600 }}>{fr ? 'Message envoyé' : 'Message sent'}</p>
                  <p className="muted" style={{ fontSize: 14.5 }}>{fr ? 'Je vous réponds sous 24 h.' : "I'll reply within 24h."}</p>
                </div>
              </motion.div>
            ) : (
              <motion.form key="form" {...swap} onSubmit={submit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
                  <div className="field">
                    <label htmlFor="c-name">{fr ? 'Nom' : 'Name'}</label>
                    <input id="c-name" className="input" placeholder={fr ? 'Votre nom' : 'Your name'} value={form.name} onChange={set('name')} disabled={status === 'sending'} />
                  </div>
                  <div className="field">
                    <label htmlFor="c-mail">Email</label>
                    <input id="c-mail" type="email" className="input" placeholder="nom@exemple.com" value={form.email} onChange={set('email')} disabled={status === 'sending'} />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="c-msg">Message</label>
                  <textarea id="c-msg" className="input" placeholder={fr ? 'Décrivez votre projet en quelques lignes…' : 'Describe your project in a few lines…'} value={form.msg} onChange={set('msg')} disabled={status === 'sending'} />
                </div>
                {err && <p role="alert" className="form-error">{err}</p>}
                {status === 'error' && <p role="alert" className="form-error">{fr ? `Échec de l'envoi. Écrivez-moi à ${EMAIL}.` : `Sending failed. Email me at ${EMAIL}.`}</p>}
                <div>
                  <motion.button
                    type="submit" className="btn btn-primary" disabled={status === 'sending'}
                    style={{ opacity: status === 'sending' ? .7 : 1 }}
                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  >
                    {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : null}
                    {fr ? 'Envoyer' : 'Send'} <ArrowUpRight size={16} />
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Email */}
        <motion.div variants={tileVariants} className="tile c2" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            <span style={{ width: 42, height: 42, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--accent-bg)', color: 'var(--accent-text)', flexShrink: 0 }}><Mail size={20} /></span>
            <div style={{ minWidth: 0 }}>
              <p className="eyebrow">Email</p>
              <a href={`mailto:${EMAIL}`} style={{ fontWeight: 500, wordBreak: 'break-all' }}>{EMAIL}</a>
            </div>
          </div>
          <motion.button className="btn btn-ghost btn-sm" onClick={copyEmail} aria-live="polite" whileTap={{ scale: 0.95 }} style={{ minWidth: 96 }}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? 'ok' : 'copy'}
                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.15 }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                {copied ? <><Check size={14} /> {fr ? 'Copié' : 'Copied'}</> : <><Copy size={14} /> {fr ? 'Copier' : 'Copy'}</>}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </motion.div>

        {/* Réseaux */}
        <motion.a variants={tileVariants} whileHover={tileHover} href={GITHUB} target="_blank" rel="noreferrer" className="tile hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14, minHeight: 120 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><p className="eyebrow">GitHub</p><ArrowUpRight size={16} className="muted" /></div>
          <p style={{ fontWeight: 600 }}>@hashdiop</p>
        </motion.a>
        <motion.a variants={tileVariants} whileHover={tileHover} href={LINKEDIN} target="_blank" rel="noreferrer" className="tile hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14, minHeight: 120 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><p className="eyebrow">LinkedIn</p><ArrowUpRight size={16} className="muted" /></div>
          <p style={{ fontWeight: 600 }}>Cheikh Hassana Diop</p>
        </motion.a>
      </Grid>

      <a href={`tel:${PHONE.replace(/\s/g, '')}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 16, padding: '0 4px', fontSize: 14.5, color: 'var(--text-2)' }}>
        <Phone size={14} /> {PHONE}
      </a>
    </section>
  )
}
