import { motion } from 'framer-motion'

const doctors = [
  {
    name: 'Dr. Michael Kezian',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&h=600&fit=crop&q=80',
    credentials: 'University of the Pacific Arthur A. Dugoni School of Dentistry',
    bio: 'Making patients feel comfortable while delivering highest quality care',
  },
  {
    name: 'Dr. Steven Kezian',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&h=600&fit=crop&q=80',
    credentials: 'University of the Pacific Arthur A. Dugoni School of Dentistry',
    bio: 'Dedicated to providing exceptional dental care with a gentle touch',
  },
]

export default function DoctorProfile() {
  return (
    <div className="bg-neutral py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Meet Our Doctors
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Experienced professionals dedicated to your oral health and comfort
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          {doctors.map((doctor, index) => (
            <motion.article
              key={doctor.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="flex flex-col items-start"
            >
              <div className="relative w-full">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="aspect-[3/2] w-full rounded-2xl object-cover"
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
              </div>
              <div className="max-w-xl">
                <div className="mt-8 flex items-center gap-x-4 text-xs">
                  <time dateTime="2025" className="text-gray-500">
                    {doctor.credentials}
                  </time>
                </div>
                <div className="group relative">
                  <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                    <span className="absolute inset-0" />
                    {doctor.name}
                  </h3>
                  <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">
                    {doctor.bio}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  )
}