import { useEffect, useState } from 'react'
import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor'
import Nav from './components/Nav'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import MobileStickyBar from './components/MobileStickyBar'

import Hero from './sections/Hero'
import Intro from './sections/Intro'
import Services from './sections/Services'
import FeaturedWork from './sections/FeaturedWork'
import Gallery from './sections/Gallery'
import BeforeAfter from './sections/BeforeAfter'
import Expertise from './sections/Expertise'
import WhyUs from './sections/WhyUs'
import Process from './sections/Process'
import CinematicCTA from './sections/CinematicCTA'
import Testimonials from './sections/Testimonials'
import Trust from './sections/Trust'
import FAQ from './sections/FAQ'
import Contact from './sections/Contact'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1400)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
  }, [loading])

  return (
    <>
      <Loader show={loading} />
      <CustomCursor />
      <Nav />

      <main>
        <Hero />
        <Intro />
        <Services />
        <FeaturedWork />
        <Gallery />
        <BeforeAfter />
        <Expertise />
        <WhyUs />
        <Process />
        <CinematicCTA />
        <Testimonials />
        <Trust />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
      <MobileStickyBar />
    </>
  )
}
