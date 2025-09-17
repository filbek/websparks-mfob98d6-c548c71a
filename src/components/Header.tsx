import React, { useState, useEffect } from 'react'

interface HeaderProps {
  onAppointmentClick: () => void
  darkMode: boolean
  toggleDarkMode: () => void
}

const Header: React.FC<HeaderProps> = ({ onAppointmentClick, darkMode, toggleDarkMode }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      try {
        setIsScrolled(window.scrollY > 20)
      } catch (error) {
        console.warn('Scroll handler error:', error)
      }
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll)
      return () => window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToSection = (sectionId: string) => {
    try {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
        setIsMobileMenuOpen(false)
      }
    } catch (error) {
      console.warn('Scroll to section error:', error)
    }
  }

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'h-16 sm:h-18 md:h-20 backdrop-blur-md bg-white/80 dark:bg-secondary-900/80 shadow-glass' 
          : 'h-20 sm:h-22 md:h-24 bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex items-center justify-between h-full">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary-500 to-medical-500 rounded-2xl flex items-center justify-center shadow-medical">
                <i className="bi bi-heart-pulse text-white text-lg sm:text-xl"></i>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg sm:text-xl font-heading font-bold text-secondary-900 dark:text-white">
                  Dr. Emrah Çiçek
                </h1>
                <p className="text-xs sm:text-sm text-secondary-600 dark:text-secondary-300">
                  KBB Uzmanı
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium"
              >
                Ana Sayfa
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium"
              >
                Hizmetler
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium"
              >
                Hakkımda
              </button>
              <button 
                onClick={() => scrollToSection('gallery')}
                className="text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium"
              >
                Galeri
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')}
                className="text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium"
              >
                Yorumlar
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium"
              >
                İletişim
              </button>
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-3">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-xl bg-white/20 dark:bg-secondary-800/50 backdrop-blur-sm hover:bg-white/30 dark:hover:bg-secondary-700/50 transition-all duration-200"
                aria-label="Toggle dark mode"
              >
                <i className={`bi ${darkMode ? 'bi-sun' : 'bi-moon'} text-secondary-700 dark:text-secondary-300`}></i>
              </button>

              {/* Appointment Button */}
              <button
                onClick={onAppointmentClick}
                className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-4 py-2 lg:px-6 lg:py-3 rounded-2xl font-medium transition-all duration-200 shadow-medical hover:shadow-lg transform hover:scale-105"
              >
                <i className="bi bi-calendar-check"></i>
                <span className="text-sm lg:text-base">Randevu Al</span>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl bg-white/20 dark:bg-secondary-800/50 backdrop-blur-sm hover:bg-white/30 dark:hover:bg-secondary-700/50 transition-all duration-200"
                aria-label="Toggle menu"
              >
                <i className={`bi ${isMobileMenuOpen ? 'bi-x' : 'bi-list'} text-secondary-700 dark:text-secondary-300 text-xl`}></i>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-white/95 dark:bg-secondary-900/95 backdrop-blur-xl shadow-2xl">
            <div className="p-6 pt-24">
              <nav className="space-y-6">
                <button 
                  onClick={() => scrollToSection('home')}
                  className="flex items-center space-x-3 w-full text-left text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium text-lg"
                >
                  <i className="bi bi-house"></i>
                  <span>Ana Sayfa</span>
                </button>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="flex items-center space-x-3 w-full text-left text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium text-lg"
                >
                  <i className="bi bi-heart-pulse"></i>
                  <span>Hizmetler</span>
                </button>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="flex items-center space-x-3 w-full text-left text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium text-lg"
                >
                  <i className="bi bi-person"></i>
                  <span>Hakkımda</span>
                </button>
                <button 
                  onClick={() => scrollToSection('gallery')}
                  className="flex items-center space-x-3 w-full text-left text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium text-lg"
                >
                  <i className="bi bi-images"></i>
                  <span>Galeri</span>
                </button>
                <button 
                  onClick={() => scrollToSection('testimonials')}
                  className="flex items-center space-x-3 w-full text-left text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium text-lg"
                >
                  <i className="bi bi-chat-quote"></i>
                  <span>Yorumlar</span>
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="flex items-center space-x-3 w-full text-left text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium text-lg"
                >
                  <i className="bi bi-geo-alt"></i>
                  <span>İletişim</span>
                </button>
              </nav>
              
              <div className="mt-8 pt-8 border-t border-secondary-200 dark:border-secondary-700">
                <button
                  onClick={onAppointmentClick}
                  className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-6 py-4 rounded-2xl font-medium transition-all duration-200 shadow-medical"
                >
                  <i className="bi bi-calendar-check"></i>
                  <span>Randevu Al</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 sm:hidden bg-white/95 dark:bg-secondary-900/95 backdrop-blur-xl border-t border-secondary-200 dark:border-secondary-700">
        <div className="flex items-center justify-around py-2">
          <button 
            onClick={() => scrollToSection('home')}
            className="flex flex-col items-center space-y-1 p-2 text-secondary-600 dark:text-secondary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <i className="bi bi-house text-lg"></i>
            <span className="text-xs">Ana Sayfa</span>
          </button>
          <button 
            onClick={() => scrollToSection('services')}
            className="flex flex-col items-center space-y-1 p-2 text-secondary-600 dark:text-secondary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <i className="bi bi-heart-pulse text-lg"></i>
            <span className="text-xs">Hizmetler</span>
          </button>
          <button
            onClick={onAppointmentClick}
            className="flex flex-col items-center space-y-1 p-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl"
          >
            <i className="bi bi-calendar-check text-lg"></i>
            <span className="text-xs">Randevu</span>
          </button>
          <button 
            onClick={() => scrollToSection('about')}
            className="flex flex-col items-center space-y-1 p-2 text-secondary-600 dark:text-secondary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <i className="bi bi-person text-lg"></i>
            <span className="text-xs">Hakkımda</span>
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="flex flex-col items-center space-y-1 p-2 text-secondary-600 dark:text-secondary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <i className="bi bi-geo-alt text-lg"></i>
            <span className="text-xs">İletişim</span>
          </button>
        </div>
      </div>
    </>
  )
}

export default Header
