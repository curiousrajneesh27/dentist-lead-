import { motion } from 'framer-motion'
import { Disclosure } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

const faqs = [
  {
    category: 'General',
    questions: [
      {
        question: 'How much do cosmetic procedures cost?',
        answer: "Cosmetic dental procedure costs vary based on the specific treatment and extent of work needed. During your consultation, we'll provide a detailed treatment plan with associated costs.",
      },
      {
        question: "What's the difference between veneers and bonding?",
        answer: 'Veneers are thin porcelain shells custom-made to cover the front of teeth, while bonding uses a tooth-colored resin applied directly to the tooth. Veneers are more durable and long-lasting but also more expensive.',
      },
      {
        question: 'How long does teeth whitening last?',
        answer: 'Professional teeth whitening results typically last 6 months to 2 years, depending on oral hygiene, diet, and lifestyle habits. Touch-up treatments can help maintain results.',
      },
    ],
  },
  {
    category: 'Insurance & Payments',
    questions: [
      {
        question: 'Do you accept insurance?',
        answer: 'Yes, we accept most major dental insurance plans. Our staff will help verify your coverage and maximize your benefits.',
      },
      {
        question: 'What payment options do you offer?',
        answer: 'We accept cash, credit cards, and offer financing through CareCredit. We also provide payment plans for certain treatments.',
      },
      {
        question: 'How do I verify my insurance coverage?',
        answer: 'Contact our office with your insurance information, and our staff will help verify your coverage and explain your benefits.',
      },
    ],
  },
  {
    category: 'Appointments',
    questions: [
      {
        question: 'How can I schedule an appointment?',
        answer: 'You can schedule an appointment by calling our office at (323) 465-2127, using our online booking system, or sending us a message through our contact form.',
      },
      {
        question: 'Are you accepting new patients?',
        answer: 'Yes, we are currently accepting new patients and welcome you to our practice.',
      },
      {
        question: 'What should I bring to my first appointment?',
        answer: 'Please bring your ID, insurance card, completed new patient forms (available on our website), and a list of current medications.',
      },
    ],
  },
  {
    category: 'Emergency Care',
    questions: [
      {
        question: 'What should I do in a dental emergency?',
        answer: 'Contact our office immediately at (323) 465-2127. We offer 24/7 emergency services and will provide guidance on immediate steps to take.',
      },
      {
        question: 'What constitutes a dental emergency?',
        answer: 'Dental emergencies include severe tooth pain, knocked-out teeth, broken or chipped teeth, lost fillings or crowns, and dental abscesses.',
      },
    ],
  },
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function FAQ() {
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
              Frequently Asked Questions
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg leading-8 text-gray-600"
            >
              Find answers to common questions about our services, insurance,
              appointments, and more.
            </motion.p>
          </div>
        </div>
      </div>

      {/* FAQ Categories */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
        <div className="divide-y divide-gray-900/10">
          {faqs.map((category, categoryIndex) => (
            <div key={category.category} className="py-6">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                className="text-2xl font-bold leading-10 tracking-tight text-gray-900"
              >
                {category.category}
              </motion.h2>
              <dl className="mt-10 space-y-6 divide-y divide-gray-900/10">
                {category.questions.map((faq, faqIndex) => (
                  <motion.div
                    key={faq.question}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: categoryIndex * 0.1 + faqIndex * 0.1,
                    }}
                    className="pt-6"
                  >
                    <Disclosure as="div">
                      {({ open }) => (
                        <>
                          <dt>
                            <Disclosure.Button className="flex w-full items-start justify-between text-left text-gray-900">
                              <span className="text-base font-semibold leading-7">
                                {faq.question}
                              </span>
                              <span className="ml-6 flex h-7 items-center">
                                <ChevronDownIcon
                                  className={classNames(
                                    open ? '-rotate-180' : 'rotate-0',
                                    'h-6 w-6 transform transition-transform'
                                  )}
                                  aria-hidden="true"
                                />
                              </span>
                            </Disclosure.Button>
                          </dt>
                          <Disclosure.Panel as="dd" className="mt-2 pr-12">
                            <p className="text-base leading-7 text-gray-600">
                              {faq.answer}
                            </p>
                          </Disclosure.Panel>
                        </>
                      )}
                    </Disclosure>
                  </motion.div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Still Have Questions?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-100">
              Our team is here to help. Contact us for more information or to
              schedule an appointment.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="/contact"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-primary shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact Us
              </a>
              <a
                href="tel:+13234652127"
                className="text-sm font-semibold leading-6 text-white"
              >
                Call (323) 465-2127 <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}