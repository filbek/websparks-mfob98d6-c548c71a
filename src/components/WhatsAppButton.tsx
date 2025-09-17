import React, { useState } from 'react'

const WhatsAppButton: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false)

  const handleClick = () => {
    const message = encodeURIComponent('Merhaba Dr. Emrah Çiçek, web sitenizden geliyorum. Bilgi almak istiyorum.')
    window.open(`https://wa.me/905551234567?text=${message}`, '_blank')
  }

  return (
    <>
      {/* Desktop WhatsApp Button */}
      <button
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="hidden sm:flex fixed bottom-6 right-6 z-40 items-center space-x-3 bg-gradient-to-r from-medical-500 to-medical-600 hover:from-medical-600 hover:to-medical-700 text-white px-6 py-4 rounded-2xl font-medium shadow-glass-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 animate-float"
        style={{ animationDelay: '1s' }}
      >
        <i className="bi bi-whatsapp text-2xl"></i>
        <span className={`transition-all duration-300 ${isHovered ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0'} absolute left-16 whitespace-nowrap`}>
          WhatsApp Destek
        </span>
      </button>

      {/* Mobile WhatsApp Button */}
      <button
        onClick={handleClick}
        className="sm:hidden fixed bottom-20 right-4 z-40 w-14 h-14 bg-gradient-to-r from-medical-500 to-medical-600 hover:from-medical-600 hover:to-medical-700 text-white rounded-full shadow-glass-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center animate-pulse-slow"
      >
        <i className="bi bi-whatsapp text-2xl"></i>
      </button>

      {/* Floating Tooltip for Mobile */}
      <div className="sm:hidden fixed bottom-32 right-4 z-30 bg-white dark:bg-secondary-800 text-secondary-900 dark:text-white px-3 py-2 rounded-xl shadow-glass text-sm font-medium opacity-0 animate-fade-in pointer-events-none">
        WhatsApp Destek
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white dark:border-t-secondary-800"></div>
      </div>
    </>
  )
}

export default WhatsAppButton
