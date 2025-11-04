import { useState } from 'react'
import { Dialog } from '@headlessui/react'
import { motion } from 'framer-motion'

const beforeAfterCases = [
  {
    id: 1,
    title: 'Smile Makeover',
    before: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop&q=80',
    after: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop&q=80',
    description: 'Complete smile transformation with porcelain veneers',
  },
  {
    id: 2,
    title: 'Cosmetic Bonding',
    before: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop&q=80&sat=-100',
    after: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&h=400&fit=crop&q=80',
    description: 'Repair of chipped front teeth using composite bonding',
  },
  {
    id: 3,
    title: 'Whitening Results',
    before: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop&q=80&sat=-50',
    after: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop&q=80',
    description: 'Professional teeth whitening treatment',
  },
]

export default function BeforeAfterGallery() {
  const [selectedCase, setSelectedCase] = useState(null)

  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Smile Transformations
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            See the results of our cosmetic dentistry expertise
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {beforeAfterCases.map((caseItem, index) => (
            <motion.div
              key={caseItem.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative cursor-pointer group"
              onClick={() => setSelectedCase(caseItem)}
            >
              <div className="aspect-[3/2] w-full overflow-hidden rounded-lg bg-gray-100">
                <div className="relative h-full">
                  <div className="absolute inset-0 w-1/2">
                    <img
                      src={caseItem.before}
                      alt={`Before ${caseItem.title}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 left-1/2 w-1/2">
                    <img
                      src={caseItem.after}
                      alt={`After ${caseItem.title}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 group-hover:opacity-75" />
                </div>
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900">
                {caseItem.title}
              </h3>
              <p className="text-sm leading-6 text-gray-600">
                {caseItem.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal for detailed view */}
      <Dialog
        open={selectedCase !== null}
        onClose={() => setSelectedCase(null)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="mx-auto max-w-3xl rounded-lg bg-white p-6">
            {selectedCase && (
              <div>
                <Dialog.Title className="text-lg font-medium leading-6 text-gray-900 mb-4">
                  {selectedCase.title}
                </Dialog.Title>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <img
                      src={selectedCase.before}
                      alt={`Before ${selectedCase.title}`}
                      className="w-full rounded-lg"
                    />
                    <p className="mt-2 text-sm text-gray-500 text-center">Before</p>
                  </div>
                  <div>
                    <img
                      src={selectedCase.after}
                      alt={`After ${selectedCase.title}`}
                      className="w-full rounded-lg"
                    />
                    <p className="mt-2 text-sm text-gray-500 text-center">After</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-gray-600">
                  {selectedCase.description}
                </p>
                <button
                  onClick={() => setSelectedCase(null)}
                  className="mt-6 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary/90"
                >
                  Close
                </button>
              </div>
            )}
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  )
}