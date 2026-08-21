import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import PageTransition from '../components/PageTransition.jsx'
import Hero from '../components/sections/Hero.jsx'
import TrustedBy from '../components/sections/TrustedBy.jsx'
import Features from '../components/sections/Features.jsx'
import PathToSuccess from '../components/sections/PathToSuccess.jsx'
import Testimonials from '../components/sections/Testimonials.jsx'
import HowItWorks from '../components/sections/HowItWorks.jsx'
import CTA from '../components/sections/CTA.jsx'

export default function Landing() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-white">
        <Navbar />
        <Hero />
        <TrustedBy />
        <Features />
        <PathToSuccess />
        <Testimonials />
        <HowItWorks />
        <CTA />
        <Footer />
      </div>
    </PageTransition>
  )
}
