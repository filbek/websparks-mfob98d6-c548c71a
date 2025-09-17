// Analytics utility functions
declare global {
  interface Window {
    gtag: (...args: any[]) => void
    dataLayer: any[]
  }
}

export const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, {
      event_category: 'engagement',
      event_label: 'user_interaction',
      ...parameters
    })
  }
}

export const trackAppointmentClick = (source: string) => {
  trackEvent('appointment_click', {
    event_category: 'conversion',
    event_label: source,
    value: 1
  })
}

export const trackWhatsAppClick = (source: string) => {
  trackEvent('whatsapp_click', {
    event_category: 'communication',
    event_label: source,
    value: 1
  })
}

export const trackPhoneClick = () => {
  trackEvent('phone_click', {
    event_category: 'communication',
    event_label: 'phone_call',
    value: 1
  })
}

export const trackEmailClick = () => {
  trackEvent('email_click', {
    event_category: 'communication',
    event_label: 'email_contact',
    value: 1
  })
}

export const trackFormSubmission = (formType: string) => {
  trackEvent('form_submit', {
    event_category: 'conversion',
    event_label: formType,
    value: 1
  })
}

export const trackPageView = (pageName: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'GA_MEASUREMENT_ID', {
      page_title: pageName,
      page_location: window.location.href
    })
  }
}

export const trackScrollDepth = (percentage: number) => {
  trackEvent('scroll_depth', {
    event_category: 'engagement',
    event_label: `${percentage}%`,
    value: percentage
  })
}

export const trackServiceInterest = (serviceName: string) => {
  trackEvent('service_interest', {
    event_category: 'engagement',
    event_label: serviceName,
    value: 1
  })
}
