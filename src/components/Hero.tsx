import React, { useEffect, useState } from 'react'

interface HeroProps {
  onAppointmentClick: () => void
}

const Hero: React.FC<HeroProps> = ({ onAppointmentClick }) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Merhaba Dr. Emrah Çiçek, randevu almak istiyorum.')
    window.open(`https://wa.me/905551234567?text=${message}`, '_blank')
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 sm:pt-22 md:pt-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-hero-gradient"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-medical-200/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className={`text-center lg:text-left transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="mb-6">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
                <i className="bi bi-award mr-2"></i>
                Yardımcı Doçent Doktor
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-secondary-900 dark:text-white mb-6 leading-tight">
              Dr. Emrah
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-medical-500">
                Çiçek
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-secondary-600 dark:text-secondary-300 mb-8 leading-relaxed">
              Kulak Burun Boğaz alanında <span className="font-semibold text-primary-600 dark:text-primary-400">15+ yıllık deneyim</span> ile 
              modern teknoloji ve güvenilir tedavi yaklaşımı
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-10">
              <div className="flex items-center space-x-2 bg-white/60 dark:bg-secondary-800/60 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-glass">
                <i className="bi bi-people text-primary-500"></i>
                <span className="text-sm font-medium text-secondary-700 dark:text-secondary-300">5000+ Hasta</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/60 dark:bg-secondary-800/60 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-glass">
                <i className="bi bi-star-fill text-accent-500"></i>
                <span className="text-sm font-medium text-secondary-700 dark:text-secondary-300">4.9/5 Puan</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/60 dark:bg-secondary-800/60 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-glass">
                <i className="bi bi-shield-check text-medical-500"></i>
                <span className="text-sm font-medium text-secondary-700 dark:text-secondary-300">KBB Derneği Üyesi</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={onAppointmentClick}
                className="group flex items-center justify-center space-x-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-medical hover:shadow-lg transform hover:scale-105"
              >
                <i className="bi bi-calendar-check text-xl group-hover:scale-110 transition-transform"></i>
                <span>Randevu Al</span>
              </button>
              
              <button
                onClick={handleWhatsAppClick}
                className="group flex items-center justify-center space-x-3 bg-white/80 dark:bg-secondary-800/80 backdrop-blur-sm hover:bg-white dark:hover:bg-secondary-700 text-secondary-700 dark:text-secondary-300 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-glass hover:shadow-lg border border-secondary-200 dark:border-secondary-600"
              >
                <i className="bi bi-whatsapp text-xl text-medical-500 group-hover:scale-110 transition-transform"></i>
                <span>WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Doctor Image */}
          <div className={`relative transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <div className="relative">
              {/* Background Decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-medical-500/20 rounded-3xl transform rotate-6"></div>
              <div className="absolute inset-0 bg-gradient-to-tl from-accent-500/20 to-trust-500/20 rounded-3xl transform -rotate-6"></div>
              
              {/* Main Image Container */}
              <div className="relative bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl rounded-3xl p-8 shadow-glass-lg">
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Dr. Emrah Çiçek - KBB Uzmanı"
                  className="w-full h-auto rounded-2xl shadow-lg"
                  crossOrigin="anonymous"
                />
                
                {/* Floating Stats */}
                <div className="absolute -top-4 -right-4 bg-white dark:bg-secondary-800 rounded-2xl p-4 shadow-glass animate-float">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">15+</div>
                    <div className="text-sm text-secondary-600 dark:text-secondary-400">Yıl Deneyim</div>
                  </div>
                </div>
                
                <div className="absolute -bottom-4 -left-4 bg-white dark:bg-secondary-800 rounded-2xl p-4 shadow-glass animate-float" style={{ animationDelay: '1s' }}>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-medical-600 dark:text-medical-400">5K+</div>
                    <div className="text-sm text-secondary-600 dark:text-secondary-400">Başarılı Vaka</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-secondary-400 dark:border-secondary-500 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-secondary-400 dark:bg-secondary-500 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
