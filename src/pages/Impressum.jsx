import { useLanguage } from '../context/LanguageContext'

export default function Impressum() {
  const { lang } = useLanguage()

  const sections = [
    {
      title: 'Angaben gemäß § 5 TMG',
      body: 'Zur Goldenen Linde GmbH\nMaximilianstraße 42\n80538 München\nDeutschland',
    },
    {
      title: 'Vertreten durch',
      body: 'Geschäftsführer: Felix Brandt',
    },
    {
      title: 'Kontakt',
      body: 'Telefon: +49 89 1234 5678\nE-Mail: info@goldene-linde.de',
    },
    {
      title: 'Handelsregister',
      body: 'Registergericht: Amtsgericht München\nRegisternummer: HRB 123456',
    },
    {
      title: 'Umsatzsteuer-ID',
      body: 'Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:\nDE 123 456 789',
    },
    {
      title: 'EU-Streitschlichtung',
      body: 'Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr/.\nUnsere E-Mail-Adresse finden Sie oben im Impressum.',
    },
    {
      title: 'Verbraucherstreitbeilegung',
      body: 'Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
    },
    {
      title: 'Haftung für Inhalte',
      body: 'Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen.',
    },
    {
      title: 'Urheberrecht',
      body: 'Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors.',
    },
  ]

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F8F6F2', paddingTop: 120, paddingBottom: 96 }}>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 24px' }} className="sm:px-8">
        <p style={{ fontSize: 10, letterSpacing: '0.38em', textTransform: 'uppercase', color: '#C8A97E', fontWeight: 500, marginBottom: 16 }}>
          {lang === 'de' ? 'Rechtliches' : 'Legal'}
        </p>
        <h1 style={{
          fontFamily: '"Cormorant Garamond", serif',
          fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
          fontWeight: 300,
          color: '#1A1A1A',
          marginBottom: 56,
        }}>
          Impressum
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          {sections.map((s, i) => (
            <div key={i}>
              <p style={{ fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#1A1A1A', fontWeight: 500, marginBottom: 10 }}>
                {s.title}
              </p>
              <p style={{ color: '#6B6560', fontSize: 14, lineHeight: 1.9, fontWeight: 300, whiteSpace: 'pre-line' }}>
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
