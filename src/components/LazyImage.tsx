import React, { useState, useRef, useEffect } from 'react'
import SkeletonLoader from './SkeletonLoader'

interface LazyImageProps {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
  crossOrigin?: 'anonymous' | 'use-credentials'
  onLoad?: () => void
  onError?: () => void
}

const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  className = '',
  width,
  height,
  crossOrigin,
  onLoad,
  onError
}) => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const [hasError, setHasError] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleLoad = () => {
    setIsLoaded(true)
    onLoad?.()
  }

  const handleError = () => {
    setHasError(true)
    onError?.()
  }

  const containerStyle = {
    width: width ? `${width}px` : '100%',
    height: height ? `${height}px` : 'auto'
  }

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`} style={containerStyle}>
      {!isLoaded && !hasError && (
        <SkeletonLoader
          variant="rectangular"
          width="100%"
          height={height || '200px'}
          className="absolute inset-0"
        />
      )}
      
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-secondary-100 dark:bg-secondary-700 rounded-lg">
          <div className="text-center text-secondary-500 dark:text-secondary-400">
            <i className="bi bi-image text-4xl mb-2"></i>
            <p className="text-sm">Görsel yüklenemedi</p>
          </div>
        </div>
      )}
      
      {isInView && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          crossOrigin={crossOrigin}
          onLoad={handleLoad}
          onError={handleError}
          className={`transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
          loading="lazy"
        />
      )}
    </div>
  )
}

export default LazyImage
