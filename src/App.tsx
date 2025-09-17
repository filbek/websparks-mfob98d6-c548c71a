import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import AppointmentModal from './components/AppointmentModal'
import WhatsAppButton from './components/WhatsAppButton'
import Blog from './components/Blog'
import Clinic from './components/Clinic'
import Footer from './components/Footer'

function App() {
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('theme')
      if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        setDarkMode(true)
        if (document.documentElement) {
          document.documentElement.classList.add('dark')
        }
      }
    } catch (error) {
      console.warn('Theme initialization error:', error)
    }
  }, [])

  useEffect(() => {
    try {
      // Analytics tracking with error handling
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('config', 'GA_MEASUREMENT_ID', {
          page_title: 'Dr. Emrah Çiçek - KBB Uzmanı',
          page_location: window.location.href
        })
      }
    } catch (error) {
      console.warn('Analytics initialization error:', error)
    }
  }, [])

  const toggleDarkMode = () => {
    try {
      setDarkMode(!darkMode)
      if (document.documentElement) {
        if (!darkMode) {
          document.documentElement.classList.add('dark')
          localStorage.setItem('theme', 'dark')
        } else {
          document.documentElement.classList.remove('dark')
          localStorage.setItem('theme', 'light')
        }
      }
    } catch (error) {
      console.warn('Dark mode toggle error:', error)
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-secondary-900 transition-colors duration-300">
      <div className="bg-gradient-mesh min-h-screen">
        <Header 
          onAppointmentClick={() => setIsAppointmentModalOpen(true)}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />
        <Hero onAppointmentClick={() => setIsAppointmentModalOpen(true)} />
        <Services onAppointmentClick={() => setIsAppointmentModalOpen(true)} />
        <About />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Blog />
        <Clinic />
        <Footer />
        
        <AppointmentModal 
          isOpen={isAppointmentModalOpen}
          onClose={() => setIsAppointmentModalOpen(false)}
        />
        <WhatsAppButton />
      </div>
    </div>
  )
}

export default App
