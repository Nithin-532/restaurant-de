import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../data/translations'

const dishImages = [
  'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=85&fit=crop',
  'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=85&fit=crop',
  'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=85&fit=crop',
  'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=85&fit=crop',
]

function DishCard({ dish, image, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{ display: 'flex', flexDirection: 'column' }}
    >
      {/* Image */}
      <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '4/3', marginBottom: 20 }}>
        <motion.img
          src={image}
          alt={dish.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          whileHover={{ scale: 1.07 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        />
        <span style={{
          position: 'absolute', top: 14, left: 14,
          fontSize: 9, letterSpacing: '0.3em', textTransform: 'uppercase',
          backgroundColor: 'rgba(248,246,242,0.95)',
          color: '#6B6560', padding: '6px 12px', fontWeight: 500,
        }}>
          {dish.tag}
        </span>
      </div>

      {/* Text */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <h3 style={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: 'clamp(1.1rem, 1.5vw, 1.35rem)',
            fontWeight: 400,
            color: '#1A1A1A',
            lineHeight: 1.25,
            paddingRight: 12,
            margin: 0,
          }}>
            {dish.name}
          </h3>
          <span style={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: '1.05rem',
            color: '#C8A97E',
            fontWeight: 400,
            flexShrink: 0,
            paddingTop: 2,
          }}>
            {dish.price}
          </span>
        </div>
        <p style={{ color: '#6B6560', fontSize: 13, lineHeight: 1.7, fontWeight: 300, flex: 1, margin: '0 0 16px' }}>
          {dish.desc}
        </p>
        {/* Animated underline */}
        <div style={{ position: 'relative', height: 1, backgroundColor: 'rgba(26,26,26,0.1)', overflow: 'hidden' }}>
          <motion.div
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            style={{ position: 'absolute', inset: 0, backgroundColor: '#C8A97E', transformOrigin: 'left' }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>
    </motion.article>
  )
}

export default function MenuPreview() {
  const { lang } = useLanguage()
  const tx = t[lang].menu
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section style={{ backgroundColor: '#EFEBE3', padding: '96px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }} className="sm:px-8 lg:px-14">

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <motion.p
            ref={ref}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            style={{ fontSize: 10, letterSpacing: '0.38em', textTransform: 'uppercase', color: '#C8A97E', fontWeight: 500, marginBottom: 20 }}
          >
            {tx.label}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: 'clamp(2.4rem, 5vw, 4.2rem)',
              fontWeight: 300,
              color: '#1A1A1A',
              lineHeight: 1.1,
              whiteSpace: 'pre-line',
              marginBottom: 20,
            }}
          >
            {tx.heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ color: '#6B6560', fontSize: 14, lineHeight: 1.8, maxWidth: 520, margin: '0 auto', fontWeight: 300 }}
          >
            {tx.sub}
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: 32, marginBottom: 56 }}>
          {tx.dishes.map((dish, i) => (
            <DishCard key={i} dish={dish} image={dishImages[i]} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <Link
            to="/speisekarte"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 20,
              fontSize: 11,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              fontWeight: 500,
              color: '#1A1A1A',
              textDecoration: 'none',
              padding: '14px 32px',
              border: '1px solid rgba(26,26,26,0.2)',
              transition: 'all 0.3s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#C8A97E'; e.currentTarget.style.color = '#C8A97E' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(26,26,26,0.2)'; e.currentTarget.style.color = '#1A1A1A' }}
          >
            {tx.viewAll}
          </Link>
        </div>
      </div>
    </section>
  )
}
