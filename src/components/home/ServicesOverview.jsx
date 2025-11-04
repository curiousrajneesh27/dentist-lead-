import { Link } from 'react-router-dom'
import {
  SparklesIcon,
  HeartIcon,
  PhoneIcon,
  CubeTransparentIcon,
} from '@heroicons/react/24/outline'

const services = [
  {
    name: 'Cosmetic Dentistry',
    description: 'Transform your smile with veneers, whitening, and smile design.',
    icon: SparklesIcon,
    href: '/services/cosmetic-dentistry',
  },
  {
    name: 'General Dentistry',
    description: 'Comprehensive care including cleanings, fillings, and exams.',
    icon: HeartIcon,
    href: '/services/general-dentistry',
  },
  {
    name: 'Emergency Services',
    description: '24/7 availability for urgent dental care needs.',
    icon: PhoneIcon,
    href: '/services/emergency',
  },
  {
    name: 'Dental Implants',
    description: 'Complete solution for missing teeth with permanent results.',
    icon: CubeTransparentIcon,
    href: '/services/dental-implants',
  },
]

export default function ServicesOverview() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Comprehensive dental care services delivered with expertise and compassion
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
            {services.map((service) => (
              <div key={service.name} className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <service.icon
                    className="h-5 w-5 flex-none text-primary"
                    aria-hidden="true"
                  />
                  {service.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">{service.description}</p>
                  <p className="mt-6">
                    <Link
                      to={service.href}
                      className="text-sm font-semibold leading-6 text-primary"
                    >
                      Learn more <span aria-hidden="true">→</span>
                    </Link>
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}