import { CheckIcon } from '@heroicons/react/24/outline'
import { motion } from 'framer-motion'

const features = [
  {
    name: 'Expert Cosmetic Dentistry Specialists',
    description: 'Advanced training in smile design and aesthetic dentistry',
  },
  {
    name: 'Advanced Technology and Techniques',
    description: 'State-of-the-art equipment for precise and comfortable care',
  },
  {
    name: 'Comfortable, Welcoming Environment',
    description: 'Modern office designed for your comfort and relaxation',
  },
  {
    name: 'Emergency Services Available',
    description: '24/7 emergency dental care when you need it most',
  },
  {
    name: 'Convenient Larchmont Village Location',
    description: 'Easy access from Hancock Park and surrounding areas',
  },
]

export default function FeaturedServices() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl sm:text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Why Choose Larchmont Dental?
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Experience the difference of personalized, expert dental care
          </p>
        </div>
      </div>
      <div className="mx-auto mt-16 max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col"
              >
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <CheckIcon
                    className="h-5 w-5 flex-none text-primary"
                    aria-hidden="true"
                  />
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}