import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function ParallaxDivider({ image, label, heading, cta, ctaHref }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-14%', '14%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%'])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.6, 1, 1, 0.6])

  return (
    <div
      ref={ref}
      style={{ position: 'relative', height: 'clamp(320px, 50vw, 580px)', overflow: 'hidden' }}
    >
      {/* Parallax image */}
      <motion.div
        style={{ position: 'absolute', inset: 0, scale: 1.3, y }}
      >
        <img
          src={image}
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </motion.div>

      {/* Dark overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(15,12,10,0.45), rgba(15,12,10,0.6))' }} />

      {/* Content */}
      <motion.div
        style={{
          position: 'absolute', inset: 0, y: textY, opacity,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          gap: 20, padding: '0 24px', textAlign: 'center',
        }}
      >
        {label && (
          <span style={{ fontSize: 10, letterSpacing: '0.38em', textTransform: 'uppercase', color: '#C8A97E', fontWeight: 500 }}>
            {label}
          </span>
        )}
        <h2 style={{
          fontFamily: '"Cormorant Garamond", serif',
          fontSize: 'clamp(2rem, 5.5vw, 5rem)',
          fontWeight: 300, color: '#F8F6F2',
          lineHeight: 1.1, margin: 0,
          letterSpacing: '0.01em',
        }}>
          {heading}
        </h2>
        {cta && (
          <Link
            to={ctaHref}
            style={{
              marginTop: 12,
              display: 'inline-block',
              padding: '14px 36px',
              border: '1px solid rgba(200,169,126,0.7)',
              color: '#C8A97E',
              textDecoration: 'none',
              fontSize: 11,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              fontWeight: 500,
              transition: 'all 0.35s',
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#C8A97E'; e.currentTarget.style.color = '#F8F6F2' }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#C8A97E' }}
          >
            {cta}
          </Link>
        )}
      </motion.div>
    </div>
  )
}
