import React, { useState, useEffect } from 'react'

interface AppointmentModalProps {
  isOpen: boolean
  onClose: () => void
}

const AppointmentModal: React.FC<AppointmentModalProps> = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    message: '',
    kvkkConsent: false
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const handleOpenAppointment = () => {
      setCurrentStep(1)
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        date: '',
        time: '',
        message: '',
        kvkkConsent: false
      })
      setErrors({})
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('openAppointment', handleOpenAppointment)
      return () => window.removeEventListener('openAppointment', handleOpenAppointment)
    }
  }, [])

  const services = [
    'Kulak Hastalıkları',
    'Burun Hastalıkları',
    'Boğaz Hastalıkları',
    'Rinoplasti (Burun Estetiği)',
    'Sinüs Cerrahisi',
    'Uyku Apnesi Tedavisi',
    'Ses Bozuklukları',
    'Pediatrik KBB',
    'Genel Muayene'
  ]

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'
  ]

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {}

    if (step === 1) {
      if (!formData.service) newErrors.service = 'Lütfen bir hizmet seçin'
      if (!formData.date) newErrors.date = 'Lütfen tarih seçin'
      if (!formData.time) newErrors.time = 'Lütfen saat seçin'
    }

    if (step === 2) {
      if (!formData.name.trim()) newErrors.name = 'Ad soyad gerekli'
      if (!formData.phone.trim()) newErrors.phone = 'Telefon numarası gerekli'
      if (formData.phone && !/^[0-9+\-\s()]+$/.test(formData.phone)) {
        newErrors.phone = 'Geçerli bir telefon numarası girin'
      }
      if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Geçerli bir e-posta adresi girin'
      }
      if (!formData.kvkkConsent) newErrors.kvkkConsent = 'KVKK onayı gerekli'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    setCurrentStep(currentStep - 1)
    setErrors({})
  }

  const handleSubmit = async () => {
    if (!validateStep(2)) return

    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => window.setTimeout(resolve, 2000))
      
      setCurrentStep(3)
      
      // Send WhatsApp message
      const message = encodeURIComponent(
        `Randevu Talebi:\n\nAd Soyad: ${formData.name}\nTelefon: ${formData.phone}\nE-posta: ${formData.email}\nHizmet: ${formData.service}\nTarih: ${formData.date}\nSaat: ${formData.time}\nMesaj: ${formData.message || 'Yok'}`
      )
      
      window.setTimeout(() => {
        if (typeof window !== 'undefined') {
          window.open(`https://wa.me/905551234567?text=${message}`, '_blank')
        }
      }, 1000)
      
    } catch (error) {
      setErrors({ submit: 'Bir hata oluştu. Lütfen tekrar deneyin.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const getMinDate = () => {
    const today = new Date()
    return today.toISOString().split('T')[0]
  }

  const getMaxDate = () => {
    const maxDate = new Date()
    maxDate.setDate(maxDate.getDate() + 30)
    return maxDate.toISOString().split('T')[0]
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-secondary-800 rounded-3xl shadow-glass-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-secondary-200 dark:border-secondary-700">
          <div>
            <h2 className="text-2xl font-heading font-bold text-secondary-900 dark:text-white">
              Randevu Al
            </h2>
            <p className="text-secondary-600 dark:text-secondary-400 mt-1">
              Adım {currentStep} / 3
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-secondary-100 dark:bg-secondary-700 hover:bg-secondary-200 dark:hover:bg-secondary-600 transition-colors"
          >
            <i className="bi bi-x text-xl text-secondary-600 dark:text-secondary-300"></i>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-6 py-4">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  step <= currentStep
                    ? 'bg-primary-500 text-white'
                    : 'bg-secondary-200 dark:bg-secondary-700 text-secondary-500 dark:text-secondary-400'
                }`}>
                  {step < currentStep ? (
                    <i className="bi bi-check"></i>
                  ) : (
                    step
                  )}
                </div>
                {step < 3 && (
                  <div className={`flex-1 h-1 mx-2 rounded transition-colors ${
                    step < currentStep
                      ? 'bg-primary-500'
                      : 'bg-secondary-200 dark:bg-secondary-700'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="p-6">
          {currentStep === 1 && (
            <div className="space-y-6 animate-slide-up">
              <div>
                <h3 className="text-xl font-heading font-semibold text-secondary-900 dark:text-white mb-4">
                  Randevu Detayları
                </h3>
                <p className="text-secondary-600 dark:text-secondary-400 mb-6">
                  Size uygun tarih, saat ve hizmet türünü seçin.
                </p>
              </div>

              {/* Service Selection */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Hizmet Türü *
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => handleInputChange('service', e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.service
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-secondary-300 dark:border-secondary-600 focus:ring-primary-500'
                  } bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white focus:ring-2 focus:border-transparent transition-colors`}
                >
                  <option value="">Hizmet seçin</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="text-red-500 text-sm mt-1">{errors.service}</p>
                )}
              </div>

              {/* Date Selection */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Tarih *
                </label>
                <input
                  type="date"
                  value={formData.date}
                  min={getMinDate()}
                  max={getMaxDate()}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.date
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-secondary-300 dark:border-secondary-600 focus:ring-primary-500'
                  } bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white focus:ring-2 focus:border-transparent transition-colors`}
                />
                {errors.date && (
                  <p className="text-red-500 text-sm mt-1">{errors.date}</p>
                )}
              </div>

              {/* Time Selection */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Saat *
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => handleInputChange('time', time)}
                      className={`p-3 rounded-xl text-sm font-medium transition-all ${
                        formData.time === time
                          ? 'bg-primary-500 text-white shadow-medical'
                          : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 hover:bg-primary-100 dark:hover:bg-primary-900/30'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
                {errors.time && (
                  <p className="text-red-500 text-sm mt-1">{errors.time}</p>
                )}
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6 animate-slide-up">
              <div>
                <h3 className="text-xl font-heading font-semibold text-secondary-900 dark:text-white mb-4">
                  İletişim Bilgileri
                </h3>
                <p className="text-secondary-600 dark:text-secondary-400 mb-6">
                  Randevunuzu onaylamak için iletişim bilgilerinizi girin.
                </p>
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Ad Soyad *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Adınız ve soyadınız"
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.name
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-secondary-300 dark:border-secondary-600 focus:ring-primary-500'
                  } bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white focus:ring-2 focus:border-transparent transition-colors`}
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Telefon Numarası *
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="0555 123 45 67"
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.phone
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-secondary-300 dark:border-secondary-600 focus:ring-primary-500'
                  } bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white focus:ring-2 focus:border-transparent transition-colors`}
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  E-posta Adresi
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="ornek@email.com"
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.email
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-secondary-300 dark:border-secondary-600 focus:ring-primary-500'
                  } bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white focus:ring-2 focus:border-transparent transition-colors`}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Ek Mesaj
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  placeholder="Belirtmek istediğiniz özel durumlar..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none"
                />
              </div>

              {/* KVKK Consent */}
              <div>
                <label className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    checked={formData.kvkkConsent}
                    onChange={(e) => handleInputChange('kvkkConsent', e.target.checked)}
                    className="mt-1 w-4 h-4 text-primary-600 bg-white dark:bg-secondary-700 border-secondary-300 dark:border-secondary-600 rounded focus:ring-primary-500 focus:ring-2"
                  />
                  <span className="text-sm text-secondary-600 dark:text-secondary-400">
                    <strong>KVKK Aydınlatma Metni</strong>ni okudum, anladım ve kişisel verilerimin işlenmesine onay veriyorum. *
                  </span>
                </label>
                {errors.kvkkConsent && (
                  <p className="text-red-500 text-sm mt-1">{errors.kvkkConsent}</p>
                )}
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="text-center space-y-6 animate-scale-in">
              <div className="w-20 h-20 bg-gradient-to-br from-medical-500 to-medical-600 rounded-full flex items-center justify-center mx-auto shadow-medical">
                <i className="bi bi-check-lg text-white text-3xl"></i>
              </div>
              
              <div>
                <h3 className="text-2xl font-heading font-bold text-secondary-900 dark:text-white mb-4">
                  Randevu Talebiniz Alındı!
                </h3>
                <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
                  Randevu talebiniz başarıyla iletildi. En kısa sürede size dönüş yapacağız.
                  WhatsApp üzerinden de detayları paylaştık.
                </p>
              </div>

              <div className="bg-primary-50 dark:bg-primary-900/20 rounded-2xl p-6">
                <h4 className="font-semibold text-secondary-900 dark:text-white mb-4">Randevu Özeti</h4>
                <div className="space-y-2 text-sm text-secondary-600 dark:text-secondary-400">
                  <div className="flex justify-between">
                    <span>Hizmet:</span>
                    <span className="font-medium">{formData.service}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tarih:</span>
                    <span className="font-medium">{formData.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saat:</span>
                    <span className="font-medium">{formData.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ad Soyad:</span>
                    <span className="font-medium">{formData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Telefon:</span>
                    <span className="font-medium">{formData.phone}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-secondary-900 dark:text-white">Sonraki Adımlar:</h4>
                <div className="space-y-3 text-sm text-secondary-600 dark:text-secondary-400">
                  <div className="flex items-center space-x-3">
                    <i className="bi bi-1-circle-fill text-primary-500"></i>
                    <span>24 saat içinde randevunuzu onaylayacağız</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="bi bi-2-circle-fill text-primary-500"></i>
                    <span>Randevu öncesi hatırlatma mesajı göndereceğiz</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="bi bi-3-circle-fill text-primary-500"></i>
                    <span>Muayene günü kliniğimize bekleriz</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {currentStep < 3 && (
          <div className="flex items-center justify-between p-6 border-t border-secondary-200 dark:border-secondary-700">
            <button
              onClick={currentStep === 1 ? onClose : prevStep}
              className="flex items-center space-x-2 text-secondary-600 dark:text-secondary-400 hover:text-secondary-800 dark:hover:text-secondary-200 transition-colors"
            >
              <i className="bi bi-chevron-left"></i>
              <span>{currentStep === 1 ? 'İptal' : 'Geri'}</span>
            </button>

            <button
              onClick={currentStep === 1 ? nextStep : handleSubmit}
              disabled={isSubmitting}
              className="flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 disabled:from-secondary-400 disabled:to-secondary-500 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 shadow-medical hover:shadow-lg transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Gönderiliyor...</span>
                </>
              ) : (
                <>
                  <span>{currentStep === 1 ? 'Devam Et' : 'Randevu Al'}</span>
                  <i className="bi bi-chevron-right"></i>
                </>
              )}
            </button>
          </div>
        )}

        {currentStep === 3 && (
          <div className="p-6 border-t border-secondary-200 dark:border-secondary-700">
            <button
              onClick={onClose}
              className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 shadow-medical hover:shadow-lg transform hover:scale-105"
            >
              Kapat
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default AppointmentModal
