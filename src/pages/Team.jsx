import { motion } from 'framer-motion'

const team = [
  {
    name: 'Dr. Michael Kezian',
    role: 'Lead Dentist',
    imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&h=600&fit=crop&q=80',
    bio: `Dr. Michael Kezian graduated from the University of the Pacific Arthur A. Dugoni School of Dentistry
    and has dedicated his career to providing exceptional dental care. With extensive training in cosmetic
    dentistry and dental implants, he is committed to delivering beautiful, lasting results for his patients.`,
    education: [
      'University of the Pacific Arthur A. Dugoni School of Dentistry',
      'Advanced Training in Cosmetic Dentistry',
      'Certified in Dental Implants',
    ],
    memberships: [
      'American Dental Association',
      'California Dental Association',
      'Los Angeles Dental Society',
    ],
  },
  {
    name: 'Dr. Steven Kezian',
    role: 'Dentist',
    imageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&h=600&fit=crop&q=80',
    bio: `Dr. Steven Kezian shares the same commitment to excellence in dental care. A graduate of the
    University of the Pacific Arthur A. Dugoni School of Dentistry, he specializes in general and
    restorative dentistry, helping patients maintain healthy, beautiful smiles.`,
    education: [
      'University of the Pacific Arthur A. Dugoni School of Dentistry',
      'Expertise in Restorative Dentistry',
    ],
    memberships: [
      'American Dental Association',
      'California Dental Association',
    ],
  },
  {
    name: 'Melissa T.',
    role: 'Dental Hygienist',
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=600&fit=crop&q=80',
    bio: 'With over 10 years of experience in dental hygiene, Melissa is dedicated to providing gentle, thorough cleanings and helping patients maintain optimal oral health.',
  },
  {
    name: 'Liss B.',
    role: 'Office Manager',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=600&fit=crop&q=80',
    bio: 'Liss ensures our office runs smoothly and efficiently, handling scheduling, insurance, and making sure our patients have the best possible experience.',
  },
  {
    name: 'Elba M.',
    role: 'Dental Assistant',
    imageUrl: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&h=600&fit=crop&q=80',
    bio: 'Elba assists our doctors with procedures and helps make patients feel comfortable during their visits.',
  },
  {
    name: 'Roxie A.',
    role: 'Front Desk Coordinator',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&h=600&fit=crop&q=80',
    bio: 'Roxie warmly welcomes our patients and handles scheduling, ensuring a smooth and pleasant experience from start to finish.',
  },
]

export default function Team() {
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
              Meet Our Team
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg leading-8 text-gray-600"
            >
              Our experienced team of dental professionals is dedicated to
              providing you with the highest quality care in a comfortable,
              welcoming environment.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Team Grid */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-8 gap-y-20 lg:grid-cols-2">
          {team.slice(0, 2).map((person, index) => (
            <motion.article
              key={person.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="flex flex-col items-start"
            >
              <div className="relative w-full">
                <img
                  src={person.imageUrl}
                  alt={person.name}
                  className="aspect-[3/2] w-full rounded-2xl object-cover"
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
              </div>
              <div className="max-w-xl">
                <div className="mt-8 flex items-center gap-x-4 text-xs">
                  <span className="text-gray-500">{person.role}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900">
                  {person.name}
                </h3>
                <p className="mt-5 text-sm leading-6 text-gray-600">{person.bio}</p>
                
                {person.education && (
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-gray-900">Education</h4>
                    <ul className="mt-2 text-sm text-gray-600 list-disc pl-5">
                      {person.education.map((edu) => (
                        <li key={edu}>{edu}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {person.memberships && (
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-gray-900">Professional Memberships</h4>
                    <ul className="mt-2 text-sm text-gray-600 list-disc pl-5">
                      {person.memberships.map((membership) => (
                        <li key={membership}>{membership}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mx-auto mt-24 grid max-w-7xl grid-cols-1 gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
          {team.slice(2).map((person, index) => (
            <motion.article
              key={person.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (index + 2) * 0.2 }}
              className="flex flex-col items-start"
            >
              <div className="relative w-full">
                <img
                  src={person.imageUrl}
                  alt={person.name}
                  className="aspect-[3/2] w-full rounded-2xl object-cover"
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
              </div>
              <div className="max-w-xl">
                <div className="mt-8 flex items-center gap-x-4 text-xs">
                  <span className="text-gray-500">{person.role}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900">
                  {person.name}
                </h3>
                <p className="mt-5 text-sm leading-6 text-gray-600">{person.bio}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Team Culture Section */}
      <div className="bg-neutral">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Our Culture
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              We foster a warm, collaborative environment where our team works
              together to provide the best possible care for our patients.
              Our commitment to excellence, continuous learning, and patient
              comfort defines who we are.
            </p>
          </div>
          <div className="mt-16">
            <img
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1200&h=800&fit=crop&q=80"
              alt="Larchmont Dental Team"
              className="w-full rounded-2xl"
            />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Meet Our Team?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-100">
              Schedule an appointment and experience our commitment to excellence
              in dental care.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="#appointment"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-primary shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book an Appointment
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