import React, { useState, useEffect } from 'react'

const Testimonials: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('testimonials')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const testimonials = [
    {
      id: 1,
      name: 'Ayşe Kaya',
      location: 'İstanbul',
      rating: 5,
      date: '15 Ocak 2024',
      comment: 'Dr. Emrah Çiçek ile burun estetiği operasyonumu yaptırdım. Hem operasyon öncesi hem sonrası süreçte çok ilgili ve profesyoneldi. Sonuçtan çok memnunum.',
      treatment: 'Rinoplasti',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 2,
      name: 'Mehmet Demir',
      location: 'Ankara',
      rating: 5,
      date: '8 Şubat 2024',
      comment: 'Yıllardır çektiğim sinüzit problemim Dr. Çiçek sayesinde çözüldü. Endoskopik sinüs cerrahisi sonrası nefes almakta hiç zorluk yaşamıyorum.',
      treatment: 'Sinüs Cerrahisi',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 3,
      name: 'Fatma Özkan',
      location: 'İzmir',
      rating: 5,
      date: '22 Mart 2024',
      comment: 'Oğlumun kepçe kulak problemi için Dr. Çiçek ile görüştük. Çok sabırlı ve anlayışlıydı. Operasyon çok başarılı geçti, sonuçtan çok memnunuz.',
      treatment: 'Otoplasti',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 4,
      name: 'Ali Yılmaz',
      location: 'Bursa',
      rating: 5,
      date: '5 Nisan 2024',
      comment: 'Ses kısıklığı problemim için Dr. Çiçek ile tedavi gördüm. Çok detaylı muayene yaptı ve tedavi planını açık bir şekilde anlattı. Sesim tamamen düzeldi.',
      treatment: 'Ses Bozukluğu Tedavisi',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 5,
      name: 'Zeynep Arslan',
      location: 'Antalya',
      rating: 5,
      date: '18 Mayıs 2024',
      comment: 'Kronik kulak enfeksiyonum için Dr. Çiçek ile görüştüm. Çok profesyonel yaklaşımı var. Tedavi sonrası hiç problem yaşamadım.',
      treatment: 'Kulak Enfeksiyonu',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 6,
      name: 'Hasan Kılıç',
      location: 'Adana',
      rating: 5,
      date: '3 Haziran 2024',
      comment: 'Horlama problemim için uyku apnesi tedavisi gördüm. Dr. Çiçek çok deneyimli ve güvenilir. Artık rahat uyuyabiliyorum.',
      treatment: 'Uyku Apnesi',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    }
  ]

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [testimonials.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <i
        key={index}
        className={`bi bi-star-fill ${
          index < rating ? 'text-accent-500' : 'text-secondary-300 dark:text-secondary-600'
        }`}
      ></i>
    ))
  }

  return (
    <section id="testimonials" className="py-20 sm:py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-trust-50/20 to-transparent dark:via-trust-900/10"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-trust-100 dark:bg-trust-900/30 text-trust-700 dark:text-trust-300 text-sm font-medium mb-4">
            <i className="bi bi-chat-quote mr-2"></i>
            Hasta Yorumları
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-secondary-900 dark:text-white mb-6">
            Hastalarımız Ne Diyor?
          </h2>
          <p className="text-lg sm:text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto leading-relaxed">
            Gerçek hasta deneyimleri ve memnuniyet oranımız %98 üzerinde. 
            Tedavi sürecindeki profesyonel yaklaşımımızı hastalarımızın gözünden okuyun.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className={`relative transition-all duration-1000 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="overflow-hidden rounded-3xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0">
                  <div className="bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-glass-lg mx-4">
                    <div className="grid lg:grid-cols-3 gap-8 items-center">
                      {/* Patient Info */}
                      <div className="text-center lg:text-left">
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-24 h-24 rounded-full mx-auto lg:mx-0 mb-4 shadow-lg"
                          crossOrigin="anonymous"
                        />
                        <h3 className="text-xl font-heading font-bold text-secondary-900 dark:text-white mb-2">
                          {testimonial.name}
                        </h3>
                        <p className="text-secondary-600 dark:text-secondary-400 mb-2">
                          <i className="bi bi-geo-alt mr-1"></i>
                          {testimonial.location}
                        </p>
                        <div className="flex justify-center lg:justify-start space-x-1 mb-2">
                          {renderStars(testimonial.rating)}
                        </div>
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm">
                          <i className="bi bi-heart-pulse mr-1"></i>
                          {testimonial.treatment}
                        </span>
                      </div>

                      {/* Comment */}
                      <div className="lg:col-span-2">
                        <div className="relative">
                          <i className="bi bi-quote text-6xl text-primary-200 dark:text-primary-800 absolute -top-4 -left-2"></i>
                          <blockquote className="text-lg sm:text-xl text-secondary-700 dark:text-secondary-300 leading-relaxed italic pl-8">
                            {testimonial.comment}
                          </blockquote>
                        </div>
                        <div className="flex items-center justify-between mt-6 pt-6 border-t border-secondary-200 dark:border-secondary-700">
                          <span className="text-sm text-secondary-500 dark:text-secondary-400">
                            <i className="bi bi-calendar3 mr-1"></i>
                            {testimonial.date}
                          </span>
                          <div className="flex items-center space-x-2 text-sm text-medical-600 dark:text-medical-400">
                            <i className="bi bi-shield-check"></i>
                            <span>Doğrulanmış Hasta</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/80 dark:bg-secondary-800/80 backdrop-blur-sm rounded-full shadow-glass hover:shadow-lg transition-all duration-200 flex items-center justify-center group"
          >
            <i className="bi bi-chevron-left text-secondary-600 dark:text-secondary-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors"></i>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/80 dark:bg-secondary-800/80 backdrop-blur-sm rounded-full shadow-glass hover:shadow-lg transition-all duration-200 flex items-center justify-center group"
          >
            <i className="bi bi-chevron-right text-secondary-600 dark:text-secondary-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors"></i>
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentSlide
                    ? 'bg-primary-500 w-8'
                    : 'bg-secondary-300 dark:bg-secondary-600 hover:bg-primary-300 dark:hover:bg-primary-700'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 transition-all duration-1000 delay-400 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              5000+
            </div>
            <div className="text-secondary-600 dark:text-secondary-400 font-medium">
              Mutlu Hasta
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-medical-600 dark:text-medical-400 mb-2">
              98%
            </div>
            <div className="text-secondary-600 dark:text-secondary-400 font-medium">
              Memnuniyet
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-accent-600 dark:text-accent-400 mb-2">
              4.9
            </div>
            <div className="text-secondary-600 dark:text-secondary-400 font-medium">
              Ortalama Puan
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-trust-600 dark:text-trust-400 mb-2">
              15+
            </div>
            <div className="text-secondary-600 dark:text-secondary-400 font-medium">
              Yıl Deneyim
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
