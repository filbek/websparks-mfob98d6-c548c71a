import React, { useState, useEffect } from 'react'

interface ServicesProps {
  onAppointmentClick: () => void
}

const Services: React.FC<ServicesProps> = ({ onAppointmentClick }) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('services')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const services = [
    {
      icon: 'bi-ear',
      title: 'Kulak Hastalıkları',
      description: 'İşitme kaybı, kulak enfeksiyonları, tinnitus ve diğer kulak problemlerinin modern yöntemlerle tedavisi.',
      features: ['İşitme Testi', 'Kulak Enfeksiyonu', 'Tinnitus Tedavisi', 'Kulak Temizliği']
    },
    {
      icon: 'bi-lungs',
      title: 'Burun Hastalıkları',
      description: 'Sinüzit, burun tıkanıklığı, burun estetiği ve nefes alma problemlerinin çözümü.',
      features: ['Sinüzit Tedavisi', 'Burun Estetiği', 'Septum Deviasyonu', 'Polip Tedavisi']
    },
    {
      icon: 'bi-chat-dots',
      title: 'Boğaz Hastalıkları',
      description: 'Ses kısıklığı, yutma güçlüğü, boğaz enfeksiyonları ve ses bozukluklarının tedavisi.',
      features: ['Ses Bozuklukları', 'Boğaz Enfeksiyonu', 'Yutma Güçlüğü', 'Ses Terapisi']
    },
    {
      icon: 'bi-moon-stars',
      title: 'Uyku Apnesi',
      description: 'Horlama ve uyku apnesi problemlerinin tanı ve tedavisinde uzman yaklaşım.',
      features: ['Horlama Tedavisi', 'Uyku Testi', 'CPAP Tedavisi', 'Cerrahi Seçenekler']
    },
    {
      icon: 'bi-scissors',
      title: 'Estetik Operasyonlar',
      description: 'Burun estetiği, kulak estetiği ve yüz bölgesi estetik müdahaleleri.',
      features: ['Rinoplasti', 'Otoplasti', 'Facelift', 'Botoks Uygulaması']
    },
    {
      icon: 'bi-shield-plus',
      title: 'Pediatrik KBB',
      description: 'Çocuklarda görülen KBB hastalıklarının özel yaklaşımla tedavisi.',
      features: ['Çocuk Kulak Enfeksiyonu', 'Adenoid', 'Bademcik', 'İşitme Problemleri']
    }
  ]

  return (
    <section id="services" className="py-20 sm:py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-50/30 to-transparent dark:via-primary-900/10"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
            <i className="bi bi-heart-pulse mr-2"></i>
            Tedavi Alanlarımız
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-secondary-900 dark:text-white mb-6">
            KBB Hizmetlerimiz
          </h2>
          <p className="text-lg sm:text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto leading-relaxed">
            Modern teknoloji ve deneyimli yaklaşımla, kulak burun boğaz alanındaki tüm problemleriniz için 
            kapsamlı tedavi seçenekleri sunuyoruz.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl rounded-3xl p-8 shadow-glass hover:shadow-glass-lg transition-all duration-500 hover:scale-105 border border-white/20 dark:border-secondary-700/20 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-medical-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-medical">
                <i className={`${service.icon} text-white text-2xl`}></i>
              </div>

              {/* Content */}
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-secondary-900 dark:text-white mb-4">
                {service.title}
              </h3>
              <p className="text-secondary-600 dark:text-secondary-300 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-8">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-secondary-600 dark:text-secondary-400">
                    <i className="bi bi-check-circle-fill text-medical-500 mr-2"></i>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={onAppointmentClick}
                  className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-4 py-3 rounded-xl font-medium transition-all duration-200 shadow-medical hover:shadow-lg transform hover:scale-105"
                >
                  <i className="bi bi-calendar-check"></i>
                  <span>Randevu</span>
                </button>
                <button
                  onClick={() => {
                    const message = encodeURIComponent(`Merhaba Dr. Emrah Çiçek, ${service.title} hakkında bilgi almak istiyorum.`)
                    window.open(`https://wa.me/905551234567?text=${message}`, '_blank')
                  }}
                  className="flex-1 flex items-center justify-center space-x-2 bg-white/80 dark:bg-secondary-700/80 backdrop-blur-sm hover:bg-white dark:hover:bg-secondary-600 text-secondary-700 dark:text-secondary-300 px-4 py-3 rounded-xl font-medium transition-all duration-200 shadow-glass border border-secondary-200 dark:border-secondary-600"
                >
                  <i className="bi bi-whatsapp text-medical-500"></i>
                  <span>Sor</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="bg-gradient-to-r from-primary-500/10 to-medical-500/10 dark:from-primary-900/20 dark:to-medical-900/20 rounded-3xl p-8 backdrop-blur-sm border border-primary-200/20 dark:border-primary-700/20">
            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-secondary-900 dark:text-white mb-4">
              Hangi tedaviye ihtiyacınız var?
            </h3>
            <p className="text-secondary-600 dark:text-secondary-300 mb-6 max-w-2xl mx-auto">
              Size en uygun tedavi planını belirlemek için detaylı muayene ve konsültasyon hizmeti sunuyoruz.
            </p>
            <button
              onClick={onAppointmentClick}
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-medical hover:shadow-lg transform hover:scale-105"
            >
              <i className="bi bi-calendar-check text-xl"></i>
              <span>Ücretsiz Konsültasyon</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
