import React, { useState, useEffect } from 'react'

const Gallery: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('gallery')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const categories = [
    { id: 'all', name: 'Tümü', icon: 'bi-grid' },
    { id: 'rhinoplasty', name: 'Rinoplasti', icon: 'bi-lungs' },
    { id: 'ear', name: 'Kulak', icon: 'bi-ear' },
    { id: 'throat', name: 'Boğaz', icon: 'bi-chat-dots' }
  ]

  const galleryItems = [
    {
      id: 1,
      category: 'rhinoplasty',
      title: 'Rinoplasti - Vaka 1',
      beforeImage: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      afterImage: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Burun estetiği operasyonu - 6 ay sonrası',
      consent: 'Hasta rızası alınmıştır'
    },
    {
      id: 2,
      category: 'rhinoplasty',
      title: 'Rinoplasti - Vaka 2',
      beforeImage: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      afterImage: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Septum deviasyonu düzeltimi ile birlikte estetik',
      consent: 'Hasta rızası alınmıştır'
    },
    {
      id: 3,
      category: 'ear',
      title: 'Otoplasti - Vaka 1',
      beforeImage: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      afterImage: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Kepçe kulak düzeltimi - 3 ay sonrası',
      consent: 'Hasta rızası alınmıştır'
    },
    {
      id: 4,
      category: 'throat',
      title: 'Ses Bozukluğu Tedavisi',
      beforeImage: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      afterImage: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Vokal kord nodülü tedavisi',
      consent: 'Hasta rızası alınmıştır'
    },
    {
      id: 5,
      category: 'rhinoplasty',
      title: 'Sinüs Cerrahisi',
      beforeImage: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      afterImage: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Endoskopik sinüs cerrahisi - 1 yıl sonrası',
      consent: 'Hasta rızası alınmıştır'
    },
    {
      id: 6,
      category: 'ear',
      title: 'Timpanoplasti',
      beforeImage: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      afterImage: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Kulak zarı onarımı - 6 ay sonrası',
      consent: 'Hasta rızası alınmıştır'
    }
  ]

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory)

  const BeforeAfterSlider: React.FC<{ beforeImage: string; afterImage: string; title: string }> = ({ beforeImage, afterImage, title }) => {
    const [sliderPosition, setSliderPosition] = useState(50)
    const [isDragging, setIsDragging] = useState(false)

    const handleMouseMove = (e: React.MouseEvent) => {
      if (!isDragging) return
      const rect = e.currentTarget.getBoundingClientRect()
      const x = e.clientX - rect.left
      const percentage = (x / rect.width) * 100
      setSliderPosition(Math.max(0, Math.min(100, percentage)))
    }

    return (
      <div 
        className="relative w-full h-64 overflow-hidden rounded-2xl cursor-col-resize select-none"
        onMouseMove={handleMouseMove}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
      >
        {/* After Image (Background) */}
        <img
          src={afterImage}
          alt={`${title} - Sonrası`}
          className="absolute inset-0 w-full h-full object-cover"
          crossOrigin="anonymous"
        />
        
        {/* Before Image (Clipped) */}
        <div 
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={`${title} - Öncesi`}
            className="w-full h-full object-cover"
            crossOrigin="anonymous"
          />
        </div>

        {/* Slider Line */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
            <i className="bi bi-arrows-expand text-secondary-600 text-sm"></i>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
          Öncesi
        </div>
        <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
          Sonrası
        </div>
      </div>
    )
  }

  return (
    <section id="gallery" className="py-20 sm:py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-medical-50/20 to-transparent dark:via-medical-900/10"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-medical-100 dark:bg-medical-900/30 text-medical-700 dark:text-medical-300 text-sm font-medium mb-4">
            <i className="bi bi-images mr-2"></i>
            Öncesi - Sonrası
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-secondary-900 dark:text-white mb-6">
            Tedavi Sonuçlarımız
          </h2>
          <p className="text-lg sm:text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto leading-relaxed">
            Gerçek hasta sonuçları ile tedavi başarımızı görebilirsiniz. 
            Tüm görseller hasta rızası alınarak paylaşılmıştır.
          </p>
        </div>

        {/* Category Filter */}
        <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-medical-500 to-medical-600 text-white shadow-medical'
                  : 'bg-white/60 dark:bg-secondary-800/60 backdrop-blur-sm text-secondary-700 dark:text-secondary-300 hover:bg-white dark:hover:bg-secondary-700 shadow-glass'
              }`}
            >
              <i className={category.icon}></i>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className={`bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl rounded-3xl p-6 shadow-glass hover:shadow-glass-lg transition-all duration-500 hover:scale-105 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
            >
              {/* Before/After Slider */}
              <BeforeAfterSlider 
                beforeImage={item.beforeImage}
                afterImage={item.afterImage}
                title={item.title}
              />

              {/* Content */}
              <div className="mt-6">
                <h3 className="text-xl font-heading font-bold text-secondary-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-secondary-600 dark:text-secondary-300 mb-4 leading-relaxed">
                  {item.description}
                </p>
                
                {/* Consent Badge */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-medical-100 dark:bg-medical-900/30 text-medical-700 dark:text-medical-300 text-sm">
                    <i className="bi bi-shield-check mr-1"></i>
                    {item.consent}
                  </span>
                  <button
                    onClick={() => setSelectedImage(item.id)}
                    className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm transition-colors"
                  >
                    Detay Gör
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className={`text-center mt-12 transition-all duration-1000 delay-800 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <button className="inline-flex items-center space-x-2 bg-white/60 dark:bg-secondary-800/60 backdrop-blur-sm hover:bg-white dark:hover:bg-secondary-700 text-secondary-700 dark:text-secondary-300 px-8 py-4 rounded-2xl font-medium transition-all duration-300 shadow-glass hover:shadow-lg border border-secondary-200 dark:border-secondary-600">
            <i className="bi bi-plus-circle"></i>
            <span>Daha Fazla Sonuç</span>
          </button>
        </div>

        {/* Disclaimer */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="bg-accent-50/50 dark:bg-accent-900/20 rounded-2xl p-6 backdrop-blur-sm border border-accent-200/20 dark:border-accent-700/20">
            <p className="text-sm text-secondary-600 dark:text-secondary-400 leading-relaxed">
              <i className="bi bi-info-circle text-accent-500 mr-2"></i>
              Gösterilen sonuçlar gerçek hastalara aittir ve hasta rızası alınarak paylaşılmıştır. 
              Tedavi sonuçları kişiden kişiye değişiklik gösterebilir. Detaylı bilgi için konsültasyon almanız önerilir.
            </p>
          </div>
        </div>
      </div>

      {/* Modal for detailed view */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-secondary-800 rounded-3xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-heading font-bold text-secondary-900 dark:text-white">
                {galleryItems.find(item => item.id === selectedImage)?.title}
              </h3>
              <button
                onClick={() => setSelectedImage(null)}
                className="p-2 rounded-xl bg-secondary-100 dark:bg-secondary-700 hover:bg-secondary-200 dark:hover:bg-secondary-600 <think>
I need to continue from where I left off in the Gallery component. I was in the middle of the modal section, specifically in the close button styling. I need to complete that component and then continue with the remaining components: Testimonials, FAQ, AppointmentModal, WhatsAppButton, Blog, Clinic, and Footer.
</think>

transition-colors"
              >
                <i className="bi bi-x text-xl text-secondary-600 dark:text-secondary-300"></i>
              </button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">Öncesi</h4>
                <img
                  src={galleryItems.find(item => item.id === selectedImage)?.beforeImage}
                  alt="Öncesi"
                  className="w-full h-auto rounded-2xl shadow-lg"
                  crossOrigin="anonymous"
                />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">Sonrası</h4>
                <img
                  src={galleryItems.find(item => item.id === selectedImage)?.afterImage}
                  alt="Sonrası"
                  className="w-full h-auto rounded-2xl shadow-lg"
                  crossOrigin="anonymous"
                />
              </div>
            </div>
            
            <div className="mt-6">
              <p className="text-secondary-600 dark:text-secondary-300 leading-relaxed">
                {galleryItems.find(item => item.id === selectedImage)?.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery
