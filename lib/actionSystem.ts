// lib/actionSystem.ts
import { eventSystem } from './eventSystem'

export interface ActionConfig {
  actionType: 'none' | 'navigate' | 'alert' | 'openModal' | 'callApi' | 'emitEvent' | 'toggleVisibility' | 'updateState'

  // Navigate action
  actionNavigationType?: 'page' | 'url' | 'hash'
  actionUrl?: string
  actionTarget?: '_self' | '_blank'

  // Alert action
  actionMessage?: string

  // Modal action
  actionModalId?: string
  actionModalTitle?: string
  actionModalContent?: string

  // API action
  actionApiMethod?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  actionApiUrl?: string
  actionApiHeaders?: string // JSON string
  actionApiBody?: string // JSON string

  // Custom event action
  actionEventName?: string
  actionEventNameCustom?: string // For custom event names
  actionEventData?: string // JSON string

  // Component visibility action
  actionTargetComponentId?: string

  // State update action
  actionStateKey?: string
  actionStateValue?: string
}

class ActionSystem {
  private eventBus: Map<string, Function[]> = new Map()

  // Event emitter methods
  on(eventName: string, callback: Function) {
    if (!this.eventBus.has(eventName)) {
      this.eventBus.set(eventName, [])
    }
    this.eventBus.get(eventName)!.push(callback)
  }

  emit(eventName: string, data?: any) {
    const callbacks = this.eventBus.get(eventName)
    if (callbacks) {
      callbacks.forEach(callback => callback(data))
    }
  }

  // Execute an action based on configuration
  async executeAction(config: ActionConfig, context?: any) {
    try {
      switch (config.actionType) {
        case 'navigate':
          await this.executeNavigate(config)
          break
        case 'alert':
          await this.executeAlert(config)
          break
        case 'openModal':
          await this.executeOpenModal(config)
          break
        case 'callApi':
          await this.executeCallApi(config)
          break
        case 'emitEvent':
          await this.executeEmitEvent(config, context)
          break
        case 'toggleVisibility':
          await this.executeToggleVisibility(config)
          break
        case 'updateState':
          await this.executeUpdateState(config)
          break
        default:
          console.log('No action configured or unknown action type')
      }
    } catch (error) {
      console.error('Error executing action:', error)
      // Show user-friendly error
      alert(`Action failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  // Navigate action
  private async executeNavigate(config: ActionConfig) {
    if (!config.actionUrl) {
      throw new Error('Navigation URL is required')
    }

    const target = config.actionTarget || '_self'
    const url = config.actionUrl
    const navType = config.actionNavigationType || 'page'

    if (navType === 'hash') {
      // Scroll to element with ID
      const element = document.getElementById(url.replace('#', ''))
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    } else if (navType === 'page') {
      // Internal navigation
      if (target === '_blank') {
        window.open(url, '_blank')
      } else {
        window.location.href = url
      }
    } else {
      // External URL
      if (target === '_blank') {
        window.open(url, '_blank')
      } else {
        window.location.href = url
      }
    }
  }

  // Alert action
  private async executeAlert(config: ActionConfig) {
    const message = config.actionMessage || 'Alert triggered!'
    alert(message)
  }

  // Modal action
  private async executeOpenModal(config: ActionConfig) {
    const modalId = config.actionModalId
    if (!modalId) {
      throw new Error('Modal ID is required')
    }

    // Try to find existing modal
    let modal = document.getElementById(modalId)

    if (!modal) {
      // Create modal dynamically
      modal = this.createModal(modalId, config.actionModalTitle, config.actionModalContent)
      document.body.appendChild(modal)
    }

    // Show modal
    modal.style.display = 'flex'
    modal.classList.add('animate-fadeIn')
  }

  // API action
  private async executeCallApi(config: ActionConfig) {
    if (!config.actionApiUrl) {
      throw new Error('API URL is required')
    }

    const method = config.actionApiMethod || 'GET'
    const headers = config.actionApiHeaders ? JSON.parse(config.actionApiHeaders) : {}
    const body = config.actionApiBody ? JSON.parse(config.actionApiBody) : undefined

    const response = await fetch(config.actionApiUrl, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      },
      body: body ? JSON.stringify(body) : undefined
    })

    if (!response.ok) {
      throw new Error(`API call failed: ${response.status} ${response.statusText}`)
    }

    const result = await response.json()
    console.log('API call successful:', result)
    return result
  }

  // Custom event action
  private async executeEmitEvent(config: ActionConfig, context?: any) {
    let eventName = config.actionEventName

    // Handle custom event name
    if (eventName === 'custom' && (config as any).actionEventNameCustom) {
      eventName = (config as any).actionEventNameCustom
    }

    if (!eventName) {
      throw new Error('Event name is required')
    }

    let eventData = context || {}

    if (config.actionEventData) {
      try {
        const parsedData = JSON.parse(config.actionEventData)
        eventData = { ...eventData, ...parsedData }
      } catch (error) {
        console.warn('Failed to parse event data JSON:', error)
      }
    }

    // Emit to both internal event bus and global event system
    this.emit(eventName, eventData)
    eventSystem.trigger(eventName, eventData)
  }

  // Toggle visibility action
  private async executeToggleVisibility(config: ActionConfig) {
    const targetId = config.actionTargetComponentId
    if (!targetId) {
      throw new Error('Target component ID is required')
    }

    const element = document.getElementById(targetId)
    if (element) {
      element.style.display = element.style.display === 'none' ? 'block' : 'none'
    }
  }

  // Update state action
  private async executeUpdateState(config: ActionConfig) {
    const key = config.actionStateKey
    const value = config.actionStateValue

    if (!key) {
      throw new Error('State key is required')
    }

    // This is a basic implementation - in a real app you'd integrate with your state management
    console.log(`Updating state: ${key} = ${value}`)

    // Emit state change event
    this.emit('stateChange', { key, value })
  }

  // Helper method to create modal
  private createModal(modalId: string, title?: string, content?: string) {
    const modal = document.createElement('div')
    modal.id = modalId
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'
    modal.style.display = 'none'

    modal.innerHTML = `
      <div class="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-lg font-semibold">${title || 'Modal'}</h3>
          <button onclick="this.closest('.fixed').style.display='none'" class="text-gray-500 hover:text-gray-700">
            ×
          </button>
        </div>
        <div class="mb-4">
          ${content || 'Modal content'}
        </div>
        <div class="flex justify-end">
          <button onclick="this.closest('.fixed').style.display='none'" class="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">
            Close
          </button>
        </div>
      </div>
    `

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none'
      }
    })

    return modal
  }
}

// Global action system instance
export const actionSystem = new ActionSystem()

// Helper function to execute action from component props
export function executeComponentAction(props: any, context?: any) {
  const config: ActionConfig = {
    actionType: props.actionType,
    actionNavigationType: props.actionNavigationType,
    actionUrl: props.actionUrl,
    actionTarget: props.actionTarget,
    actionMessage: props.actionMessage,
    actionModalId: props.actionModalId,
    actionModalTitle: props.actionModalTitle,
    actionModalContent: props.actionModalContent,
    actionApiMethod: props.actionApiMethod,
    actionApiUrl: props.actionApiUrl,
    actionApiHeaders: props.actionApiHeaders,
    actionApiBody: props.actionApiBody,
    actionEventName: props.actionEventName,
    actionEventNameCustom: props.actionEventNameCustom,
    actionEventData: props.actionEventData,
    actionTargetComponentId: props.actionTargetComponentId,
    actionStateKey: props.actionStateKey,
    actionStateValue: props.actionStateValue
  }

  return actionSystem.executeAction(config, context)
}