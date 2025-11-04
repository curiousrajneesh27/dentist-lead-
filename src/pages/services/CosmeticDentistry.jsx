import { motion } from 'framer-motion'
import BeforeAfterGallery from '../components/BeforeAfterGallery'
import ServiceFAQ from '../components/ServiceFAQ'
import TestimonialCarousel from '../components/TestimonialCarousel'
import { CheckIcon } from '@heroicons/react/24/outline'

const services = [
  {
    name: 'Porcelain Veneers',
    description: 'Custom-made shells that cover the front surface of teeth to improve appearance',
  },
  {
    name: 'Professional Teeth Whitening',
    description: 'Advanced in-office and take-home whitening solutions for a brighter smile',
  },
  {
    name: 'Dental Bonding',
    description: 'Tooth-colored resin material to repair chipped, cracked, or discolored teeth',
  },
  {
    name: 'Smile Design',
    description: 'Comprehensive treatment planning for complete smile makeovers',
  },
]

const cosmeticFAQs = [
  {
    question: 'How much do cosmetic procedures cost?',
    answer: 'Cosmetic dental procedures vary in cost depending on the treatment type and extent. We offer financing options and will provide a detailed cost breakdown during your consultation.',
  },
  {
    question: "What's the difference between veneers and bonding?",
    answer: 'Veneers are thin porcelain shells custom-made to cover the front of teeth, while bonding uses a tooth-colored resin applied directly to the tooth. Veneers are more durable and long-lasting but also more expensive.',
  },
  {
    question: 'How long does teeth whitening last?',
    answer: 'Professional teeth whitening results can last from 6 months to 2 years, depending on oral hygiene, diet, and lifestyle habits. Touch-up treatments can help maintain results.',
  },
]

export default function CosmeticDentistry() {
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
              Cosmetic Dentistry
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Transform your smile with our advanced cosmetic dentistry services. Our expert team
              combines artistry and precision to create beautiful, natural-looking results.
            </p>
            <div className="mt-10 flex items-center gap-x-6">
              <a
                href="#consultation"
                className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Book a Consultation
              </a>
              <a
                href="#services"
                className="text-sm font-semibold leading-6 text-gray-900"
              >
                Learn More <span aria-hidden="true">→</span>
              </a>
            </div>
          </motion.div>
          <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32">
            <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
              <img
                src="/images/cosmetic-dentistry-hero.jpg"
                alt="Cosmetic Dentistry Results"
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
            Our Cosmetic Services
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            We offer a comprehensive range of cosmetic dental services to help you achieve
            the smile you've always wanted.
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

      {/* Before/After Gallery */}
      <div className="bg-neutral">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <BeforeAfterGallery />
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <ServiceFAQ faqs={cosmeticFAQs} />
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-neutral">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <TestimonialCarousel serviceType="cosmetic" />
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Transform Your Smile?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-100">
              Schedule a consultation with our cosmetic dentistry experts today and
              take the first step towards your dream smile.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="#consultation"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-primary shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book Your Consultation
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