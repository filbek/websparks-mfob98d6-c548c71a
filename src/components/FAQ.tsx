import React, { useState, useEffect } from 'react'

const FAQ: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [openItems, setOpenItems] = useState<number[]>([0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('faq')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    )
  }

  const faqItems = [
    {
      question: 'Randevu almak için ne yapmalıyım?',
      answer: 'Randevu almak için web sitemizdeki randevu formunu doldurabilir, WhatsApp hattımızdan mesaj gönderebilir veya telefon ile arayabilirsiniz. Genellikle aynı gün veya ertesi gün randevu verebiliyoruz.',
      cta: { text: 'Randevu Al', action: 'appointment' }
    },
    {
      question: 'Muayene ücreti ne kadar?',
      answer: 'Muayene ücretimiz güncel SGK ve özel sigorta tarifelerine göre belirlenmektedir. Detaylı bilgi için lütfen kliniğimizi arayınız. İlk konsültasyon ücretsizdir.',
      cta: { text: 'Fiyat Bilgisi Al', action: 'whatsapp' }
    },
    {
      question: 'Hangi sigorta ve SGK anlaşmalarınız var?',
      answer: 'SGK ve tüm özel sigorta şirketleri ile anlaşmalıyız. Ayrıca nakit ödeme seçenekleri de mevcuttur. Sigorta durumunuzu randevu alırken belirtmeniz yeterlidir.',
      cta: { text: 'Sigorta Bilgisi', action: 'whatsapp' }
    },
    {
      question: 'Operasyon sonrası kontroller nasıl yapılır?',
      answer: 'Operasyon sonrası kontroller operasyon türüne göre değişir. Genellikle 1. gün, 1. hafta, 1. ay ve 3. ay kontrollerimiz vardır. Tüm kontroller ücretsizdir ve randevu ile yapılır.',
      cta: { text: 'Kontrol Randevusu', action: 'appointment' }
    },
    {
      question: 'Burun estetiği operasyonu ne kadar sürer?',
      answer: 'Rinoplasti operasyonu genellikle 2-3 saat sürmektedir. Operasyon sonrası 1 gece hastanede kalmanız önerilir. Tam iyileşme süreci 6-12 ay arasında değişir.',
      cta: { text: 'Rinoplasti Bilgisi', action: 'whatsapp' }
    },
    {
      question: 'Çocuk hastalar için özel yaklaşımınız var mı?',
      answer: 'Evet, pediatrik KBB konusunda özel deneyimimiz vardır. Çocuk hastalarımız için oyun terapisi destekli muayene odamız ve çocuk dostu yaklaşımımız mevcuttur.',
      cta: { text: 'Çocuk KBB Bilgisi', action: 'whatsapp' }
    },
    {
      question: 'Uyku apnesi tedavisi nasıl yapılır?',
      answer: 'Uyku apnesi tedavisi önce detaylı uyku testi ile başlar. Tedavi seçenekleri arasında CPAP cihazı, oral apareyler ve cerrahi müdahaleler bulunur. Size en uygun yöntemi birlikte belirleriz.',
      cta: { text: 'Uyku Apnesi Bilgisi', action: 'whatsapp' }
    },
    {
      question: 'Ses bozukluğu tedavisi ne kadar sürer?',
      answer: 'Ses bozukluğu tedavisi nedenine göre değişir. Ses terapisi 4-8 hafta, cerrahi müdahale gerekiyorsa iyileşme 2-4 hafta sürer. Erken tanı çok önemlidir.',
      cta: { text: 'Ses Tedavisi Bilgisi', action: 'whatsapp' }
    }
  ]

  const handleCTAClick = (action: string) => {
    if (action === 'appointment') {
      // Trigger appointment modal
      const event = new CustomEvent('openAppointment')
      window.dispatchEvent(event)
    } else if (action === 'whatsapp') {
      const message = encodeURIComponent('Merhaba Dr. Emrah Çiçek, SSS bölümünden geliyorum. Bilgi almak istiyorum.')
      window.open(`https://wa.me/905551234567?text=${message}`, '_blank')
    }
  }

  return (
    <section id="faq" className="py-20 sm:py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-50/20 to-transparent dark:via-accent-900/10"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-300 text-sm font-medium mb-4">
            <i className="bi bi-question-circle mr-2"></i>
            Sıkça Sorulan Sorular
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-secondary-900 dark:text-white mb-6">
            Merak Ettikleriniz
          </h2>
          <p className="text-lg sm:text-xl text-secondary-600 dark:text-secondary-300 leading-relaxed">
            En çok sorulan sorular ve detaylı cevapları. Aradığınız cevabı bulamazsanız 
            bizimle iletişime geçmekten çekinmeyin.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className={`bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl rounded-2xl shadow-glass hover:shadow-glass-lg transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 rounded-2xl"
              >
                <h3 className="text-lg sm:text-xl font-heading font-semibold text-secondary-900 dark:text-white pr-4">
                  {item.question}
                </h3>
                <div className={`flex-shrink-0 w-8 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center transition-transform duration-300 ${
                  openItems.includes(index) ? 'rotate-180' : ''
                }`}>
                  <i className="bi bi-chevron-down text-primary-600 dark:text-primary-400"></i>
                </div>
              </button>
              
              <div className={`overflow-hidden transition-all duration-500 ${
                openItems.includes(index) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <div className="px-6 pb-6">
                  <div className="border-t border-secondary-200 dark:border-secondary-700 pt-4">
                    <p className="text-secondary-600 dark:text-secondary-300 leading-relaxed mb-4">
                      {item.answer}
                    </p>
                    {item.cta && (
                      <button
                        onClick={() => handleCTAClick(item.cta.action)}
                        className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-4 py-2 rounded-xl font-medium transition-all duration-200 shadow-medical hover:shadow-lg transform hover:scale-105"
                      >
                        <i className={`bi ${item.cta.action === 'appointment' ? 'bi-calendar-check' : 'bi-whatsapp'}`}></i>
                        <span>{item.cta.text}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-800 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="bg-gradient-to-r from-primary-500/10 to-medical-500/10 dark:from-primary-900/20 dark:to-medical-900/20 rounded-3xl p-8 backdrop-blur-sm border border-primary-200/20 dark:border-primary-700/20">
            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-secondary-900 dark:text-white mb-4">
              Sorunuz mu var?
            </h3>
            <p className="text-secondary-600 dark:text-secondary-300 mb-6 max-w-2xl mx-auto">
              Aradığınız cevabı bulamadınız mı? Size özel danışmanlık hizmeti sunuyoruz. 
              Uzman ekibimiz tüm sorularınızı yanıtlamaya hazır.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => handleCTAClick('appointment')}
                className="inline-flex items-center space-x-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-medical hover:shadow-lg transform hover:scale-105"
              >
                <i className="bi bi-calendar-check text-xl"></i>
                <span>Ücretsiz Konsültasyon</span>
              </button>
              <button
                onClick={() => handleCTAClick('whatsapp')}
                className="inline-flex items-center space-x-3 bg-white/80 dark:bg-secondary-700/80 backdrop-blur-sm hover:bg-white dark:hover:bg-secondary-600 text-secondary-700 dark:text-secondary-300 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-glass hover:shadow-lg border border-secondary-200 dark:border-secondary-600"
              >
                <i className="bi bi-whatsapp text-xl text-medical-500"></i>
                <span>WhatsApp Destek</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
