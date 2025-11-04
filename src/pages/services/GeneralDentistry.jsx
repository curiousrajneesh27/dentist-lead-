import { motion } from 'framer-motion'
import ServiceFAQ from '../components/ServiceFAQ'
import TestimonialCarousel from '../components/TestimonialCarousel'
import { CheckIcon } from '@heroicons/react/24/outline'

const services = [
  {
    name: 'Dental Cleanings & Exams',
    description: 'Professional cleaning and comprehensive examination to maintain oral health',
  },
  {
    name: 'Fillings & Restorations',
    description: 'Tooth-colored fillings to repair cavities and restore damaged teeth',
  },
  {
    name: 'Root Canal Therapy',
    description: 'Treatment to save severely damaged or infected teeth',
  },
  {
    name: 'Gum Disease Treatment',
    description: 'Comprehensive periodontal care to maintain healthy gums',
  },
  {
    name: 'Tooth Extractions',
    description: 'Safe and comfortable removal of damaged or problematic teeth',
  },
]

const generalFAQs = [
  {
    question: 'How often should I get a dental checkup?',
    answer: 'We recommend a dental checkup and cleaning every six months for most patients. However, some patients may need more frequent visits based on their oral health needs.',
  },
  {
    question: 'Do you accept dental insurance?',
    answer: 'Yes, we accept most major dental insurance plans. Our staff will help you understand your coverage and maximize your benefits.',
  },
  {
    question: 'What should I do if I have a toothache?',
    answer: 'If you have a toothache, contact us immediately. While waiting for your appointment, rinse with warm water, floss to remove any trapped food, and take over-the-counter pain medication if needed.',
  },
]

export default function GeneralDentistry() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-primary/20">
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:flex lg:px-8 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl flex-shrink-0 lg:mx-0 lg:max-w-xl lg:pt-8"
          >
            <h1 className="mt-10 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              General Dentistry
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Comprehensive dental care for the whole family. Our expert team provides
              preventive care and treatments to maintain your oral health.
            </p>
            <div className="mt-10 flex items-center gap-x-6">
              <a
                href="#appointment"
                className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Schedule an Appointment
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
                src="/images/general-dentistry-hero.jpg"
                alt="General Dentistry Services"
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
            Our General Dentistry Services
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            We provide a full range of general dentistry services to keep your smile
            healthy and beautiful.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
            {services.map((service) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col"
              >
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <CheckIcon
                    className="h-5 w-5 flex-none text-primary"
                    aria-hidden="true"
                  />
                  {service.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">{service.description}</p>
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>

      {/* Preventive Care Section */}
      <div className="bg-neutral">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Preventive Care
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Regular dental checkups and cleanings are essential for maintaining good
              oral health and preventing dental problems before they start.
            </p>
          </div>
          {/* Add more content about preventive care */}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <ServiceFAQ faqs={generalFAQs} />
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-neutral">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <TestimonialCarousel serviceType="general" />
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Schedule Your Dental Checkup
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-100">
              Regular dental care is essential for maintaining a healthy smile.
              Book your appointment today.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="#appointment"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-primary shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book Appointment
              </a>
              <a
                href="tel:+13234652127"
                className="text-sm font-semibold leading-6 text-white"
              >
                Call Us <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}