import { createContext, useContext, useState, useEffect } from 'react'

const IntegrationContext = createContext()

export function IntegrationProvider({ children }) {
  // Calendly configuration (mock data)
  const calendlyUrl = 'https://calendly.com/demo/dentist-appointment'

  // Intercom configuration (mock data)
  const [intercomConfig] = useState({
    appId: 'mock_app_id_12345',
    name: 'Demo User',
    email: 'demo@example.com',
    created_at: new Date().getTime(),
  })

  // Google Maps configuration (mock data)
  const [mapsConfig] = useState({
    apiKey: 'mock_maps_api_key_12345',
    defaultCenter: {
      lat: 40.7128, // New York City coordinates for demo
      lng: -74.0060,
    },
    defaultZoom: 15,
  })

  // Initialize integrations
  useEffect(() => {
    // Initialize any necessary integrations here
    console.log('Integrations initialized')
  }, [])

  const value = {
    calendly: {
      url: calendlyUrl,
    },
    intercom: intercomConfig,
    maps: mapsConfig,
  }

  return (
    <IntegrationContext.Provider value={value}>
      {children}
    </IntegrationContext.Provider>
  )
}

export function useIntegrations() {
  const context = useContext(IntegrationContext)
  if (context === undefined) {
    throw new Error('useIntegrations must be used within an IntegrationProvider')
  }
  return context
}