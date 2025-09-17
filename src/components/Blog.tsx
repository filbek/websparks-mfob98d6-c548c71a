import React, { useState, useEffect } from 'react'

const Blog: React.FC = () => {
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

    const element = document.getElementById('blog')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const blogPosts = [
    {
      id: 1,
      title: 'Burun Estetiği Sonrası İyileşme Süreci',
      excerpt: 'Rinoplasti operasyonu sonrası dikkat edilmesi gereken önemli noktalar ve iyileşme sürecinde beklentiler.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      date: '15 Mart 2024',
      readTime: '5 dk',
      category: 'Estetik Cerrahi',
      tags: ['Rinoplasti', 'İyileşme', 'Bakım']
    },
    {
      id: 2,
      title: 'Sinüzit Belirtileri ve Modern Tedavi Yöntemleri',
      excerpt: 'Kronik sinüzit problemlerinin tanısı ve endoskopik cerrahi ile modern tedavi yaklaşımları.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      date: '8 Mart 2024',
      readTime: '7 dk',
      category: 'Tedavi',
      tags: ['Sinüzit', 'Endoskopi', 'Cerrahi']
    },
    {
      id: 3,
      title: 'Çocuklarda Kulak Enfeksiyonları',
      excerpt: 'Pediatrik yaş grubunda sık görülen kulak enfeksiyonlarının nedenleri, belirtileri ve tedavi seçenekleri.',
      image: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      date: '1 Mart 2024',
      readTime: '6 dk',
      category: 'Pediatrik KBB',
      tags: ['Çocuk', 'Kulak', 'Enfeksiyon']
    },
    {
      id: 4,
      title: 'Uyku Apnesi: Tanı ve Tedavi Seçenekleri',
      excerpt: 'Horlama ve uyku apnesi problemlerinin sağlık üzerindeki etkileri ve güncel tedavi yaklaşımları.',
      image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      date: '22 Şubat 2024',
      readTime: '8 dk',
      category: 'Uyku Bozuklukları',
      tags: ['Uyku Apnesi', 'Horlama', 'CPAP']
    },
    {
      id: 5,
      title: 'Ses Bozukluklarında Erken Tanının Önemi',
      excerpt: 'Ses kısıklığı ve ses bozukluklarının nedenleri, tanı yöntemleri ve tedavi seçenekleri hakkında bilgiler.',
      image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      date: '15 Şubat 2024',
      readTime: '5 dk',
      category: 'Ses Sağlığı',
      tags: ['Ses', 'Tanı', 'Tedavi']
    },
    {
      id: 6,
      title: 'KBB Sağlığında Önleyici Yaklaşımlar',
      excerpt: 'Kulak, burun ve boğaz sağlığını korumak için günlük hayatta alınabilecek önlemler ve öneriler.',
      image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      date: '8 Şubat 2024',
      readTime: '4 dk',
      category: 'Önleme',
      tags: ['Önleme', 'Sağlık', 'Bakım']
    }
  ]

  return (
    <section id="blog" className="py-20 sm:py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary-50/30 to-transparent dark:via-secondary-900/20"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-secondary-100 dark:bg-secondary-800/50 text-secondary-700 dark:text-secondary-300 text-sm font-medium mb-4">
            <i className="bi bi-journal-medical mr-2"></i>
            Sağlık Blog
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-secondary-900 dark:text-white mb-6">
            Sağlık Makaleleri
          </h2>
          <p className="text-lg sm:text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto leading-relaxed">
            KBB sağlığı hakkında güncel bilgiler, tedavi yöntemleri ve sağlıklı yaşam önerileri. 
            Uzman görüşleri ve bilimsel yaklaşımlarla hazırlanmış içerikler.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={post.id}
              className={`group bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl rounded-3xl overflow-hidden shadow-glass hover:shadow-glass-lg transition-all duration-500 hover:scale-105 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  crossOrigin="anonymous"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-500 text-white text-sm font-medium">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center space-x-4 text-sm text-secondary-500 dark:text-secondary-400 mb-3">
                  <span className="flex items-center">
                    <i className="bi bi-calendar3 mr-1"></i>
                    {post.date}
                  </span>
                  <span className="flex items-center">
                    <i className="bi bi-clock mr-1"></i>
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-xl font-heading font-bold text-secondary-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {post.title}
                </h3>

                <p className="text-secondary-600 dark:text-secondary-300 leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="inline-flex items-center px-2 py-1 rounded-lg bg-secondary-100 dark:bg-secondary-700 text-secondary-600 dark:text-secondary-400 text-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Read More */}
                <button className="inline-flex items-center space-x-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors group">
                  <span>Devamını Oku</span>
                  <i className="bi bi-arrow-right group-hover:translate-x-1 transition-transform"></i>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Load More */}
        <div className={`text-center mt-12 transition-all duration-1000 delay-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <button className="inline-flex items-center space-x-2 bg-white/60 dark:bg-secondary-800/60 backdrop-blur-sm hover:bg-white dark:hover:bg-secondary-700 text-secondary-700 dark:text-secondary-300 px-8 py-4 rounded-2xl font-medium transition-all duration-300 shadow-glass hover:shadow-lg border border-secondary-200 dark:border-secondary-600">
            <i className="bi bi-plus-circle"></i>
            <span>Daha Fazla Makale</span>
          </button>
        </div>

        {/* Newsletter Subscription */}
        <div className={`mt-16 transition-all duration-1000 delay-800 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="bg-gradient-to-r from-primary-500/10 to-medical-500/10 dark:from-primary-900/20 dark:to-medical-900/20 rounded-3xl p-8 backdrop-blur-sm border border-primary-200/20 dark:border-primary-700/20">
            <div className="text-center mb-6">
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-secondary-900 dark:text-white mb-4">
                Sağlık Bültenimize Abone Olun
              </h3>
              <p className="text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
                KBB sağlığı hakkında güncel bilgiler, tedavi yöntemleri ve sağlık önerilerini 
                e-posta adresinize gönderelim.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="E-posta adresiniz"
                className="flex-1 px-4 py-3 rounded-xl border border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
              />
              <button className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 shadow-medical hover:shadow-lg transform hover:scale-105">
                Abone Ol
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Blog
