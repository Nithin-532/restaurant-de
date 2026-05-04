import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../data/translations'

export default function Hero() {
  const { lang } = useLanguage()
  const tx = t[lang].hero
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  return (
    <section ref={ref} style={{ position: 'relative', height: '100vh', minHeight: 680, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* Parallax image */}
      <motion.div style={{ position: 'absolute', inset: 0, scale: 1.12, y: imageY }}>
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=90&fit=crop"
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(15,12,10,0.55) 0%, rgba(15,12,10,0.45) 50%, rgba(15,12,10,0.65) 100%)' }} />
      </motion.div>

      {/* Content */}
      <motion.div style={{ y: textY, opacity, position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 24px', width: '100%', maxWidth: 900, margin: '0 auto' }}>

        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          style={{ color: '#C8A97E', fontSize: 10, letterSpacing: '0.38em', textTransform: 'uppercase', fontWeight: 500, marginBottom: 28 }}
        >
          {tx.tagline}
        </motion.p>

        {/* Heading line 1 */}
        <div style={{ overflow: 'hidden', marginBottom: 4 }}>
          <motion.h1
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: 'clamp(3.4rem, 9.5vw, 8.5rem)',
              fontWeight: 300,
              color: '#F8F6F2',
              lineHeight: 1,
              letterSpacing: '-0.01em',
              margin: 0,
            }}
          >
            {tx.heading1} {tx.heading2}
          </motion.h1>
        </div>

        {/* Heading line 2 – italic */}
        <div style={{ overflow: 'hidden', marginBottom: 32 }}>
          <motion.h1
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: 'clamp(3.4rem, 9.5vw, 8.5rem)',
              fontWeight: 300,
              fontStyle: 'italic',
              color: '#F8F6F2',
              lineHeight: 1,
              letterSpacing: '-0.01em',
              margin: 0,
            }}
          >
            {tx.heading3}
          </motion.h1>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          style={{ width: 40, height: 1, backgroundColor: '#C8A97E', margin: '0 auto 28px', transformOrigin: 'center' }}
        />

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.05 }}
          style={{ color: 'rgba(248,246,242,0.65)', fontSize: 'clamp(13px, 1.5vw, 16px)', fontWeight: 300, letterSpacing: '0.04em', maxWidth: 440, margin: '0 auto 44px', lineHeight: 1.75 }}
        >
          {tx.sub}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 16 }}
        >
          <Link
            to="/reservierung"
            style={{
              display: 'inline-block',
              padding: '16px 36px',
              backgroundColor: '#C8A97E',
              color: '#F8F6F2',
              textDecoration: 'none',
              fontSize: 11,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              fontWeight: 500,
              minWidth: 200,
              textAlign: 'center',
              transition: 'background 0.3s',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#A8855A')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#C8A97E')}
          >
            {tx.cta1}
          </Link>
          <Link
            to="/speisekarte"
            style={{
              display: 'inline-block',
              padding: '15px 36px',
              border: '1px solid rgba(248,246,242,0.5)',
              color: '#F8F6F2',
              textDecoration: 'none',
              fontSize: 11,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              fontWeight: 500,
              minWidth: 200,
              textAlign: 'center',
              transition: 'all 0.3s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#C8A97E'; e.currentTarget.style.color = '#C8A97E' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(248,246,242,0.5)'; e.currentTarget.style.color = '#F8F6F2' }}
          >
            {tx.cta2}
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        style={{ opacity, position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}
      >
        <span style={{ color: 'rgba(248,246,242,0.35)', fontSize: 9, letterSpacing: '0.45em', textTransform: 'uppercase' }}>{tx.scroll}</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: 1, height: 42, background: 'linear-gradient(to bottom, rgba(200,169,126,0.6), transparent)' }}
        />
      </motion.div>
    </section>
  )
}
