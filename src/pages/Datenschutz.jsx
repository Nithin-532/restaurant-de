import { useLanguage } from '../context/LanguageContext'

export default function Datenschutz() {
  const { lang } = useLanguage()

  const sections = [
    {
      title: '1. Datenschutz auf einen Blick',
      body: 'Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.',
    },
    {
      title: '2. Verantwortliche Stelle',
      body: 'Zur Goldenen Linde GmbH\nMaximilianstraße 42\n80538 München\n\nTelefon: +49 89 1234 5678\nE-Mail: datenschutz@goldene-linde.de',
    },
    {
      title: '3. Erhebung und Speicherung personenbezogener Daten',
      body: 'Beim Besuch unserer Website werden durch den Webbrowser automatisch Informationen an den Server unserer Website gesendet. Diese Informationen werden temporär in einem sog. Logfile gespeichert. Folgende Informationen werden dabei ohne Ihr Zutun erfasst und bis zur automatisierten Löschung gespeichert: IP-Adresse des anfragenden Rechners, Datum und Uhrzeit des Zugriffs, Name und URL der abgerufenen Datei, Website, von der aus der Zugriff erfolgt (Referrer-URL), verwendeter Browser und ggf. das Betriebssystem.',
    },
    {
      title: '4. Reservierungsanfragen',
      body: 'Wenn Sie über unser Formular eine Reservierungsanfrage stellen, verarbeiten wir die von Ihnen angegebenen Daten (Name, E-Mail, Telefon, Datum, Uhrzeit, Gästezahl und eventuelle Anmerkungen) ausschließlich zur Bearbeitung und Bestätigung Ihrer Anfrage. Die Rechtsgrundlage hierfür ist Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung). Die Daten werden nach Abschluss des Vorgangs gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.',
    },
    {
      title: '5. Ihre Rechte',
      body: 'Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger sowie den Zweck der Datenverarbeitung sowie ggf. ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema personenbezogene Daten können Sie sich jederzeit unter der im Impressum angegebenen Adresse an uns wenden.',
    },
    {
      title: '6. Widerspruchsrecht',
      body: 'Soweit die Verarbeitung Ihrer personenbezogenen Daten auf Grundlage von berechtigten Interessen gemäß Art. 6 Abs. 1 S. 1 lit. f DSGVO erfolgt, haben Sie das Recht, gemäß Art. 21 DSGVO Widerspruch gegen die Verarbeitung einzulegen, soweit dafür Gründe vorliegen, die sich aus Ihrer besonderen Situation ergeben.',
    },
    {
      title: '7. Keine Weitergabe an Dritte',
      body: 'Wir verkaufen, handeln oder übertragen Ihre personenbezogenen Daten nicht an Dritte ohne Ihre ausdrückliche Zustimmung, außer soweit dies zur Erfüllung unserer Dienstleistungen erforderlich ist.',
    },
    {
      title: '8. Beschwerderecht bei der Aufsichtsbehörde',
      body: 'Im Falle datenschutzrechtlicher Verstöße steht dem Betroffenen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu. Zuständige Aufsichtsbehörde in datenschutzrechtlichen Fragen ist der Landesbeauftragte für den Datenschutz Bayern.',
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
          {lang === 'de' ? 'Datenschutzerklärung' : 'Privacy Policy'}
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

        <p style={{ fontSize: 11, color: '#9B948E', marginTop: 48, paddingTop: 24, borderTop: '1px solid rgba(26,26,26,0.08)' }}>
          Stand: Januar 2025
        </p>
      </div>
    </div>
  )
}
