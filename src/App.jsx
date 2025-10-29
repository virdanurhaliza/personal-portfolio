import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import PortfolioSection from './components/PortfolioSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="font-poppins bg-gray-50">
      <Navbar />
      <HeroSection />
      <AboutSection/>
      <SkillsSection/>
      <PortfolioSection/>
      <ContactSection/>
      <Footer/>
    </div>
  )
}

export default App