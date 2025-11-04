import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const services = [
  {
    name: 'Cosmetic Dentistry',
    description: 'Transform your smile with our expert cosmetic dental services including veneers, whitening, and bonding.',
    features: ['Teeth Whitening', 'Veneers', 'Bonding', 'Smile Makeovers'],
  },
  {
    name: 'General Dentistry',
    description: 'Comprehensive dental care for your entire family with preventive and restorative treatments.',
    features: ['Cleanings', 'Fillings', 'Crowns', 'Root Canals'],
  },
  {
    name: 'Dental Implants',
    description: 'Restore your smile with permanent tooth replacement solutions that look and feel natural.',
    features: ['Single Implants', 'Multiple Implants', 'Full Arch Restoration', 'Bone Grafting'],
  },
  {
    name: 'Emergency Services',
    description: '24/7 emergency dental care when you need it most, treating urgent dental issues promptly.',
    features: ['Severe Pain Relief', 'Broken Teeth', 'Lost Fillings', 'Dental Trauma'],
  },
]

export default function Services() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-primary/20">
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl"
            >
              Our Services
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg leading-8 text-gray-600"
            >
              Comprehensive dental care tailored to your needs
            </motion.p>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col rounded-2xl bg-white p-8 shadow-lg ring-1 ring-gray-200"
            >
              <h3 className="text-2xl font-bold tracking-tight text-gray-900">
                {service.name}
              </h3>
              <p className="mt-4 text-base leading-7 text-gray-600">
                {service.description}
              </p>
              <ul className="mt-6 space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-x-3 text-sm leading-6 text-gray-600">
                    <svg
                      className="h-5 w-5 flex-none text-primary"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-x-2 text-sm font-semibold text-primary hover:text-primary/80"
                >
                  Learn more
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Get Started?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-100">
              Schedule your appointment today and experience exceptional dental care
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                to="/new-patients"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-primary shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book Appointment
              </Link>
              <Link
                to="/contact"
                className="text-sm font-semibold leading-6 text-white hover:text-gray-100"
              >
                Contact us <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}