import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { Link } from 'react-router-dom'

const menuData = {
  de: {
    hero: 'Speisekarte',
    sub: 'Saisonale Küche · Regionale Zutaten',
    categories: [
      {
        name: 'Vorspeisen',
        items: [
          { name: 'Lachstartar vom Atlantik', desc: 'Mit Gurkengel, Dillcrème fraîche und Schwarzbrotchips', price: '€ 18' },
          { name: 'Schwarzwälder Wildterrine', desc: 'Mit Preiselbeerkonfitüre, Salat und geröstetem Roggenbrot', price: '€ 16' },
          { name: 'Kürbiscremesuppe', desc: 'Mit Ingweröl, Kürbiskernen und Sauerrahm', price: '€ 12' },
          { name: 'Burrata mit Tomate', desc: 'Bayerische Burrata, Heirloom-Tomaten, Basilikum-Pesto und Meersalz', price: '€ 17' },
        ],
      },
      {
        name: 'Hauptgänge',
        items: [
          { name: 'Kalbsschnitzel Wiener Art', desc: 'Zartes Kalbfleisch, handgepaneriert, mit Kartoffelsalat und Preiselbeeren', price: '€ 36' },
          { name: 'Rheinischer Sauerbraten', desc: '72 Stunden mariniert, mit Rotkohl und hausgemachten Thüringer Klößen', price: '€ 34' },
          { name: 'Gebratene Ente', desc: 'Gansl vom Biolandwirt, mit Rotkohl, Kartoffelknödeln und Orangensauce', price: '€ 38' },
          { name: 'Zanderfilet vom Ammersee', desc: 'Mit weißem Spargel, Beurre blanc, Kräuteröl und Kartoffelschaum', price: '€ 38' },
          { name: 'Vegetarischer Hauptgang', desc: 'Saisonales Gemüse aus der Region, täglich wechselnd', price: '€ 28' },
        ],
      },
      {
        name: 'Desserts',
        items: [
          { name: 'Schwarzwälder Kirschtorte', desc: 'Hausgemacht, mit Kirschwasser-Sahne und Schokoladenlocken', price: '€ 14' },
          { name: 'Apfelstrudel', desc: 'Dünnblättriger Strudel, mit Vanillesauce und Schlagobers', price: '€ 12' },
          { name: 'Crème brûlée', desc: 'Mit Tonkabohne parfümiert, karamellisiert am Tisch', price: '€ 13' },
          { name: 'Käsewagen', desc: 'Auswahl aus bayerischen und europäischen Käsesorten mit Konfitüren', price: '€ 18' },
        ],
      },
      {
        name: 'Weine & Getränke',
        items: [
          { name: 'Riesling Spätlese', desc: 'Mosel, Dr. Loosen – frisch, mineralisch, leicht lieblich', price: '€ 9 / 0,2l' },
          { name: 'Grüner Veltliner', desc: 'Wachau, Smaragd – elegant, pfeffrig, trocken', price: '€ 10 / 0,2l' },
          { name: 'Spätburgunder Reserve', desc: 'Baden, Kaiserstuhl – vollmundig, kirschig, samtiger Abgang', price: '€ 11 / 0,2l' },
          { name: 'Alkoholfreie Auswahl', desc: 'Hausgemachte Limonaden, Kräutertees, Mineralwasser', price: 'ab € 4' },
        ],
      },
    ],
    note: 'Alle Preise inkl. MwSt. Bitte informieren Sie uns über Allergien oder besondere Ernährungsbedürfnisse.',
    reserve: 'Tisch Reservieren',
  },
  en: {
    hero: 'Menu',
    sub: 'Seasonal Cuisine · Regional Ingredients',
    categories: [
      {
        name: 'Starters',
        items: [
          { name: 'Atlantic Salmon Tartar', desc: 'With cucumber gel, dill crème fraîche and dark rye crisps', price: '€ 18' },
          { name: 'Black Forest Game Terrine', desc: 'With lingonberry jam, salad and toasted rye bread', price: '€ 16' },
          { name: 'Pumpkin Cream Soup', desc: 'With ginger oil, pumpkin seeds and sour cream', price: '€ 12' },
          { name: 'Burrata with Tomato', desc: 'Bavarian burrata, heirloom tomatoes, basil pesto and sea salt', price: '€ 17' },
        ],
      },
      {
        name: 'Mains',
        items: [
          { name: 'Viennese Veal Schnitzel', desc: 'Tender veal, hand-breaded, with potato salad and lingonberries', price: '€ 36' },
          { name: 'Rhineland Sauerbraten', desc: 'Marinated 72 hours, with red cabbage and Thuringian dumplings', price: '€ 34' },
          { name: 'Roast Duck', desc: 'Organic farm, with red cabbage, potato dumplings and orange sauce', price: '€ 38' },
          { name: 'Ammersee Perch Fillet', desc: 'With white asparagus, beurre blanc, herb oil and potato foam', price: '€ 38' },
          { name: 'Vegetarian Main', desc: 'Seasonal regional vegetables, changes daily', price: '€ 28' },
        ],
      },
      {
        name: 'Desserts',
        items: [
          { name: 'Black Forest Cherry Cake', desc: 'Homemade, with kirsch cream and chocolate shavings', price: '€ 14' },
          { name: 'Apple Strudel', desc: 'Thin-leaf strudel, with vanilla sauce and whipped cream', price: '€ 12' },
          { name: 'Crème Brûlée', desc: 'Perfumed with tonka bean, caramelized at the table', price: '€ 13' },
          { name: 'Cheese Trolley', desc: 'Selection of Bavarian and European cheeses with jams', price: '€ 18' },
        ],
      },
      {
        name: 'Wines & Drinks',
        items: [
          { name: 'Riesling Spätlese', desc: 'Mosel, Dr. Loosen – fresh, mineral, slightly sweet', price: '€ 9 / 0.2l' },
          { name: 'Grüner Veltliner', desc: 'Wachau, Smaragd – elegant, peppery, dry', price: '€ 10 / 0.2l' },
          { name: 'Pinot Noir Reserve', desc: 'Baden, Kaiserstuhl – full-bodied, cherry, velvety finish', price: '€ 11 / 0.2l' },
          { name: 'Non-alcoholic Selection', desc: 'House-made lemonades, herbal teas, mineral water', price: 'from € 4' },
        ],
      },
    ],
    note: 'All prices include VAT. Please inform us of any allergies or dietary requirements.',
    reserve: 'Reserve a Table',
  },
}

