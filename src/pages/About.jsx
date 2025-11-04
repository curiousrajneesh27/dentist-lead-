import { motion } from 'framer-motion'
import { CheckCircleIcon } from '@heroicons/react/24/outline'

const values = [
  {
    name: 'Patient-First Philosophy',
    description: 'Your comfort and well-being are our top priorities. We take time to listen and understand your needs.',
  },
  {
    name: 'Excellence in Care',
    description: 'We maintain the highest standards in dental care, using state-of-the-art technology and techniques.',
  },
  {
    name: 'Transparent Communication',
    description: 'We believe in clear, honest communication about treatment options and costs.',
  },
  {
    name: 'Community Focus',
    description: 'Proud to serve Larchmont Village and Hancock Park communities since our establishment.',
  },
]

const technologies = [
  'Digital X-rays with reduced radiation',
  'Intraoral cameras for detailed examination',
  'CEREC same-day crowns',
  'Laser dentistry for precise treatment',
  '3D imaging for implant planning',
  'Advanced sterilization systems',
]

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-primary/20">
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:flex lg:px-8 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-shrink-0 lg:pt-8"
          >
            <h1 className="mt-10 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              About Larchmont Dental Associates
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              A premier dental practice committed to delivering exceptional care
              in the heart of Los Angeles.
            </p>
          </motion.div>
          <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32">
            <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&h=800&fit=crop&q=80"
                alt="Larchmont Dental Associates Office"
                className="w-[76rem] rounded-md bg-white/5 shadow-2xl ring-1 ring-white/10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Practice History */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Our Story
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            For over two decades, Larchmont Dental Associates has been providing
            exceptional dental care to the Los Angeles community. Founded with a
            vision of combining advanced dental technology with personalized care,
            we've grown to become one of the area's most trusted dental practices.
          </p>
        </div>
      </div>

      {/* Practice Values */}
      <div className="bg-neutral">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Our Values
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              The principles that guide our practice and patient care
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
              {values.map((value, index) => (
                <motion.div
                  key={value.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col"
                >
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                    <CheckCircleIcon
                      className="h-5 w-5 flex-none text-primary"
                      aria-hidden="true"
                    />
                    {value.name}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{value.description}</p>
                  </dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Technology Section */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              State-of-the-Art Technology
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              We invest in advanced dental technology to provide the best possible care
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <ul
              role="list"
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {technologies.map((tech, index) => (
                <motion.li
                  key={tech}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-lg bg-neutral px-8 py-10"
                >
                  <p className="text-base font-semibold leading-7 text-gray-900">
                    {tech}
                  </p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Location Section */}
      <div className="bg-neutral">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Our Location
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Conveniently located in the heart of Larchmont Village, serving
              patients from Hancock Park and throughout Los Angeles.
            </p>
          </div>
          <div className="mt-16 rounded-lg overflow-hidden h-96">
            {/* Add Google Maps integration here */}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Experience the Difference
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-100">
              Join our family of satisfied patients and experience dental care
              the way it should be.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="#appointment"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-primary shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Schedule an Appointment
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