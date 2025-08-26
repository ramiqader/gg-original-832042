'use client'

import React, { useState, useEffect } from 'react'

import { actionSystem } from "../../lib/actionSystem"
import { eventSystem } from "../../lib/eventSystem"

import { ResponsiveCard } from '../../components/ResponsiveCard'
import { ResponsiveHoldToConfirm } from '../../components/ResponsiveHoldToConfirm'
import { ResponsiveButton } from '../../components/ResponsiveButton'

export default function ServicesPage() {
  const [currentBreakpoint, setCurrentBreakpoint] = useState('desktop')

  useEffect(() => {
    const updateBreakpoint = () => {
      const width = window.innerWidth
      if (width <= 375) {
        setCurrentBreakpoint('mobile')
      } else if (width <= 768) {
        setCurrentBreakpoint('tablet')
      } else {
        setCurrentBreakpoint('desktop')
      }
    }

    updateBreakpoint()
    window.addEventListener('resize', updateBreakpoint)
    return () => window.removeEventListener('resize', updateBreakpoint)
  }, [])

  return (
    <>
      
      <div
        className="canvas-container min-h-screen relative"
        style={{
          width: currentBreakpoint === 'desktop' ? '100vw' : (currentBreakpoint === 'tablet' ? '768px' : '375px'),
          height: '800px',
          backgroundColor: 'var(--theme-background)',
          margin: 0,
          padding: 0,
          position: 'relative',
          overflowX: 'hidden',
          overflowY: 'auto',
          maxWidth: '100vw'
        }}
        data-breakpoint={currentBreakpoint}
      >
        
      </div>
      
    </>
  )
}