import { useEffect, useState } from 'react'
import { StarIcon } from '@heroicons/react/20/solid'
import { motion } from 'framer-motion'

const testimonials = [
  {
    id: 1,
    text: "Dr. Kezian transformed my smile! Highly professional and caring.",
    author: "Victor D.",
    location: "Los Angeles, CA",
    rating: 5
  },
  {
    id: 2,
    text: "Best dental experience I've ever had. The staff is amazing and Dr. Kezian made me feel so comfortable.",
    author: "Sarah M.",
    location: "Hancock Park, LA",
    rating: 5
  },
  {
    id: 3,
    text: "I had a dental emergency and they saw me right away. Exceptional service!",
    author: "James R.",
    location: "Larchmont Village",
    rating: 5
  },
  {
    id: 4,
    text: "The entire team is professional, friendly, and thorough. Wouldn't go anywhere else!",
    author: "Emily K.",
    location: "Los Angeles, CA",
    rating: 5
  },
  {
    id: 5,
    text: "Dr. Steven Kezian's attention to detail is remarkable. My veneers look absolutely natural.",
    author: "Michael P.",
    location: "Beverly Hills, CA",
    rating: 5
  }
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrentIndex((current) => (current + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const currentTestimonial = testimonials[currentIndex]

  return (
    <div className="bg-neutral py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            What Our Patients Say
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Read about real experiences from our valued patients
          </p>
        </div>

        <motion.div
          key={currentTestimonial.id}
          initial={{ opacity: 0, x: direction * 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -direction * 100 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-16 max-w-2xl rounded-3xl ring-1 ring-gray-200 sm:mt-20 lg:mx-0 lg:flex lg:max-w-none"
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

        <div className="mt-8 flex justify-center space-x-3">
          {testimonials.map((_, index) => (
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