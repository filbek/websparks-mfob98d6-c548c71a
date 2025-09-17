import React from 'react'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Ana Sayfa', href: '#home' },
    { name: 'Hizmetler', href: '#services' },
    { name: 'Hakkımda', href: '#about' },
    { name: 'Galeri', href: '#gallery' },
    { name: 'Yorumlar', href: '#testimonials' },
    { name: 'SSS', href: '#faq' },
    { name: 'Blog', href: '#blog' },
    { name: 'İletişim', href: '#clinic' }
  ]

  const services = [
    'Kulak Hastalıkları',
    'Burun Hastalıkları',
    'Boğaz Hastalıkları',
    'Rinoplasti',
    'Sinüs Cerrahisi',
    'Uyku Apnesi Tedavisi'
  ]

  const legalLinks = [
    { name: 'KVKK Aydınlatma Metni', href: '#' },
    { name: 'Çerez Politikası', href: '#' },
    { name: 'Kullanım Koşulları', href: '#' },
    { name: 'Gizlilik Politikası', href: '#' }
  ]

  const socialLinks = [
    { name: 'Instagram', icon: 'bi-instagram', href: '#' },
    { name: 'Facebook', icon: 'bi-facebook', href: '#' },
    { name: 'Twitter', icon: 'bi-twitter', href: '#' },
    { name: 'LinkedIn', icon: 'bi-linkedin', href: '#' },
    { name: 'YouTube', icon: 'bi-youtube', href: '#' }
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''))
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleCall = () => {
    window.open('tel:+905551234567', '_self')
  }

  const handleEmail = () => {
    window.open('mailto:info@dremrahcicek.com', '_self')
  }

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Merhaba Dr. Emrah Çiçek, web sitenizden geliyorum.')
    window.open(`https://wa.me/905551234567?text=${message}`, '_blank')
  }

  return (
    <footer id="contact" className="relative bg-secondary-900 dark:bg-black text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-medical-500/20"></div>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            {/* Brand and Contact */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-medical-500 rounded-2xl flex items-center justify-center shadow-medical">
                  <i className="bi bi-heart-pulse text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold">Dr. Emrah Çiçek</h3>
                  <p className="text-secondary-300 text-sm">KBB Uzmanı</p>
                </div>
              </div>
              
              <p className="text-secondary-300 mb-6 leading-relaxed">
                15 yılı aşkın deneyimi ile KBB alanında uzmanlaşmış, 
                modern teknoloji ve güvenilir tedavi yaklaşımı sunan kliniğiniz.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <button
                  onClick={handleCall}
                  className="flex items-center space-x-3 text-secondary-300 hover:text-white transition-colors group"
                >
                  <i className="bi bi-telephone text-primary-400 group-hover:text-primary-300"></i>
                  <span>+90 555 123 45 67</span>
                </button>
                
                <button
                  onClick={handleEmail}
                  className="flex items-center space-x-3 text-secondary-300 hover:text-white transition-colors group"
                >
                  <i className="bi bi-envelope text-primary-400 group-hover:text-primary-300"></i>
                  <span>info@dremrahcicek.com</span>
                </button>
                
                <div className="flex items-start space-x-3 text-secondary-300">
                  <i className="bi bi-geo-alt text-primary-400 mt-1"></i>
                  <span>Örnek Mahallesi, Sağlık Sokak No:1<br />Şişli/İstanbul</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-heading font-semibold mb-6">Hızlı Linkler</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-secondary-300 hover:text-white transition-colors hover:translate-x-1 transform duration-200 flex items-center group"
                    >
                      <i className="bi bi-chevron-right text-xs mr-2 text-primary-400 group-hover:text-primary-300"></i>
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-heading font-semibold mb-6">Hizmetlerimiz</h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection('#services')}
                      className="text-secondary-300 hover:text-white transition-colors hover:translate-x-1 transform duration-200 flex items-center group"
                    >
                      <i className="bi bi-chevron-right text-xs mr-2 text-medical-400 group-hover:text-medical-300"></i>
                      {service}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Working Hours & Social */}
            <div>
              <h4 className="text-lg font-heading font-semibold mb-6">Çalışma Saatleri</h4>
              <div className="space-y-3 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-secondary-300">Pazartesi - Cuma</span>
                  <span className="text-white font-medium">09:00 - 18:00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-secondary-300">Cumartesi</span>
                  <span className="text-white font-medium">09:00 - 15:00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-secondary-300">Pazar</span>
                  <span className="text-accent-400 font-medium">Kapalı</span>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h5 className="font-semibold mb-4">Sosyal Medya</h5>
                <div className="flex space-x-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className="w-10 h-10 bg-secondary-800 hover:bg-primary-500 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                      aria-label={social.name}
                    >
                      <i className={`${social.icon} text-secondary-300 group-hover:text-white`}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Contact Bar */}
        <div className="border-t border-secondary-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="text-center md:text-left">
                <h4 className="font-semibold mb-1">Acil Durum mu?</h4>
                <p className="text-secondary-300 text-sm">7/24 acil destek hattımızdan bize ulaşın</p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleCall}
                  className="flex items-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 shadow-medical hover:shadow-lg transform hover:scale-105"
                >
                  <i className="bi bi-telephone"></i>
                  <span>Hemen Ara</span>
                </button>
                
                <button
                  onClick={handleWhatsApp}
                  className="flex items-center space-x-2 bg-medical-500 hover:bg-medical-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 shadow-medical hover:shadow-lg transform hover:scale-105"
                >
                  <i className="bi bi-whatsapp"></i>
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
              {/* Copyright */}
              <div className="text-center lg:text-left">
                <p className="text-secondary-400 text-sm">
                  © {currentYear} Dr. Emrah Çiçek. Tüm hakları saklıdır.
                </p>
                <p className="text-secondary-500 text-xs mt-1">
                  Bu web sitesi WebSparks tarafından geliştirilmiştir.
                </p>
              </div>

              {/* Legal Links */}
              <div className="flex flex-wrap justify-center gap-6">
                {legalLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="text-secondary-400 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="border-t border-secondary-800 bg-secondary-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="text-center">
              <p className="text-secondary-500 text-xs leading-relaxed">
                <i className="bi bi-info-circle mr-1"></i>
                Bu web sitesindeki bilgiler genel bilgilendirme amaçlıdır ve tıbbi tavsiye yerine geçmez. 
                Kesin tanı ve tedavi için mutlaka doktorunuza başvurun. Tedavi sonuçları kişiden kişiye değişebilir.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
