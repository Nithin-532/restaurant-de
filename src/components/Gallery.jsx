import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../data/translations'

const images = [
  { src: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&q=85&fit=crop', alt: 'Gericht', tall: true },
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=85&fit=crop', alt: 'Atmosphäre', tall: false },
  { src: 'https://images.unsplash.com/photo-1485963631004-f2f00b1d6606?w=700&q=85&fit=crop', alt: 'Wein', tall: false },
  { src: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=700&q=85&fit=crop', alt: 'Teller', tall: false },
  { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&q=85&fit=crop', alt: 'Küche', tall: false },
  { src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=85&fit=crop', alt: 'Tisch', tall: true },
]

/* Single gallery cell with inner-parallax + reveal */
function GalleryCell({ img, index, speed = 0.1 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed * 100}%`, `${speed * 100}%`])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.85, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{
        overflow: 'hidden',
        position: 'relative',
        gridRow: img.tall ? 'span 2' : 'span 1',
        cursor: 'zoom-in',
      }}
    >
      <motion.img
        src={img.src}
        alt={img.alt}
        style={{
          width: '100%',
          height: img.tall ? '110%' : '115%',
          objectFit: 'cover',
          display: 'block',
          top: '-7.5%',
          position: 'relative',
          y,
        }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(26,26,26,0.2)' }}
      />
    </motion.div>
  )
}

export default function Gallery() {
  const { lang } = useLanguage()
  const tx = t[lang].gallery
  const headerRef = useRef(null)
  const inView = useInView(headerRef, { once: true, margin: '-50px' })

  return (
    <section id="gallery" style={{ backgroundColor: '#F8F6F2', padding: '96px 0', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 20px' }} className="sm:px-8 lg:px-14">

        {/* Header */}
        <div
          ref={headerRef}
          style={{
            display: 'flex', flexDirection: 'column', gap: 8,
            marginBottom: 48,
          }}
          className="sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              style={{ fontSize: 10, letterSpacing: '0.38em', textTransform: 'uppercase', color: '#C8A97E', fontWeight: 500, marginBottom: 12 }}
            >
              {tx.label}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: 'clamp(2rem, 4vw, 3.8rem)',
                fontWeight: 300, color: '#1A1A1A',
                lineHeight: 1.1, whiteSpace: 'pre-line', margin: 0,
              }}
            >
              {tx.heading}
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={inView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ delay: 0.25, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: 52, height: 1, backgroundColor: '#C8A97E', flexShrink: 0, transformOrigin: 'left' }}
          />
        </div>

        {/* Desktop masonry grid */}
        <div
          className="hidden sm:grid"
          style={{
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridAutoRows: '240px',
            gap: 10,
            display: 'grid',
          }}
        >
          {images.map((img, i) => (
            <GalleryCell key={i} img={img} index={i} speed={0.08 + (i % 3) * 0.04} />
          ))}
        </div>

        {/* Mobile: 2-col grid */}
        <div
          className="grid sm:hidden"
          style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}
        >
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.06 }}
              style={{ overflow: 'hidden', aspectRatio: '3/4' }}
            >
              <img
                src={img.src}
                alt={img.alt}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
