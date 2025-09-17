import React, { useState, useEffect } from 'react'

const Clinic: React.FC = () => {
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

    const element = document.getElementById('clinic')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const clinicInfo = {
    name: 'Dr. Emrah Çiçek KBB Kliniği',
    address: 'Örnek Mahallesi, Sağlık Sokak No:1, Şişli/İstanbul',
    phone: '+90 555 123 45 67',
    email: 'info@dremrahcicek.com',
    workingHours: {
      weekdays: 'Pazartesi - Cuma: 09:00 - 18:00',
      saturday: 'Cumartesi: 09:00 - 15:00',
      sunday: 'Pazar: Kapalı'
    }
  }

  const transportOptions = [
    {
      icon: 'bi-bus-front',
      title: 'Otobüs',
      description: '28, 30, 42 numaralı otobüsler',
      detail: 'Şişli Camii durağında inin'
    },
    {
      icon: 'bi-train-front',
      title: 'Metro',
      description: 'M2 Şişli-Mecidiyeköy Metro',
      detail: 'Şişli-Mecidiyeköy çıkışı 200m'
    },
    {
      icon: 'bi-car-front',
      title: 'Otopark',
      description: 'Ücretsiz vale hizmeti',
      detail: 'Klinik binası altında kapalı otopark'
    },
    {
      icon: 'bi-taxi-front',
      title: 'Taksi/Uber',
      description: 'Kolay ulaşım',
      detail: 'Ana cadde üzerinde, kolay bulunur'
    }
  ]

  const beforeVisitChecklist = [
    'Kimlik belgenizi yanınıza alın',
    'Sigorta kartınızı getirmeyi unutmayın',
    'Önceki tetkik sonuçlarınızı getirin',
    'İlaç listesi varsa yanınızda bulundurun',
    'Randevu saatinizden 15 dk önce gelin',
    'Maske takarak kliniğe gelin'
  ]

  const handleDirections = () => {
    const address = encodeURIComponent(clinicInfo.address)
    window.open(`https://maps.google.com/maps?q=${address}`, '_blank')
  }

  const handleCall = () => {
    window.open(`tel:${clinicInfo.phone}`, '_self')
  }

  const handleEmail = () => {
    window.open(`mailto:${clinicInfo.email}`, '_self')
  }

  return (
    <section id="clinic" className="py-20 sm:py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-50/20 to-transparent dark:via-primary-900/10"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
            <i className="bi bi-geo-alt mr-2"></i>
            Klinik Bilgileri
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-secondary-900 dark:text-white mb-6">
            Kliniğimize Hoş Geldiniz
          </h2>
          <p className="text-lg sm:text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto leading-relaxed">
            Modern teknoloji ile donatılmış kliniğimizde, konforlu ve güvenli bir tedavi ortamı sunuyoruz.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Map and Location Info */}
          <div className={`transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            {/* Map Container */}
            <div className="bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl rounded-3xl p-6 shadow-glass-lg mb-8">
              <div className="relative h-80 rounded-2xl overflow-hidden bg-secondary-100 dark:bg-secondary-700">
                {/* Map Placeholder - In real implementation, use Google Maps embed */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <i className="bi bi-geo-alt text-6xl text-primary-500 mb-4"></i>
                    <p className="text-secondary-600 dark:text-secondary-400 mb-4">
                      Harita yükleniyor...
                    </p>
                    <button
                      onClick={handleDirections}
                      className="inline-flex items-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-xl font-medium transition-colors"
                    >
                      <i className="bi bi-map"></i>
                      <span>Google Maps'te Aç</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl rounded-3xl p-6 shadow-glass">
              <h3 className="text-xl font-heading font-bold text-secondary-900 dark:text-white mb-6">
                İletişim Bilgileri
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <i className="bi bi-geo-alt text-primary-600 dark:text-primary-400"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-900 dark:text-white mb-1">Adres</h4>
                    <p className="text-secondary-600 dark:text-secondary-300">{clinicInfo.address}</p>
                    <button
                      onClick={handleDirections}
                      className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm mt-1 transition-colors"
                    >
                      Yol tarifi al →
                    </button>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-medical-100 dark:bg-medical-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <i className="bi bi-telephone text-medical-600 dark:text-medical-400"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-900 dark:text-white mb-1">Telefon</h4>
                    <button
                      onClick={handleCall}
                      className="text-secondary-600 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      {clinicInfo.phone}
                    </button>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <i className="bi bi-envelope text-accent-600 dark:text-accent-400"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-900 dark:text-white mb-1">E-posta</h4>
                    <button
                      onClick={handleEmail}
                      className="text-secondary-600 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      {clinicInfo.email}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Working Hours and Transport */}
          <div className={`space-y-8 transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            {/* Working Hours */}
            <div className="bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl rounded-3xl p-6 shadow-glass">
              <h3 className="text-xl font-heading font-bold text-secondary-900 dark:text-white mb-6">
                Çalışma Saatleri
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <i className="bi bi-calendar-week text-primary-600 dark:text-primary-400"></i>
                    <span className="font-medium text-secondary-900 dark:text-white">Hafta İçi</span>
                  </div>
                  <span className="text-secondary-600 dark:text-secondary-300">{clinicInfo.workingHours.weekdays}</span>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-medical-50 dark:bg-medical-900/20 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <i className="bi bi-calendar-day text-medical-600 dark:text-medical-400"></i>
                    <span className="font-medium text-secondary-900 dark:text-white">Cumartesi</span>
                  </div>
                  <span className="text-secondary-600 dark:text-secondary-300">{clinicInfo.workingHours.saturday}</span>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-secondary-100 dark:bg-secondary-700 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <i className="bi bi-calendar-x text-secondary-600 dark:text-secondary-400"></i>
                    <span className="font-medium text-secondary-900 dark:text-white">Pazar</span>
                  </div>
                  <span className="text-secondary-600 dark:text-secondary-300">{clinicInfo.workingHours.sunday}</span>
                </div>
              </div>
            </div>

            {/* Transportation */}
            <div className="bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl rounded-3xl p-6 shadow-glass">
              <h3 className="text-xl font-heading font-bold text-secondary-900 dark:text-white mb-6">
                Ulaşım Seçenekleri
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {transportOptions.map((option, index) => (
                  <div key={index} className="p-4 bg-secondary-50 dark:bg-secondary-700/50 rounded-xl">
                    <div className="flex items-center space-x-3 mb-2">
                      <i className={`${option.icon} text-primary-600 dark:text-primary-400 text-xl`}></i>
                      <h4 className="font-semibold text-secondary-900 dark:text-white">{option.title}</h4>
                    </div>
                    <p className="text-sm text-secondary-600 dark:text-secondary-300 mb-1">
                      {option.description}
                    </p>
                    <p className="text-xs text-secondary-500 dark:text-secondary-400">
                      {option.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Before Visit Checklist */}
            <div className="bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl rounded-3xl p-6 shadow-glass">
              <h3 className="text-xl font-heading font-bold text-secondary-900 dark:text-white mb-6">
                Gelmeden Önce Kontrol Listesi
              </h3>
              
              <div className="space-y-3">
                {beforeVisitChecklist.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <i className="bi bi-check-circle-fill text-medical-500 flex-shrink-0"></i>
                    <span className="text-secondary-600 dark:text-secondary-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className={`mt-16 transition-all duration-1000 delay-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="bg-gradient-to-r from-primary-500/10 to-medical-500/10 dark:from-primary-900/20 dark:to-medical-900/20 rounded-3xl p-8 backdrop-blur-sm border border-primary-200/20 dark:border-primary-700/20">
            <div className="text-center mb-8">
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-secondary-900 dark:text-white mb-4">
                Hızlı İşlemler
              </h3>
              <p className="text-secondary-600 dark:text-secondary-300">
                Size en uygun seçeneği kullanarak bizimle iletişime geçin.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <button
                onClick={handleCall}
                className="flex flex-col items-center space-y-3 p-6 bg-white/60 dark:bg-secondary-800/60 backdrop-blur-sm rounded-2xl hover:bg-white dark:hover:bg-secondary-700 transition-all duration-300 shadow-glass hover:shadow-lg transform hover:scale-105"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-medical">
                  <i className="bi bi-telephone text-white text-2xl"></i>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-secondary-900 dark:text-white mb-1">Hemen Ara</h4>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">Acil durumlar için</p>
                </div>
              </button>

              <button
                onClick={() => {
                  const message = encodeURIComponent('Merhaba Dr. Emrah Çiçek, klinik hakkında bilgi almak istiyorum.')
                  window.open(`https://wa.me/905551234567?text=${message}`, '_blank')
                }}
                className="flex flex-col items-center space-y-3 p-6 bg-white/60 dark:bg-secondary-800/60 backdrop-blur-sm rounded-2xl hover:bg-white dark:hover:bg-secondary-700 transition-all duration-300 shadow-glass hover:shadow-lg transform hover:scale-105"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-medical-500 to-medical-600 rounded-2xl flex items-center justify-center shadow-medical">
                  <i className="bi bi-whatsapp text-white text-2xl"></i>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-secondary-900 dark:text-white mb-1">WhatsApp</h4>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">Hızlı mesajlaşma</p>
                </div>
              </button>

              <button
                onClick={handleDirections}
                className="flex flex-col items-center space-y-3 p-6 bg-white/60 dark:bg-secondary-800/60 backdrop-blur-sm rounded-2xl hover:bg-white dark:hover:bg-secondary-700 transition-all duration-300 shadow-glass hover:shadow-lg transform hover:scale-105"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center shadow-medical">
                  <i className="bi bi-map text-white text-2xl"></i>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-secondary-900 dark:text-white mb-1">Yol Tarifi</h4>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">Google Maps ile</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Clinic
