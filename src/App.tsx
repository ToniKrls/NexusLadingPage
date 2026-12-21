import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Solution from './components/Solution'
import Features from './components/Features'
import Workflow from './components/Workflow'
import Screenshots from './components/Screenshots'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import LegalPage from './components/LegalPage'
import { TERMS_DOCUMENT, PRIVACY_DOCUMENT } from './data/legalDocuments'
import { getCurrentRoute, ROUTES, scrollToSection } from './utils/router'

export default function App() {
  const route = getCurrentRoute()
  const legalDocument = route === ROUTES.terms
    ? TERMS_DOCUMENT
    : route === ROUTES.privacy
      ? PRIVACY_DOCUMENT
      : null

  useEffect(() => {
    // Allow a hash to resolve after React mounts a directly accessed page.
    if (window.location.hash) scrollToSection(window.location.hash)
  }, [])

  return (
    <div className="min-h-screen font-sans antialiased bg-[#111111] text-[#111111] selection:bg-[#333333] selection:text-[#FFFFFF]">
      <Navbar onLegalPage={legalDocument !== null} />
      {legalDocument ? (
        <LegalPage document={legalDocument} />
      ) : (
        <main>
          <Hero />
          <Problem />
          <Solution />
          <Features />
          <Workflow />
          <Screenshots />
          <Pricing />
          <FAQ />
          <CTA />
        </main>
      )}
      <Footer onLegalPage={legalDocument !== null} />
      {!legalDocument && <WhatsAppButton />}
    </div>
  )
}
