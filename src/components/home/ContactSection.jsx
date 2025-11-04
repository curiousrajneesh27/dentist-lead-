import { useState } from 'react'
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api'
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/outline'

const GOOGLE_MAPS_API_KEY = 'YOUR_API_KEY' // Replace with actual API key

const officeLocation = {
  lat: 34.0841, // Replace with actual coordinates
  lng: -118.3243,
}

export default function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log({ name, email, phone, message })
  }

  return (
    <div className="bg-neutral py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Contact Us
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Schedule your appointment today or reach out with any questions
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 text-base leading-7 sm:grid-cols-2 sm:gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          <div>
            <h3 className="border-l border-primary pl-6 font-semibold text-gray-900">
              Office Hours
            </h3>
            <address className="border-l border-gray-200 pl-6 pt-2 not-italic text-gray-600">
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: By Appointment</p>
              <p>Sunday: Closed</p>
            </address>
          </div>
          <div>
            <h3 className="border-l border-primary pl-6 font-semibold text-gray-900">
              Contact Info
            </h3>
            <div className="border-l border-gray-200 pl-6 pt-2">
              <p className="flex items-center gap-x-3">
                <PhoneIcon className="h-5 w-5 text-gray-400" />
                <a href="tel:+13234652127" className="hover:text-primary">
                  (323) 465-2127
                </a>
              </p>
              <p className="mt-4 flex items-center gap-x-3">
                <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                <a href="mailto:info@larchmontdental.com" className="hover:text-primary">
                  info@larchmontdental.com
                </a>
              </p>
              <p className="mt-4 flex items-center gap-x-3">
                <MapPinIcon className="h-5 w-5 text-gray-400" />
                <span>Larchmont Village, Los Angeles, CA</span>
              </p>
            </div>
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="border-l border-primary pl-6 font-semibold text-gray-900">
              Send us a message
            </h3>
            <form onSubmit={handleSubmit} className="border-l border-gray-200 pl-6 pt-2">
              <div className="grid grid-cols-1 gap-y-6">
                <div>
                  <label htmlFor="name" className="sr-only">
                    Full name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    autoComplete="name"
                    className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    autoComplete="email"
                    className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="sr-only">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    autoComplete="tel"
                    className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="sr-only">
                    Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    rows={4}
                    className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                    placeholder="Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
                <div>
                  <button
                    type="submit"
                    className="rounded-md bg-primary px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Send message
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-16 rounded-lg overflow-hidden h-96">
          <LoadScript googleMapsApiKey={GOOGLE_MAPS_API_KEY}>
            <GoogleMap
              mapContainerStyle={{ width: '100%', height: '100%' }}
              center={officeLocation}
              zoom={15}
            >
              <Marker position={officeLocation} />
            </GoogleMap>
          </LoadScript>
        </div>
      </div>
    </div>
  )
}