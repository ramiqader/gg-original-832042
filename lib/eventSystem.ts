
// Event system types
type EventHandler = (data?: any) => void
type EventRegistry = Record<string, EventHandler>


// Global event registry
let globalEventRegistry: EventRegistry = {}

// Default event handlers
const defaultEventHandlers: EventRegistry = {
  // Button events
  onButtonClick: (data) => {
    console.log('🔘 Button clicked:', data)
    alert(`Button "${data?.text || 'Button'}" was clicked!`)
  },
  onSubmitClick: (data) => {
    console.log('✅ Submit clicked:', data)
    alert('Form submitted! You can add form validation here.')
  },
  onCancelClick: (data) => {
    console.log('❌ Cancel clicked:', data)
    alert('Action cancelled!')
  },

  // Form events
  onInputChange: (data) => {
    console.log('📝 Input changed:', data)
  },
  onFormSubmit: (data) => {
    console.log('📋 Form submitted:', data)
    alert('Form submitted with data: ' + JSON.stringify(data))
  },
  onSwitchToggle: (data) => {
    console.log('🔄 Switch toggled:', data)
  },
  onCheckboxToggle: (data) => {
    console.log('☑️ Checkbox toggled:', data)
  },

  // Card events
  onCardClick: (data) => {
    console.log('🃏 Card clicked:', data)
    alert(`Card "${data?.title || 'Card'}" was clicked!`)
  },

  // Navigation events
  onHomeClick: (data) => {
    console.log('🏠 Home navigation:', data)
    window.location.href = '/'
  },
  onAboutClick: (data) => {
    console.log('ℹ️ About navigation:', data)
    window.location.href = '/about'
  },
  onServicesClick: (data) => {
    console.log('🛠️ Services navigation:', data)
    window.location.href = '/services'
  },
  onContactClick: (data) => {
    console.log('📞 Contact navigation:', data)
    window.location.href = '/contact'
  },

  // Visibility control events
  showComponent: (data) => {
    console.log('👁️ Show component:', data)
    const targetId = data?.targetId || data?.componentId
    if (targetId) {
      const element = document.querySelector(`[data-component-id="${targetId}"]`) as HTMLElement
      if (element) {
        element.style.display = ''
        element.style.opacity = '0'
        element.style.transform = 'scale(0.8)'
        element.style.transition = 'all 0.3s ease'

        // Animate in
        setTimeout(() => {
          element.style.opacity = '1'
          element.style.transform = 'scale(1)'
        }, 10)

        console.log(`✅ Component ${targetId} is now visible`)
      } else {
        console.warn(`⚠️ Component ${targetId} not found`)
      }
    }
  },

  hideComponent: (data) => {
    console.log('🙈 Hide component:', data)
    const targetId = data?.targetId || data?.componentId
    if (targetId) {
      const element = document.querySelector(`[data-component-id="${targetId}"]`) as HTMLElement
      if (element) {
        element.style.transition = 'all 0.3s ease'
        element.style.opacity = '0'
        element.style.transform = 'scale(0.8)'

        // Hide after animation
        setTimeout(() => {
          element.style.display = 'none'
        }, 300)

        console.log(`✅ Component ${targetId} is now hidden`)
      } else {
        console.warn(`⚠️ Component ${targetId} not found`)
      }
    }
  },

  toggleComponent: (data) => {
    console.log('🔄 Toggle component:', data)
    const targetId = data?.targetId || data?.componentId
    if (targetId) {
      const element = document.querySelector(`[data-component-id="${targetId}"]`) as HTMLElement
      if (element) {
        const isVisible = element.style.display !== 'none' && element.style.opacity !== '0'
        if (isVisible) {
          defaultEventHandlers.hideComponent(data)
        } else {
          defaultEventHandlers.showComponent(data)
        }
      }
    }
  }
}

// Merge global registry with defaults
globalEventRegistry = { ...defaultEventHandlers, ...globalEventRegistry }

// Event system functions
export const eventSystem = {
  // Register a custom event handler
  register: (eventName: string, handler: EventHandler) => {
    globalEventRegistry[eventName] = handler
    console.log(`📝 Registered event handler: ${eventName}`)
  },

  // Trigger an event
  trigger: (eventName: string, data?: any) => {
    const handler = globalEventRegistry[eventName]
    if (handler) {
      console.log(`🚀 Triggering event: ${eventName}`, data)
      handler(data)
    } else {
      console.warn(`⚠️ No handler found for event: ${eventName}`)
    }
  },

  // Get all registered events
  getEvents: () => {
    return Object.keys(globalEventRegistry)
  },

  // Remove an event handler
  unregister: (eventName: string) => {
    delete globalEventRegistry[eventName]
    console.log(`🗑️ Unregistered event handler: ${eventName}`)
  }
}

// Auto-register common events on window for global access
if (typeof window !== 'undefined') {
  // @ts-ignore
  window.eventSystem = eventSystem
  
  // Register default handlers globally
  Object.keys(defaultEventHandlers).forEach(eventName => {
    // @ts-ignore
    window[eventName] = (data?: any) => eventSystem.trigger(eventName, data)
  })
  
  console.log('🌐 Event system registered globally on window')
  console.log('📋 Available events:', Object.keys(defaultEventHandlers))
}

export type { EventHandler, EventRegistry }
