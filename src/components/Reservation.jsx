import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../data/translations'

const inputStyle = {
  width: '100%',
  backgroundColor: 'transparent',
  border: 'none',
  borderBottom: '1px solid rgba(248,246,242,0.2)',
  padding: '12px 0',
  fontSize: 14,
  color: '#F8F6F2',
  outline: 'none',
  transition: 'border-color 0.3s',
  fontFamily: '"Inter", system-ui, sans-serif',
  fontWeight: 300,
}

const labelStyle = {
  fontSize: 10,
  letterSpacing: '0.25em',
  textTransform: 'uppercase',
  color: 'rgba(248,246,242,0.5)',
  fontWeight: 500,
  display: 'block',
  marginBottom: 4,
}

function Field({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  )
}

function FocusInput({ type = 'text', ...props }) {
  const [focused, setFocused] = useState(false)
  return (
    <input
      type={type}
      {...props}
      style={{ ...inputStyle, borderBottomColor: focused ? '#C8A97E' : 'rgba(248,246,242,0.2)' }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  )
}

function FocusSelect({ children, ...props }) {
  const [focused, setFocused] = useState(false)
  return (
    <select
      {...props}
      style={{
        ...inputStyle,
        cursor: 'pointer',
        appearance: 'none',
        borderBottomColor: focused ? '#C8A97E' : 'rgba(248,246,242,0.2)',
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {children}
    </select>
  )
}

function FocusTextarea({ ...props }) {
  const [focused, setFocused] = useState(false)
  return (
    <textarea
      {...props}
      style={{ ...inputStyle, resize: 'none', borderBottomColor: focused ? '#C8A97E' : 'rgba(248,246,242,0.2)' }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  )
}

export default function Reservation({ compact = false }) {
  const { lang } = useLanguage()
  const tx = t[lang].reservation
  const [submitted, setSubmitted] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="reservation" style={{ backgroundColor: '#1A1A1A', padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
      {/* Subtle bg texture */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.06 }}>
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=40" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }} className="sm:px-8 lg:px-14">
        <div className={`grid grid-cols-1 ${compact ? 'max-w-2xl mx-auto' : 'lg:grid-cols-2'}`} style={{ gap: 72, alignItems: 'start' }}>

          {/* Left: text (hidden in compact mode) */}
          {!compact && (
            <div>
              <motion.p
                ref={ref}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                style={{ fontSize: 10, letterSpacing: '0.38em', textTransform: 'uppercase', color: '#C8A97E', fontWeight: 500, marginBottom: 20 }}
              >
                {tx.label}
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 36 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  fontFamily: '"Cormorant Garamond", serif',
                  fontSize: 'clamp(2.4rem, 4vw, 3.8rem)',
                  fontWeight: 300,
                  color: '#F8F6F2',
                  lineHeight: 1.1,
                  whiteSpace: 'pre-line',
                  marginBottom: 24,
                }}
              >
                {tx.heading}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{ color: 'rgba(248,246,242,0.45)', fontSize: 14, lineHeight: 1.85, fontWeight: 300, marginBottom: 48 }}
              >
                {tx.sub}
              </motion.p>

              {/* Contact lines */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
              >
                {[
                  '+49 89 1234 5678',
                  'info@goldene-linde.de',
                  'Maximilianstraße 42, München',
                ].map((line, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ width: 24, height: 1, backgroundColor: '#C8A97E', flexShrink: 0 }} />
                    <span style={{ fontSize: 13, letterSpacing: '0.08em', color: 'rgba(248,246,242,0.55)' }}>{line}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          )}

          {/* Form */}
          <motion.div
            ref={compact ? ref : undefined}
            initial={{ opacity: 0, y: 36 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: compact ? 0 : 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            {compact && (
              <div style={{ textAlign: 'center', marginBottom: 48 }}>
                <p style={{ fontSize: 10, letterSpacing: '0.38em', textTransform: 'uppercase', color: '#C8A97E', fontWeight: 500, marginBottom: 16 }}>
                  {tx.label}
                </p>
                <h2 style={{
                  fontFamily: '"Cormorant Garamond", serif',
                  fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                  fontWeight: 300,
                  color: '#F8F6F2',
                  lineHeight: 1.1,
                  whiteSpace: 'pre-line',
                }}>
                  {tx.heading}
                </h2>
              </div>
            )}

            {submitted ? (
              <div style={{ textAlign: 'center', padding: '60px 0' }}>
                <div style={{ width: 40, height: 1, backgroundColor: '#C8A97E', margin: '0 auto 28px' }} />
                <p style={{ fontFamily: '"Cormorant Garamond", serif', color: '#F8F6F2', fontSize: '1.4rem', fontWeight: 300, lineHeight: 1.6, marginBottom: 24 }}>
                  {tx.success}
                </p>
                <button onClick={() => setSubmitted(false)} style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase',
                  color: '#C8A97E', fontFamily: '"Inter", sans-serif',
                }}>
                  {lang === 'de' ? 'Neue Anfrage' : 'New Request'}
                </button>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSubmitted(true) }}>
                <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: 28, marginBottom: 28 }}>
                  <Field label={tx.fields.name}><FocusInput type="text" required /></Field>
                  <Field label={tx.fields.email}><FocusInput type="email" required /></Field>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: 28, marginBottom: 28 }}>
                  <Field label={tx.fields.phone}><FocusInput type="tel" /></Field>
                  <Field label={tx.fields.date}><FocusInput type="date" required /></Field>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: 28, marginBottom: 28 }}>
                  <Field label={tx.fields.time}>
                    <FocusSelect required>
                      <option value="" style={{ backgroundColor: '#1A1A1A' }}>—</option>
                      {tx.times.map(time => <option key={time} value={time} style={{ backgroundColor: '#1A1A1A' }}>{time}</option>)}
                    </FocusSelect>
                  </Field>
                  <Field label={tx.fields.guests}>
                    <FocusSelect required>
                      <option value="" style={{ backgroundColor: '#1A1A1A' }}>—</option>
                      {tx.guests.map(g => <option key={g} value={g} style={{ backgroundColor: '#1A1A1A' }}>{g}</option>)}
                    </FocusSelect>
                  </Field>
                </div>
                <div style={{ marginBottom: 36 }}>
                  <Field label={tx.fields.message}>
                    <FocusTextarea rows={3} placeholder={tx.fields.messagePlaceholder} />
                  </Field>
                </div>
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    backgroundColor: '#C8A97E',
                    color: '#F8F6F2',
                    border: 'none',
                    padding: '17px 24px',
                    fontSize: 11,
                    letterSpacing: '0.26em',
                    textTransform: 'uppercase',
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'background 0.3s',
                    fontFamily: '"Inter", sans-serif',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#A8855A')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#C8A97E')}
                >
                  {tx.submit}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
