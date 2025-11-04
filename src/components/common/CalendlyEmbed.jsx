import { useEffect } from 'react'
import { useIntegrations } from '../../contexts/IntegrationContext'

export default function CalendlyEmbed({ className = '' }) {
  const { calendly: { url } } = useIntegrations()

  useEffect(() => {
    // Mock Calendly widget for demo purposes
    const mockCalendly = () => {
      const widget = document.querySelector('.calendly-inline-widget')
      if (widget) {
        widget.innerHTML = `
          <div style="padding: 20px; text-align: center; background: #f0f0f0;">
            <h3>Mock Calendly Booking Widget</h3>
            <p>Demo URL: ${url}</p>
            <div style="margin: 20px 0;">
              <h4>Available Time Slots (Demo)</h4>
              <button style="margin: 5px; padding: 10px; background: #007bff; color: white; border: none; border-radius: 4px;">Tomorrow 9:00 AM</button>
              <button style="margin: 5px; padding: 10px; background: #007bff; color: white; border: none; border-radius: 4px;">Tomorrow 10:00 AM</button>
              <button style="margin: 5px; padding: 10px; background: #007bff; color: white; border: none; border-radius: 4px;">Tomorrow 2:00 PM</button>
            </div>
          </div>
        `
      }
    }
    mockCalendly()
  }, [])

  return (
    <div className={`calendly-inline-widget ${className}`} 
      data-url={url}
      style={{ minWidth: '320px', height: '700px' }}
    />
  )
}