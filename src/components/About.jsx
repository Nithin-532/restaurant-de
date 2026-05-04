import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../data/translations'

function Reveal({ children, delay = 0, style = {} }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  )
}

/* Parallax image that moves at a slower rate than scroll */
function ParallaxImage({ src, alt, speed = 0.18 }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed * 100}%`, `${speed * 100}%`])

  return (
    <div ref={ref} style={{ overflow: 'hidden', width: '100%', height: '100%' }}>
      <motion.img
        src={src}
        alt={alt}
        style={{ width: '100%', height: '115%', objectFit: 'cover', display: 'block', y }}
      />
    </div>
  )
}

export default function About() {
  const { lang } = useLanguage()
  const tx = t[lang].about

  /* Wide banner parallax */
  const bannerRef = useRef(null)
  const { scrollYProgress: bannerProgress } = useScroll({ target: bannerRef, offset: ['start end', 'end start'] })
  const bannerY = useTransform(bannerProgress, [0, 1], ['-12%', '12%'])

  return (
    <section id="about" style={{ backgroundColor: '#F8F6F2', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '96px 20px 0' }} className="sm:px-8 lg:px-14">

        {/* Label */}
        <Reveal style={{ textAlign: 'center', marginBottom: 64 }}>
          <span style={{ fontSize: 10, letterSpacing: '0.38em', textTransform: 'uppercase', color: '#C8A97E', fontWeight: 500 }}>
            {tx.label}
          </span>
        </Reveal>

        {/* Two-column: text + parallax image */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2"
          style={{ gap: 56, alignItems: 'center', marginBottom: 80 }}
        >
          {/* Text column */}
          <div>
            <Reveal delay={0.08}>
              <h2 style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: 'clamp(2rem, 4vw, 3.8rem)',
                fontWeight: 300, color: '#1A1A1A',
                lineHeight: 1.15, marginBottom: 28, whiteSpace: 'pre-line',
              }}>
                {tx.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p style={{ color: '#6B6560', fontSize: 15, lineHeight: 1.9, fontWeight: 300, marginBottom: 20 }}>
                {tx.p1}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <p style={{ color: '#6B6560', fontSize: 15, lineHeight: 1.9, fontWeight: 300, marginBottom: 32 }}>
                {tx.p2}
              </p>
            </Reveal>

            <Reveal delay={0.26}>
              <blockquote style={{ borderLeft: '2px solid #C8A97E', paddingLeft: 24, marginBottom: 32 }}>
                <p style={{
                  fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic',
                  fontSize: 'clamp(1.1rem, 1.4vw, 1.3rem)', color: '#1A1A1A',
                  lineHeight: 1.65, marginBottom: 8,
                }}>
                  {tx.quote}
                </p>
                <span style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#9B948E' }}>
                  {tx.attribution}
                </span>
              </blockquote>
            </Reveal>

            <Reveal delay={0.32}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#C8A97E', fontWeight: 500 }}>
                  {tx.cta}
                </span>
                <div style={{ height: 1, width: 32, backgroundColor: '#C8A97E' }} />
              </div>
            </Reveal>
          </div>

          {/* Parallax image column */}
          <Reveal delay={0.12} style={{ position: 'relative' }}>
            <div style={{ position: 'relative' }}>
              <div style={{ aspectRatio: '4/5', overflow: 'hidden' }}>
                <ParallaxImage
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=900&q=85&fit=crop"
                  alt={tx.imageAlt1}
                  speed={0.12}
                />
              </div>
              <div
                className="hidden lg:block"
                style={{ position: 'absolute', bottom: -28, left: -28, width: 110, height: 110, border: '1px solid rgba(200,169,126,0.22)', zIndex: -1 }}
              />
              <div
                className="hidden lg:block"
                style={{ position: 'absolute', top: -18, right: -18, width: 72, height: 72, border: '1px solid rgba(200,169,126,0.32)' }}
              />
            </div>
          </Reveal>
        </div>
      </div>

      {/* ── Full-width parallax banner ── */}
      <div
        ref={bannerRef}
        style={{ position: 'relative', overflow: 'hidden', height: 'clamp(280px, 45vw, 520px)' }}
      >
        <motion.img
          src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1800&q=85&fit=crop"
          alt={tx.imageAlt2}
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '130%', objectFit: 'cover',
            top: '-15%',
            y: bannerY,
          }}
        />
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(26,26,26,0.28)' }} />

        {/* Centered label over image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 16,
          }}
        >
          <span style={{ fontSize: 10, letterSpacing: '0.38em', textTransform: 'uppercase', color: '#C8A97E', fontWeight: 500 }}>
            {lang === 'de' ? 'München · Bayern' : 'Munich · Bavaria'}
          </span>
          <h3 style={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: 'clamp(2rem, 4.5vw, 4rem)',
            fontWeight: 300, color: '#F8F6F2',
            lineHeight: 1.1, textAlign: 'center', margin: 0,
            letterSpacing: '0.02em',
          }}>
            {lang === 'de' ? 'Ein Abend, der unvergessen bleibt.' : 'An Evening to Remember.'}
          </h3>
        </motion.div>
      </div>

      {/* Stats */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 20px' }} className="sm:px-8 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-3"
          style={{ borderTop: '1px solid rgba(26,26,26,0.1)', marginBottom: 0 }}
        >
          {[
            { num: '37', label: lang === 'de' ? 'Jahre Erfahrung' : 'Years of Experience' },
            { num: '6', label: lang === 'de' ? 'Gault-Millau' : 'Gault Millau' },
            { num: '98%', label: lang === 'de' ? 'Zufriedene Gäste' : 'Satisfied Guests' },
          ].map((s, i) => (
            <div
              key={i}
              style={{
                padding: 'clamp(24px, 4vw, 40px) 12px',
                textAlign: 'center',
                borderRight: i < 2 ? '1px solid rgba(26,26,26,0.08)' : 'none',
              }}
            >
              <p style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: 'clamp(1.6rem, 3.5vw, 3rem)',
                fontWeight: 300, color: '#1A1A1A', margin: '0 0 6px',
              }}>
                {s.num}
              </p>
              <p style={{ fontSize: 'clamp(8px, 1.2vw, 10px)', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#9B948E', fontWeight: 500, margin: 0 }}>
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
