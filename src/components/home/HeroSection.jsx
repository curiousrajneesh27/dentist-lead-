import { motion } from 'framer-motion'
import { ShieldCheckIcon, StarIcon, UserGroupIcon } from '@heroicons/react/24/outline'

const trustBadges = [
  { name: 'Licensed', icon: ShieldCheckIcon },
  { name: 'Experienced', icon: StarIcon },
  { name: 'Award-Winning', icon: UserGroupIcon },
]

export default function HeroSection() {
  return (
    <div className="relative">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          className="h-full w-full object-cover"
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&h=1080&fit=crop&q=80"
          alt="Modern Dental Office"
        />
        <div className="absolute inset-0 bg-gray-900/60 mix-blend-multiply" />
      </div>

      <div className="relative mx-auto max-w-7xl py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Premier Cosmetic & General Dentistry in Los Angeles
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-100">
            Experience exceptional dental care in Larchmont Village & Hancock Park
          </p>

          <div className="mt-10 flex justify-center gap-x-6">
            <a
              href="#book-appointment"
              className="rounded-md bg-accent px-8 py-3 text-lg font-semibold text-white shadow-sm hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Schedule Your Appointment
            </a>
            <a
              href="tel:+13234652127"
              className="rounded-md bg-white px-8 py-3 text-lg font-semibold text-primary shadow-sm hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Call (323) 465-2127
            </a>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 grid grid-cols-3 gap-8 md:gap-12">
            {trustBadges.map((badge) => (
              <motion.div
                key={badge.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-col items-center"
              >
                <badge.icon className="h-8 w-8 text-white" />
                <span className="mt-2 text-sm font-medium text-white">
                  {badge.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}