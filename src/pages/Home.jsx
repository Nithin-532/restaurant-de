import Hero from '../components/Hero'
import About from '../components/About'
import MenuPreview from '../components/MenuPreview'
import ParallaxDivider from '../components/ParallaxDivider'
import Gallery from '../components/Gallery'
import Reservation from '../components/Reservation'
import { useLanguage } from '../context/LanguageContext'

export default function Home() {
  const { lang } = useLanguage()
  return (
    <>
      <Hero />
      <About />
      <MenuPreview />
      <ParallaxDivider
        image="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1800&q=85&fit=crop"
        label={lang === 'de' ? 'Galerie' : 'Gallery'}
        heading={lang === 'de' ? 'Ästhetik auf dem Teller' : 'Aesthetics on the Plate'}
        cta={lang === 'de' ? 'Galerie entdecken' : 'Explore Gallery'}
        ctaHref="/#gallery"
      />
      <Gallery />
      <Reservation />
    </>
  )
}
