import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../data/translations'

export default function Navbar() {
  const { lang, toggle } = useLanguage()
  const tx = t[lang].nav
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const solid = scrolled || !isHome
  const textColor = solid ? '#1A1A1A' : '#F8F6F2'
  const mutedColor = solid ? '#6B6560' : 'rgba(248,246,242,0.75)'

  const navLinks = [
    { label: tx.story, href: '/#about' },
    { label: tx.menu, href: '/speisekarte' },
    { label: tx.gallery, href: '/#gallery' },
  ]

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          transition: 'background 0.45s, box-shadow 0.45s',
          backgroundColor: solid ? 'rgba(248,246,242,0.96)' : 'transparent',
          backdropFilter: solid ? 'blur(14px)' : 'none',
          WebkitBackdropFilter: solid ? 'blur(14px)' : 'none',
          boxShadow: solid ? '0 1px 0 rgba(200,169,126,0.18)' : 'none',
        }}
      >
        <div style={{
          maxWidth: 1280, margin: '0 auto',
          padding: '0 20px',
          height: 68,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 16,
        }}>

          {/* ── Logo ── */}
          <Link
            to="/"
            style={{ textDecoration: 'none', flexShrink: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3 }}
          >
            <span style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: 'clamp(15px, 3.8vw, 21px)',
              fontWeight: 500,
              letterSpacing: '0.04em',
              color: textColor,
              transition: 'color 0.4s',
              lineHeight: 1,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}>
              Zur Goldenen Linde
            </span>
            <span style={{
              fontSize: 'clamp(7px, 1.5vw, 9px)',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: '#C8A97E',
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}>
              München · seit 1987
            </span>
          </Link>

          {/* ── Desktop Nav (≥ 768px) ── */}
          <nav
            aria-label="Hauptnavigation"
            style={{ display: 'none', alignItems: 'center', gap: 32, flexShrink: 0 }}
            className="md-nav"
          >
            {navLinks.map(item => (
              <a
                key={item.label}
                href={item.href}
                style={{
                  fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
                  fontWeight: 500, color: mutedColor, textDecoration: 'none',
                  transition: 'color 0.3s', whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => (e.target.style.color = '#C8A97E')}
                onMouseLeave={e => (e.target.style.color = mutedColor)}
              >
                {item.label}
              </a>
            ))}

            <button
              onClick={toggle}
              style={{
                fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase',
                fontWeight: 500, color: mutedColor,
                background: 'none',
                border: `1px solid ${solid ? 'rgba(107,101,96,0.28)' : 'rgba(248,246,242,0.3)'}`,
                padding: '5px 11px', cursor: 'pointer', transition: 'all 0.3s',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#C8A97E'; e.currentTarget.style.color = '#C8A97E' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = solid ? 'rgba(107,101,96,0.28)' : 'rgba(248,246,242,0.3)'; e.currentTarget.style.color = mutedColor }}
            >
              {lang === 'de' ? 'EN' : 'DE'}
            </button>

            <Link
              to="/reservierung"
              style={{
                fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
                fontWeight: 500, color: '#F8F6F2', backgroundColor: '#C8A97E',
                padding: '11px 22px', textDecoration: 'none',
                transition: 'background 0.3s', display: 'inline-block', whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#A8855A')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#C8A97E')}
            >
              {tx.reserve}
            </Link>
          </nav>

          {/* ── Mobile controls (< 768px) ── */}
          <div
            className="mobile-controls"
            style={{ display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}
          >
            <button
              onClick={toggle}
              style={{
                fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase',
                fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer',
                color: mutedColor, padding: '4px 0',
              }}
            >
              {lang === 'de' ? 'EN' : 'DE'}
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(o => !o)}
              aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
              aria-expanded={menuOpen}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '6px 4px', display: 'flex', flexDirection: 'column',
                justifyContent: 'center', gap: 5, width: 30, height: 30,
              }}
            >
              {[0, 1, 2].map(i => (
                <span
                  key={i}
                  style={{
                    display: 'block', height: 1.5, width: '100%',
                    backgroundColor: textColor,
                    transition: 'transform 0.35s ease, opacity 0.25s ease',
                    transformOrigin: 'center',
                    transform: menuOpen
                      ? i === 0 ? 'rotate(45deg) translateY(6.5px)'
                      : i === 2 ? 'rotate(-45deg) translateY(-6.5px)'
                      : 'scaleX(0)'
                      : 'none',
                    opacity: menuOpen && i === 1 ? 0 : 1,
                  }}
                />
              ))}
            </button>
          </div>
        </div>
      </motion.header>

      {/* ── Mobile full-screen overlay ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed', inset: 0, zIndex: 40,
              backgroundColor: '#1A1A1A',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              gap: 0, padding: '80px 32px 48px',
            }}
          >
            {/* Logo in menu */}
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: 'clamp(24px, 6vw, 36px)',
                color: '#F8F6F2', textDecoration: 'none', fontWeight: 300,
                marginBottom: 12, textAlign: 'center',
              }}
            >
              Zur Goldenen Linde
            </Link>
            <span style={{
              fontSize: 9, letterSpacing: '0.3em', textTransform: 'uppercase',
              color: '#C8A97E', marginBottom: 52,
            }}>
              München · seit 1987
            </span>

            {/* Divider */}
            <div style={{ width: 1, height: 32, backgroundColor: 'rgba(200,169,126,0.25)', marginBottom: 48 }} />

            {/* Nav links */}
            {navLinks.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                style={{
                  fontSize: 'clamp(22px, 5vw, 32px)',
                  fontFamily: '"Cormorant Garamond", serif',
                  fontWeight: 300, color: 'rgba(248,246,242,0.75)',
                  textDecoration: 'none', marginBottom: 24, textAlign: 'center',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={e => (e.target.style.color = '#C8A97E')}
                onMouseLeave={e => (e.target.style.color = 'rgba(248,246,242,0.75)')}
              >
                {item.label}
              </motion.a>
            ))}

            <div style={{ flex: 1 }} />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.35 }}
              style={{ width: '100%', maxWidth: 280 }}
            >
              <Link
                to="/reservierung"
                style={{
                  display: 'block', width: '100%', textAlign: 'center',
                  padding: '16px 24px', backgroundColor: '#C8A97E',
                  color: '#F8F6F2', textDecoration: 'none',
                  fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 500,
                }}
              >
                {tx.reserve}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Responsive nav styles injected once ── */}
      <style>{`
        @media (min-width: 768px) {
          .md-nav { display: flex !important; }
          .mobile-controls { display: none !important; }
        }
      `}</style>
    </>
  )
}
