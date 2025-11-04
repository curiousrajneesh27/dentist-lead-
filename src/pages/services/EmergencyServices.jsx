import { motion } from 'framer-motion'
import ServiceFAQ from '../components/ServiceFAQ'
import TestimonialCarousel from '../components/TestimonialCarousel'
import { PhoneIcon, ClockIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'

const emergencyServices = [
  {
    name: 'Severe Tooth Pain',
    description: 'Immediate relief for acute dental pain',
    icon: ExclamationTriangleIcon,
  },
  {
    name: 'Broken or Chipped Teeth',
    description: 'Quick repair of damaged teeth',
    icon: ExclamationTriangleIcon,
  },
  {
    name: 'Lost Fillings or Crowns',
    description: 'Replacement of lost dental work',
    icon: ExclamationTriangleIcon,
  },
  {
    name: 'Dental Abscess',
    description: 'Treatment for dental infections',
    icon: ExclamationTriangleIcon,
  },
]

const emergencyFAQs = [
  {
    question: "What constitutes a dental emergency?",
    answer: "Dental emergencies include severe tooth pain, knocked-out teeth, broken or chipped teeth, lost fillings or crowns, and dental abscesses. If you're experiencing any of these, contact us immediately."
  },
  {
    question: "What should I do if my tooth is knocked out?",
    answer: "Pick up the tooth by the crown (not the root), rinse it gently without scrubbing, and try to place it back in the socket. If that's not possible, keep it in milk or saliva and seek immediate dental care."
  },
  {
    question: "How quickly can I be seen for an emergency?",
    answer: "We offer same-day emergency appointments and 24/7 availability for severe dental emergencies. Call us immediately at (323) 465-2127."
  },
]

export default function EmergencyServices() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-accent/20">
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:flex lg:px-8 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl flex-shrink-0 lg:mx-0 lg:max-w-xl lg:pt-8"
          >
            <div className="flex items-center gap-x-4 text-accent">
              <PhoneIcon className="h-8 w-8" aria-hidden="true" />
              <a
                href="tel:+13234652127"
                className="text-xl font-semibold leading-6"
              >
                (323) 465-2127
              </a>
            </div>
            <h1 className="mt-10 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Emergency Dental Care
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              24/7 emergency dental services when you need them most. Don't wait
              if you're in pain - contact us immediately.
            </p>
            <div className="mt-10 flex items-center gap-x-6">
              <a
                href="tel:+13234652127"
                className="rounded-md bg-accent px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Call Now
              </a>
              <a
                href="#services"
                className="text-sm font-semibold leading-6 text-gray-900"
              >
                Learn More <span aria-hidden="true">→</span>
              </a>
            </div>
          </motion.div>
          <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none xl:ml-32">
            <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
              <img
                src="/images/emergency-dental-hero.jpg"
                alt="Emergency Dental Care"
                className="w-[76rem] rounded-md bg-white/5 shadow-2xl ring-1 ring-white/10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div id="services" className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Emergency Services We Provide
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Quick response and expert care for all dental emergencies
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
            {emergencyServices.map((service, index) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <dt className="flex flex-col items-center gap-y-4">
                  <service.icon
                    className="h-12 w-12 text-accent"
                    aria-hidden="true"
                  />
                  <div className="text-base font-semibold leading-7 text-gray-900">
                    {service.name}
                  </div>
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">{service.description}</p>
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>

      {/* Available Hours Section */}
      <div className="bg-neutral">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl lg:text-center">
            <ClockIcon className="mx-auto h-12 w-12 text-primary" />
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              24/7 Availability
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              We understand that dental emergencies don't wait for business hours.
              That's why we're available 24/7 for urgent dental care.
            </p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <ServiceFAQ faqs={emergencyFAQs} />
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-neutral">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <TestimonialCarousel serviceType="emergency" />
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-accent">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Don't Wait - Get Emergency Care Now
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/90">
              If you're experiencing severe dental pain or injury,
              contact us immediately for emergency care.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="tel:+13234652127"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-accent shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Call (323) 465-2127
              </a>
              <a
                href="#location"
                className="text-sm font-semibold leading-6 text-white"
              >
                Get Directions <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}