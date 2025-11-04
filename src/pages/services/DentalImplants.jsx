import { motion } from 'framer-motion'
import BeforeAfterGallery from '../components/BeforeAfterGallery'
import ServiceFAQ from '../components/ServiceFAQ'
import TestimonialCarousel from '../components/TestimonialCarousel'
import { ClockIcon, CheckIcon, ChartBarIcon } from '@heroicons/react/24/outline'

const implantSteps = [
  {
    name: 'Initial Consultation',
    description: 'Comprehensive evaluation and treatment planning',
    icon: ClockIcon,
  },
  {
    name: 'Implant Placement',
    description: 'Surgical placement of the dental implant',
    icon: CheckIcon,
  },
  {
    name: 'Healing Period',
    description: '3-6 months for osseointegration',
    icon: ChartBarIcon,
  },
  {
    name: 'Final Restoration',
    description: 'Placement of permanent crown or prosthetic',
    icon: CheckIcon,
  },
]

const implantFAQs = [
  {
    question: 'How long do dental implants last?',
    answer: 'With proper care and maintenance, dental implants can last a lifetime. The crown attached to the implant typically lasts 10-15 years before needing replacement.',
  },
  {
    question: 'Does getting a dental implant hurt?',
    answer: 'The procedure is performed under local anesthesia, so you will not feel pain during the surgery. Some discomfort during healing is normal and can be managed with over-the-counter pain medication.',
  },
  {
    question: 'Am I a candidate for dental implants?',
    answer: 'Most people with good general and oral health are candidates for implants. We will evaluate your bone density, gum health, and medical history during your consultation.',
  },
]

export default function DentalImplants() {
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
              Dental Implants
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              The permanent solution for missing teeth. Our dental implants look,
              feel, and function just like natural teeth.
            </p>
            <div className="mt-10 flex items-center gap-x-6">
              <a
                href="#consultation"
                className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Schedule Consultation
              </a>
              <a
                href="#process"
                className="text-sm font-semibold leading-6 text-gray-900"
              >
                Learn More <span aria-hidden="true">→</span>
              </a>
            </div>
          </motion.div>
          <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none xl:ml-32">
            <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1200&h=800&fit=crop&q=80"
                alt="Dental Implant Treatment"
                className="w-[76rem] rounded-md bg-white/5 shadow-2xl ring-1 ring-white/10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Process Section */}
      <div id="process" className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            The Implant Process
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Understanding each step of your dental implant journey
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
            {implantSteps.map((step, index) => (
              <motion.div
                key={step.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <dt className="flex flex-col items-center gap-y-4">
                  <step.icon
                    className="h-12 w-12 text-primary"
                    aria-hidden="true"
                  />
                  <div className="text-base font-semibold leading-7 text-gray-900">
                    {step.name}
                  </div>
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">{step.description}</p>
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-neutral">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Benefits of Dental Implants
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Discover why dental implants are the gold standard for tooth replacement
            </p>
          </div>
          {/* Add benefits content */}
        </div>
      </div>

      {/* Before/After Gallery */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <BeforeAfterGallery serviceType="implants" />
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-neutral">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <ServiceFAQ faqs={implantFAQs} />
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <TestimonialCarousel serviceType="implants" />
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Replace Missing Teeth?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-100">
              Schedule a consultation to learn if dental implants are right for you.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="#consultation"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-primary shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book Consultation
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