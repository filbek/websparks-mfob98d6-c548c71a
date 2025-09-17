import { useEffect } from 'react'
import { trackScrollDepth } from '../utils/analytics'

export const useScrollDepth = () => {
  useEffect(() => {
    let maxScrollDepth = 0
    const scrollDepthThresholds = [25, 50, 75, 90, 100]
    const trackedDepths = new Set<number>()

    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercentage = Math.round((scrollTop / documentHeight) * 100)

      if (scrollPercentage > maxScrollDepth) {
        maxScrollDepth = scrollPercentage

        // Track scroll depth milestones
        scrollDepthThresholds.forEach(threshold => {
          if (scrollPercentage >= threshold && !trackedDepths.has(threshold)) {
            trackedDepths.add(threshold)
            trackScrollDepth(threshold)
          }
        })
      }
    }

    const throttledHandleScroll = throttle(handleScroll, 500)
    window.addEventListener('scroll', throttledHandleScroll)

    return () => {
      window.removeEventListener('scroll', throttledHandleScroll)
    }
  }, [])
}

// Throttle function to limit scroll event frequency
function throttle(func: Function, limit: number) {
  let inThrottle: boolean
  return function(this: any, ...args: any[]) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      window.setTimeout(() => inThrottle = false, limit)
    }
  }
}
