'use client'

import React, { useState, useEffect, useMemo } from 'react'

interface SliderItem {
  image: string
  name?: string
  price?: string | number
  originalPrice?: string | number
  badge?: string
  description?: string
  link?: string
  id?: string | number
}

interface ThreeDSliderProps {
  items?: SliderItem[]
  images?: string[]
  image1?: string
  image2?: string
  image3?: string
  image4?: string
  image5?: string
  image6?: string
  image7?: string
  image8?: string
  image9?: string
  image10?: string
  numImages?: number
  title?: string
  subtitle?: string
  description?: string
  backgroundImage?: string
  autoRotateSpeed?: number
  pauseOnHover?: boolean
  showContent?: boolean
  showItemInfo?: boolean
  responsive?: boolean
  sliderSize?: {
    width: number
    height: number
    translateZ: number
  }
  contentStyle?: {
    titleColor?: string
    titleSize?: string
    subtitleColor?: string
    backgroundColor?: string
    priceColor?: string
    badgeColor?: string
    fontSize?: string
    nameColor?: string
  }
  layout?: 'default' | 'shop' | 'gallery' | 'minimal'
  onItemClick?: (item: SliderItem, index: number) => void
  onItemHover?: (item: SliderItem, index: number) => void
  className?: string
}

export function ThreeDSlider({
  items,
  images,
  image1, image2, image3, image4, image5,
  image6, image7, image8, image9, image10,
  numImages = 5,
  title = 'GALLERY',
  subtitle = 'COLLECTION',
  description = 'Explore this stunning 3D carousel showcase.',
  backgroundImage,
  autoRotateSpeed = 20,
  pauseOnHover = true,
  showContent = true,
  showItemInfo = false,
  responsive = true,
  sliderSize = { width: 280, height: 350, translateZ: 400 },
  contentStyle = {},
  layout = 'default',
  onItemClick,
  onItemHover,
  className = ""
}: ThreeDSliderProps) {
  const [isPaused, setIsPaused] = useState(false)

  // Generate unique ID for this slider instance (hydration-safe)
  // Use useMemo to ensure the same ID is generated on server and client
  const sliderId = useMemo(() => {
    // Create a stable ID based on component props to ensure consistency
    const propsHash = JSON.stringify({
      numImages,
      title,
      subtitle,
      layout,
      autoRotateSpeed
    })

    // Use a simple hash of the props to create a stable ID
    let hash = 0
    for (let i = 0; i < propsHash.length; i++) {
      const char = propsHash.charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash // Convert to 32-bit integer
    }

    return `slider-${Math.abs(hash).toString(36)}`
  }, [numImages, title, subtitle, layout, autoRotateSpeed])

  // Process items - support multiple input formats
  const processedItems: SliderItem[] = (() => {
    // Priority 1: Use items array if provided
    if (items && items.length > 0) {
      return items
    }

    // Priority 2: Use images array if provided
    if (images && images.length > 0) {
      return images.map(img => ({ image: img }))
    }

    // Priority 3: Use individual image properties from Inspector
    const individualImages = [
      image1, image2, image3, image4, image5,
      image6, image7, image8, image9, image10
    ].filter((img): img is string => typeof img === 'string' && img.length > 0)
    .slice(0, numImages)


    if (individualImages.length > 0) {
      return individualImages.map(img => ({ image: img }))
    }

    // Fallback: Default images
    return [
      { image: 'https://placehold.co/280x350/e5e7eb/6b7280?text=Image+1' },
      { image: 'https://placehold.co/280x350/e5e7eb/6b7280?text=Image+2' },
      { image: 'https://placehold.co/280x350/e5e7eb/6b7280?text=Image+3' }
    ]
  })()

  // Responsive size calculation
  const getResponsiveSize = () => {
    if (!responsive) return sliderSize

    if (typeof window !== 'undefined') {
      const width = window.innerWidth
      if (width <= 767) {
        return {
          width: 140,
          height: 200,
          translateZ: 250
        }
      } else if (width <= 1023) {
        return {
          width: 220,
          height: 280,
          translateZ: 320
        }
      }
    }
    return sliderSize
  }

  const [responsiveSize, setResponsiveSize] = useState(getResponsiveSize())

  // Handle responsive updates
  useEffect(() => {
    if (!responsive) return

    const updateResponsiveState = () => {
      const newSize = getResponsiveSize()
      setResponsiveSize(newSize)
    }

    updateResponsiveState()
    window.addEventListener('resize', updateResponsiveState)
    return () => window.removeEventListener('resize', updateResponsiveState)
  }, [responsive, sliderSize])

  // Pause on hover functionality
  useEffect(() => {
    if (!pauseOnHover) return

    // Target this specific slider instance
    const slider = document.querySelector(`#${sliderId} .slider`) as HTMLElement
    const items = document.querySelectorAll(`#${sliderId} .slider .item`)

    if (!slider || !items.length) return

    const handleMouseEnter = () => {
      setIsPaused(true)
      slider.classList.add('paused')
      slider.style.animationPlayState = 'paused'
    }

    const handleMouseLeave = () => {
      setIsPaused(false)
      slider.classList.remove('paused')
      slider.style.animationPlayState = 'running'
    }

    // Add event listeners to each image item
    items.forEach(item => {
      item.addEventListener('mouseenter', handleMouseEnter)
      item.addEventListener('mouseleave', handleMouseLeave)
    })

    // Cleanup event listeners
    return () => {
      items.forEach(item => {
        item.removeEventListener('mouseenter', handleMouseEnter)
        item.removeEventListener('mouseleave', handleMouseLeave)
      })
    }
  }, [pauseOnHover, sliderId])

  const sliderStyle = {
    '--quantity': processedItems.length,
    '--rotation-speed': `${autoRotateSpeed}s`,
    '--translate-z': `${responsiveSize.translateZ}px`,
    width: `${responsiveSize.width}px`,
    height: `${responsiveSize.height}px`,
    left: `calc(50% - ${responsiveSize.width / 2}px)`,
    animation: `autoRun ${autoRotateSpeed}s linear infinite`,
    animationPlayState: isPaused ? 'paused' : 'running'
  } as React.CSSProperties

  const itemTransform = (index: number) => ({
    '--position': index + 1,
    '--quantity': processedItems.length
  }) as React.CSSProperties

  return (
    <div
      id={sliderId}
      className={`banner ${className} slider-layout-${layout}`}
      data-builder-mode="true"
      style={{
        height: '100%',
        width: '100%',
        position: 'relative',
        minHeight: '400px'
      }}
    >
      <div className="slider" style={sliderStyle}>
        {processedItems.map((item, index) => (
          <div
            key={item.id || index}
            className="item"
            style={itemTransform(index)}
            onClick={() => onItemClick && onItemClick(item, index)}
            onMouseEnter={() => onItemHover && onItemHover(item, index)}
          >
            {/* Badge */}
            {item.badge && (
              <div
                className="item-badge"
                style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  background: contentStyle.badgeColor || '#ff4444',
                  color: 'white',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  zIndex: 10
                }}
              >
                {item.badge}
              </div>
            )}

            {/* Image */}
            <img
              src={item.image}
              alt={item.name || `Slide ${index + 1}`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                cursor: onItemClick ? 'pointer' : 'default'
              }}
            />

            {/* Item Info Overlay */}
            {showItemInfo && (item.name || item.price) && (
              <div
                className="item-info-overlay"
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                  color: 'white',
                  padding: '20px 10px 10px',
                  fontSize: contentStyle.fontSize || '14px'
                }}
              >
                {item.name && (
                  <div
                    className="item-name"
                    style={{
                      color: contentStyle.nameColor || 'white',
                      fontWeight: 'bold',
                      marginBottom: '4px'
                    }}
                  >
                    {item.name}
                  </div>
                )}
                {item.price && (
                  <div
                    className="item-price"
                    style={{
                      color: contentStyle.priceColor || '#4ade80',
                      fontSize: '16px',
                      fontWeight: 'bold'
                    }}
                  >
                    {item.originalPrice && (
                      <span style={{
                        textDecoration: 'line-through',
                        marginRight: '8px',
                        fontSize: '14px',
                        opacity: 0.7
                      }}>
                        ${item.originalPrice}
                      </span>
                    )}
                    <span style={{ fontWeight: 'bold' }}>
                      ${item.price}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Content Section */}
      {showContent && (
        <div className="content">
          <h1
            data-content={title}
            style={{
              color: contentStyle.titleColor || '#25283B',
              fontSize: contentStyle.titleSize || '16em'
            }}
          >
            {title}
          </h1>
          <div
            className="author"
            style={{
              color: contentStyle.subtitleColor || '#eee'
            }}
          >
            <h2>{subtitle}</h2>
            <p><b>Collection</b></p>
            <p>{description}</p>
          </div>
          <div className="model"></div>
        </div>
      )}
    </div>
  )
}