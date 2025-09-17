import React, { useState, useEffect } from 'react'

const About: React.FC = () => {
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

    const element = document.getElementById('about')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const achievements = [
    {
      icon: 'bi-award',
      title: 'Akademik Unvan',
      description: 'Yardımcı Doçent Doktor',
      detail: 'İstanbul Üniversitesi Tıp Fakültesi'
    },
    {
      icon: 'bi-journal-medical',
      title: 'Yayınlar',
      description: '25+ Bilimsel Makale',
      detail: 'Uluslararası dergilerde yayınlanmış'
    },
    {
      icon: 'bi-people',
      title: 'Hasta Memnuniyeti',
      description: '%98 Memnuniyet',
      detail: '5000+ başarılı tedavi'
    },
    {
      icon: 'bi-globe',
      title: 'Uluslararası Deneyim',
      description: 'Avrupa Eğitimi',
      detail: 'Almanya ve İngiltere stajları'
    }
  ]

  const memberships = [
    'Türk Kulak Burun Boğaz Derneği',
    'Avrupa Rinoloji Derneği',
    'Uluslararası Otolaryngoloji Derneği',
    'Türk Tıp Derneği',
    'İstanbul Tabip Odası'
  ]

  const expertise = [
    'Endoskopik Sinüs Cerrahisi',
    'Rinoplasti (Burun Estetiği)',
    'Mikroskopik Kulak Cerrahisi',
    'Ses Bozuklukları Tedavisi',
    'Uyku Apnesi Cerrahisi',
    'Pediatrik KBB'
  ]

  return (
    <section id="about" className="py-20 sm:py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary-50/30 to-transparent dark:via-secondary-900/30"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-secondary-100 dark:bg-secondary-800/50 text-secondary-700 dark:text-secondary-300 text-sm font-medium mb-4">
            <i className="bi bi-person-badge mr-2"></i>
            Doktor Hakkında
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-secondary-900 dark:text-white mb-6">
            Dr. Emrah Çiçek
          </h2>
          <p className="text-lg sm:text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto leading-relaxed">
            15 yılı aşkın deneyimi ile KBB alanında uzmanlaşmış, akademik kariyeri ve klinik pratiği 
            bir arada yürüten deneyimli bir hekimim.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Doctor Image and Info */}
          <div className={`transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <div className="relative">
              <div className="bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl rounded-3xl p-8 shadow-glass-lg">
                <img
                  src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Dr. Emrah Çiçek - Muayenehane"
                  className="w-full h-auto rounded-2xl shadow-lg mb-6"
                  crossOrigin="anonymous"
                />
                
                <div className="text-center">
                  <h3 className="text-2xl font-heading font-bold text-secondary-900 dark:text-white mb-2">
                    Yrd.Doç.Dr. Emrah Çiçek
                  </h3>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mb-4">
                    Kulak Burun Boğaz Uzmanı
                  </p>
                  <div className="flex justify-center space-x-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">15+</div>
                      <div className="text-sm text-secondary-600 dark:text-secondary-400">Yıl Deneyim</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-medical-600 dark:text-medical-400">5K+</div>
                      <div className="text-sm text-secondary-600 dark:text-secondary-400">Hasta</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent-600 dark:text-accent-400">25+</div>
                      <div className="text-sm text-secondary-600 dark:text-secondary-400">Yayın</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className={`transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <div className="space-y-6">
              <div className="bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl rounded-2xl p-6 shadow-glass">
                <h4 className="text-xl font-heading font-bold text-secondary-900 dark:text-white mb-4">
                  Eğitim ve Kariyer
                </h4>
                <div className="space-y-3 text-secondary-600 dark:text-secondary-300">
                  <p className="flex items-start">
                    <i className="bi bi-mortarboard text-primary-500 mr-3 mt-1"></i>
                    <span><strong>İstanbul Üniversitesi Tıp Fakültesi</strong> - Tıp Doktoru (2008)</span>
                  </p>
                  <p className="flex items-start">
                    <i className="bi bi-hospital text-primary-500 mr-3 mt-1"></i>
                    <span><strong>Hacettepe Üniversitesi</strong> - KBB Uzmanlığı (2013)</span>
                  </p>
                  <p className="flex items-start">
                    <i className="bi bi-award text-primary-500 mr-3 mt-1"></i>
                    <span><strong>İstanbul Üniversitesi</strong> - Yardımcı Doçentlik (2018)</span>
                  </p>
                </div>
              </div>

              <div className="bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl rounded-2xl p-6 shadow-glass">
                <h4 className="text-xl font-heading font-bold text-secondary-900 dark:text-white mb-4">
                  Uzmanlık Alanları
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {expertise.map((item, index) => (
                    <div key={index} className="flex items-center text-secondary-600 dark:text-secondary-300">
                      <i className="bi bi-check-circle-fill text-medical-500 mr-2"></i>
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl rounded-2xl p-6 shadow-glass">
                <h4 className="text-xl font-heading font-bold text-secondary-900 dark:text-white mb-4">
                  Tedavi Felsefem
                </h4>
                <p className="text-secondary-600 dark:text-secondary-300 leading-relaxed">
                  Her hastamı biricik kabul ederek, kişiye özel tedavi planları hazırlıyorum. 
                  Modern teknoloji ile geleneksel hekimlik sanatını birleştirerek, en etkili 
                  ve güvenli tedavi yöntemlerini sunmaya odaklanıyorum.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl rounded-2xl p-6 shadow-glass hover:shadow-glass-lg transition-all duration-500 hover:scale-105 text-center ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${600 + index * 100}ms` }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-medical-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-medical">
                <i className={`${achievement.icon} text-white text-2xl`}></i>
              </div>
              <h4 className="text-lg font-heading font-bold text-secondary-900 dark:text-white mb-2">
                {achievement.title}
              </h4>
              <p className="text-primary-600 dark:text-primary-400 font-semibold mb-2">
                {achievement.description}
              </p>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                {achievement.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Strip - Memberships */}
        <div className={`transition-all duration-1000 delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="bg-gradient-to-r from-primary-500/10 to-medical-500/10 dark:from-primary-900/20 dark:to-medical-900/20 rounded-3xl p-8 backdrop-blur-sm border border-primary-200/20 dark:border-primary-700/20">
            <h3 className="text-2xl font-heading font-bold text-secondary-900 dark:text-white text-center mb-8">
              Üyelikler ve Sertifikalar
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {memberships.map((membership, index) => (
                <div key={index} className="flex items-center space-x-3 bg-white/50 dark:bg-secondary-800/50 rounded-xl p-4">
                  <i className="bi bi-shield-check text-primary-500 text-xl"></i>
                  <span className="text-secondary-700 dark:text-secondary-300 font-medium">
                    {membership}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
