import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../data/translations'

export default function Footer() {
  const { lang } = useLanguage()
  const tx = t[lang].footer
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })

  return (
    <footer style={{ backgroundColor: '#141414' }}>
      {/* Gold top line */}
      <div style={{ height: 1, background: 'linear-gradient(to right, transparent, rgba(200,169,126,0.4), transparent)' }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '72px 24px 40px' }} className="sm:px-8 lg:px-14">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{ gap: 48, marginBottom: 56 }}
        >
          {/* Brand */}
          <div>
            <h3 style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 22, fontWeight: 300, color: '#F8F6F2', margin: '0 0 6px' }}>
              Zur Goldenen Linde
            </h3>
            <p style={{ fontSize: 9, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#C8A97E', marginBottom: 20 }}>
              {tx.tagline}
            </p>
            <p style={{ color: 'rgba(248,246,242,0.35)', fontSize: 13, lineHeight: 1.85, fontWeight: 300, whiteSpace: 'pre-line' }}>
              {tx.address}
            </p>
          </div>

          {/* Contact */}
          <div>
            <p style={{ fontSize: 10, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(248,246,242,0.4)', fontWeight: 500, marginBottom: 20 }}>
              {lang === 'de' ? 'Kontakt' : 'Contact'}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <a href={`tel:${tx.phone}`} style={{ color: 'rgba(248,246,242,0.45)', fontSize: 13, textDecoration: 'none', transition: 'color 0.3s' }}
                onMouseEnter={e => (e.target.style.color = '#C8A97E')}
                onMouseLeave={e => (e.target.style.color = 'rgba(248,246,242,0.45)')}
              >
                {tx.phone}
              </a>
              <a href={`mailto:${tx.email}`} style={{ color: 'rgba(248,246,242,0.45)', fontSize: 13, textDecoration: 'none', transition: 'color 0.3s' }}
                onMouseEnter={e => (e.target.style.color = '#C8A97E')}
                onMouseLeave={e => (e.target.style.color = 'rgba(248,246,242,0.45)')}
              >
                {tx.email}
              </a>
            </div>
          </div>

          {/* Hours */}
          <div>
            <p style={{ fontSize: 10, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(248,246,242,0.4)', fontWeight: 500, marginBottom: 20 }}>
              {lang === 'de' ? 'Öffnungszeiten' : 'Opening Hours'}
            </p>
            <p style={{ color: 'rgba(248,246,242,0.45)', fontSize: 13, lineHeight: 1.9, fontWeight: 300, whiteSpace: 'pre-line' }}>
              {tx.hours}
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p style={{ fontSize: 10, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(248,246,242,0.4)', fontWeight: 500, marginBottom: 20 }}>
              Navigation
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: tx.links.story, href: '/#about', external: true },
                { label: tx.links.menu, href: '/speisekarte' },
                { label: tx.links.reservation, href: '/reservierung' },
                { label: tx.links.impressum, href: '/impressum' },
                { label: tx.links.datenschutz, href: '/datenschutz' },
              ].map(item =>
                item.external
                  ? <a key={item.label} href={item.href} style={{ color: 'rgba(248,246,242,0.45)', fontSize: 13, textDecoration: 'none', transition: 'color 0.3s' }}
                      onMouseEnter={e => (e.target.style.color = '#C8A97E')}
                      onMouseLeave={e => (e.target.style.color = 'rgba(248,246,242,0.45)')}
                    >{item.label}</a>
                  : <Link key={item.label} to={item.href} style={{ color: 'rgba(248,246,242,0.45)', fontSize: 13, textDecoration: 'none', transition: 'color 0.3s' }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#C8A97E')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(248,246,242,0.45)')}
                    >{item.label}</Link>
              )}
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }} className="sm:flex-row sm:justify-between">
          <p style={{ color: 'rgba(248,246,242,0.2)', fontSize: 11, letterSpacing: '0.08em' }}>
            {tx.copyright}
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            <Link to="/impressum" style={{ color: 'rgba(248,246,242,0.2)', fontSize: 11, letterSpacing: '0.08em', textDecoration: 'none', transition: 'color 0.3s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#C8A97E')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(248,246,242,0.2)')}
            >Impressum</Link>
            <Link to="/datenschutz" style={{ color: 'rgba(248,246,242,0.2)', fontSize: 11, letterSpacing: '0.08em', textDecoration: 'none', transition: 'color 0.3s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#C8A97E')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(248,246,242,0.2)')}
            >Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
