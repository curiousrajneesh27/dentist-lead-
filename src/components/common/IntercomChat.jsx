import { useEffect } from 'react'
import { useIntegrations } from '../../contexts/IntegrationContext'

export default function IntercomChat() {
  const { intercom: { appId, ...userData } } = useIntegrations()

  useEffect(() => {
    // Create mock chat widget
    const createMockChat = () => {
      const mockChat = document.createElement('div')
      mockChat.style.position = 'fixed'
      mockChat.style.bottom = '20px'
      mockChat.style.right = '20px'
      mockChat.style.backgroundColor = '#007bff'
      mockChat.style.color = 'white'
      mockChat.style.padding = '15px'
      mockChat.style.borderRadius = '50%'
      mockChat.style.cursor = 'pointer'
      mockChat.style.boxShadow = '0 2px 6px rgba(0,0,0,0.2)'
      mockChat.style.zIndex = '1000'
      mockChat.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>'
      
      mockChat.onclick = () => {
        alert('Mock Chat Widget\n\nApp ID: ' + appId + '\nUser: ' + userData.name + '\nEmail: ' + userData.email)
      }
      
      document.body.appendChild(mockChat)
    }

    createMockChat()

    return () => {
      const mockChat = document.querySelector('.mock-chat')
      if (mockChat) {
        document.body.removeChild(mockChat)
      }
    }
  }, [appId, userData])

  return null // This component doesn't render anything visible
}