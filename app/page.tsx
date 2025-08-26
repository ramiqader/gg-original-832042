'use client'

import React, { useState, useEffect } from 'react'

import { Button } from "../components/ui/button"
import { CanvasBackground } from "../components/CanvasBackground"
import { ThreeDSlider } from "../components/ThreeDSlider"
import { actionSystem } from "../lib/actionSystem"
import { eventSystem } from "../lib/eventSystem"

import { ResponsiveButton } from '../components/ResponsiveButton'
import { ResponsiveCard } from '../components/ResponsiveCard'
import { ResponsiveHoldToConfirm } from '../components/ResponsiveHoldToConfirm'

export default function HomePage() {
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
          backgroundColor: '#4d0000', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat',
          margin: 0,
          padding: 0,
          position: 'relative',
          overflowX: 'hidden',
          overflowY: 'auto',
          maxWidth: '100vw'
        }}
        data-breakpoint={currentBreakpoint}
      >
        <div
      id="responsive-comp-1"
      data-component-id="comp-1"
      className="absolute responsive-component"
      style={{
        // Desktop positioning (default) - using percentages with edge safety
        left: '8.75%',
        top: '104px',
        width: '187.15625px',
        height: '42px',
        // CSS custom properties for responsive positioning - desktop uses hybrid (X percentage, Y pixels), mobile/tablet use pixels
        '--desktop-x': '8.75%',
        '--desktop-y': '104px',
        '--desktop-width': '187.15625px',
        '--desktop-height': '42px',
        '--tablet-x': '105px',
        '--tablet-y': '104px',
        '--tablet-width': '187.15625px',
        '--tablet-height': '42px',
        '--mobile-x': '105px',
        '--mobile-y': '104px',
        '--mobile-width': '187.15625px',
        '--mobile-height': '42px',
      }}
    >
      <ResponsiveButton
          desktopProps={{"text":"Click me","position":{"x":105,"y":104,"percentageX":8.677685950413224},"width":"187.15625px","height":"42px"}}
          tabletProps={{"text":"Click me","position":{"x":105,"y":104,"percentageX":8.677685950413224},"width":"187.15625px","height":"42px","actionType":"navigate","actionNavigationType":"page","actionUrl":""}}
          mobileProps={{"text":"Click me","position":{"x":105,"y":104,"percentageX":8.677685950413224},"width":"187.15625px","height":"42px","actionType":"navigate","actionNavigationType":"page","actionUrl":""}}
        />
    </div>
        <div
      id="responsive-comp-2"
      data-component-id="comp-2"
      className="absolute responsive-component"
      style={{
        // Desktop positioning (default) - using percentages with edge safety
        left: '53.67%',
        top: '123px',
        width: 'auto',
        height: 'auto',
        // CSS custom properties for responsive positioning - desktop uses hybrid (X percentage, Y pixels), mobile/tablet use pixels
        '--desktop-x': '53.67%',
        '--desktop-y': '123px',
        '--desktop-width': 'auto',
        '--desktop-height': 'auto',
        '--tablet-x': '644px',
        '--tablet-y': '123px',
        '--tablet-width': 'auto',
        '--tablet-height': 'auto',
        '--mobile-x': '644px',
        '--mobile-y': '123px',
        '--mobile-width': 'auto',
        '--mobile-height': 'auto',
      }}
    >
      <Button onClick={() => window.location.href = 'about'}>Button</Button>
    </div>
        <div
      id="responsive-comp-3"
      data-component-id="comp-3"
      className="absolute responsive-component"
      style={{
        // Desktop positioning (default) - using percentages with edge safety
        left: '0.50%',
        top: '321px',
        width: '100%',
        height: '700px',
        // CSS custom properties for responsive positioning - desktop uses hybrid (X percentage, Y pixels), mobile/tablet use pixels
        '--desktop-x': '0.50%',
        '--desktop-y': '321px',
        '--desktop-width': '100%',
        '--desktop-height': '700px',
        '--tablet-x': '0px',
        '--tablet-y': '321px',
        '--tablet-width': '100%',
        '--tablet-height': '700px',
        '--mobile-x': '0px',
        '--mobile-y': '321px',
        '--mobile-width': '100%',
        '--mobile-height': '700px',
      }}
    >
      <ThreeDSlider
          images={["/images/user-image-img-1751780899285-8yunuks8l-placeholder.png","/images/user-image-img-1751655278780-up7859sa2-placeholder.png","/images/user-image-img-1751780908612-b1orjgh7p-placeholder.png"]}
          title="GALLERY"
          subtitle="COLLECTION"
          description="Explore this stunning 3D carousel showcase."
          
          autoRotateSpeed={30}
          pauseOnHover={true}
          showContent={true}
          showItemInfo={false}
          responsive={true}
          sliderSize={{"width":280,"height":350,"translateZ":400}}
          
          layout="gallery"
          onItemClick={async (item, index) => {
              // Only execute action for card 3
              if (index === 3) {
                try {
                  const actionConfig = {
                  actionType: 'navigate' as const,
                  actionNavigationType: 'page' as const,
                  actionUrl: 'about',
                  
                  
                  
                  
                  
                  
                  
                  
                  
                  
                  
                  
                };
                  await actionSystem.executeAction(actionConfig, {
                  cardIndex: index,
                  cardData: item,
                  sliderData: {
                    title: 'GALLERY',
                    subtitle: 'COLLECTION',
                    description: 'Explore this stunning 3D carousel showcase.'
                  }
                });
                } catch (error) {
                  console.error('Error executing card action:', error);
                }
              }
            }}
          className="three-d-slider-exported"
        />
    </div>
        <div
      id="responsive-comp-4"
      data-component-id="comp-4"
      className="absolute responsive-component"
      style={{
        // Desktop positioning (default) - using percentages with edge safety
        left: '28.92%',
        top: '1828px',
        width: 'auto',
        height: 'auto',
        // CSS custom properties for responsive positioning - desktop uses hybrid (X percentage, Y pixels), mobile/tablet use pixels
        '--desktop-x': '28.92%',
        '--desktop-y': '1828px',
        '--desktop-width': 'auto',
        '--desktop-height': 'auto',
        '--tablet-x': '347px',
        '--tablet-y': '1828px',
        '--tablet-width': 'auto',
        '--tablet-height': 'auto',
        '--mobile-x': '347px',
        '--mobile-y': '1828px',
        '--mobile-width': 'auto',
        '--mobile-height': 'auto',
      }}
    >
      <Button onClick={() => window.location.href = '#'}>Button</Button>
    </div>
        <div
      id="responsive-comp-5"
      data-component-id="comp-5"
      className="absolute responsive-component"
      style={{
        // Desktop positioning (default) - using percentages with edge safety
        left: '21.00%',
        top: '1357px',
        width: 'auto',
        height: 'auto',
        // CSS custom properties for responsive positioning - desktop uses hybrid (X percentage, Y pixels), mobile/tablet use pixels
        '--desktop-x': '21.00%',
        '--desktop-y': '1357px',
        '--desktop-width': 'auto',
        '--desktop-height': 'auto',
        '--tablet-x': '252px',
        '--tablet-y': '1357px',
        '--tablet-width': 'auto',
        '--tablet-height': 'auto',
        '--mobile-x': '252px',
        '--mobile-y': '1357px',
        '--mobile-width': 'auto',
        '--mobile-height': 'auto',
      }}
    >
      <Button onClick={() => window.location.href = '#'}>Button</Button>
    </div>
      </div>
      
    </>
  )
}