import { useState, useEffect } from 'react'
import { StarIcon } from '@heroicons/react/20/solid'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = {
  cosmetic: [
    {
      id: 1,
      text: "Dr. Kezian completely transformed my smile with veneers. The results exceeded my expectations!",
      author: "Sarah M.",
      location: "Los Angeles, CA",
      rating: 5
    },
    {
      id: 2,
      text: "The attention to detail in my smile makeover was incredible. Worth every penny!",
      author: "Michael P.",
      location: "Beverly Hills, CA",
      rating: 5
    }
  ],
  general: [
    {
      id: 1,
      text: "Best dental office I've ever been to. The staff is friendly and Dr. Kezian makes you feel at ease.",
      author: "David R.",
      location: "Larchmont Village",
      rating: 5
    },
    {
      id: 2,
      text: "Regular cleanings here are thorough but gentle. Great experience every time!",
      author: "Linda K.",
      location: "Hancock Park, LA",
      rating: 5
    }
  ],
  implants: [
    {
      id: 1,
      text: "My dental implant looks and feels just like a natural tooth. Amazing work!",
      author: "Robert J.",
      location: "Los Angeles, CA",
      rating: 5
    },
    {
      id: 2,
      text: "The implant process was much smoother than I expected. Dr. Kezian explained everything clearly.",
      author: "Patricia L.",
      location: "Los Angeles, CA",
      rating: 5
    }
  ],
  emergency: [
    {
      id: 1,
      text: "Had a terrible toothache on a Sunday, and they saw me right away. Lifesavers!",
      author: "James W.",
      location: "Los Angeles, CA",
      rating: 5
    },
    {
      id: 2,
      text: "Quick response to my emergency call and excellent care. So grateful!",
      author: "Emma S.",
      location: "Hancock Park, LA",
      rating: 5
    }
  ]
}

export default function TestimonialCarousel({ serviceType }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const serviceTestimonials = testimonials[serviceType] || testimonials.general

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrentIndex((current) => (current + 1) % serviceTestimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [serviceTestimonials.length])

  const currentTestimonial = serviceTestimonials[currentIndex]

  return (
    <div>
      <div className="mx-auto max-w-2xl lg:text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          What Our Patients Say
        </h2>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          Real experiences from our valued patients
        </p>
      </div>

      <div className="mx-auto mt-16 flow-root sm:mt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTestimonial.id}
            initial={{ opacity: 0, x: direction * 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -direction * 100 }}
            transition={{ duration: 0.5 }}
            className="relative mx-auto max-w-2xl rounded-3xl ring-1 ring-gray-200 sm:mt-20 lg:mx-0 lg:flex lg:max-w-none"
          >
            <div className="p-8 sm:p-10 lg:flex-auto">
              <div className="flex items-center">
                <div className="flex items-center">
                  {[0, 1, 2, 3, 4].map((rating) => (
                    <StarIcon
                      key={rating}
                      className={`h-5 w-5 ${
                        rating < currentTestimonial.rating
                          ? 'text-yellow-400'
                          : 'text-gray-300'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="ml-3 text-sm text-gray-700">
                  {currentTestimonial.rating} out of 5 stars
                </p>
              </div>

              <blockquote className="mt-6 text-xl font-semibold leading-8 text-gray-900">
                "{currentTestimonial.text}"
              </blockquote>

              <div className="mt-10 flex items-center gap-x-4">
                <div className="text-sm leading-6">
                  <p className="font-semibold text-gray-900">
                    {currentTestimonial.author}
                  </p>
                  <p className="text-gray-600">{currentTestimonial.location}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex justify-center space-x-3">
          {serviceTestimonials.map((_, index) => (
            <button
              key={index}
              className={`h-2 w-2 rounded-full ${
                index === currentIndex ? 'bg-primary' : 'bg-gray-300'
              }`}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1)
                setCurrentIndex(index)
              }}
            >
              <span className="sr-only">View testimonial {index + 1}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}