function Category({ cat }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{ marginBottom: 72 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 32 }}>
        <h2 style={{
          fontFamily: '"Cormorant Garamond", serif',
          fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)',
          fontWeight: 300,
          color: '#1A1A1A',
          margin: 0,
          flexShrink: 0,
        }}>
          {cat.name}
        </h2>
        <div style={{ flex: 1, height: 1, backgroundColor: 'rgba(26,26,26,0.1)' }} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 0 }}>
        {cat.items.map((item, i) => (
          <div key={i} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
            padding: '20px 12px', borderBottom: '1px solid rgba(26,26,26,0.07)',
            transition: 'background 0.3s',
          }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'rgba(200,169,126,0.05)')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
          >
            <div style={{ paddingRight: 24 }}>
              <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.1rem', fontWeight: 400, color: '#1A1A1A', margin: '0 0 5px' }}>
                {item.name}
              </p>
              <p style={{ color: '#6B6560', fontSize: 12, lineHeight: 1.7, fontWeight: 300, margin: 0 }}>
                {item.desc}
              </p>
            </div>
            <span style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1rem', color: '#C8A97E', flexShrink: 0, paddingTop: 2 }}>
              {item.price}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default function MenuPage() {
  const { lang } = useLanguage()
  const data = menuData[lang]

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F8F6F2' }}>
      {/* Hero */}
      <div style={{ position: 'relative', paddingTop: 160, paddingBottom: 96, textAlign: 'center', backgroundColor: '#1A1A1A', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.15 }}>
          <img src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=1600&q=60" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ fontSize: 10, letterSpacing: '0.38em', textTransform: 'uppercase', color: '#C8A97E', fontWeight: 500, marginBottom: 16 }}>
            Zur Goldenen Linde
          </p>
          <h1 style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(3rem, 7vw, 6.5rem)', fontWeight: 300, color: '#F8F6F2', margin: '0 0 14px' }}>
            {data.hero}
          </h1>
          <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(248,246,242,0.45)' }}>
            {data.sub}
          </p>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '80px 24px 64px' }} className="sm:px-8">
        {data.categories.map((cat, i) => <Category key={i} cat={cat} />)}

        <p style={{ fontSize: 12, color: '#9B948E', textAlign: 'center', lineHeight: 1.8, borderTop: '1px solid rgba(26,26,26,0.08)', paddingTop: 28, marginBottom: 40 }}>
          {data.note}
        </p>

        <div style={{ textAlign: 'center' }}>
          <Link to="/reservierung" style={{
            display: 'inline-block', padding: '16px 40px',
            backgroundColor: '#C8A97E', color: '#F8F6F2',
            textDecoration: 'none', fontSize: 11,
            letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 500,
            transition: 'background 0.3s',
          }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#A8855A')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#C8A97E')}
          >
            {data.reserve}
          </Link>
        </div>
      </div>
    </div>
  )
}
