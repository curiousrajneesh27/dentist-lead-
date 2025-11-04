import { motion } from 'framer-motion'
import Header from './Header'
import Footer from './Footer'
import { PhoneIcon } from '@heroicons/react/24/outline'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-grow"
      >
        {children}
      </motion.main>

      <Footer />

      {/* Emergency Contact Float */}
      <div className="fixed bottom-4 right-4 z-50">
        <a
          href="tel:+13234652127"
          className="bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-full shadow-lg flex items-center space-x-2 transition-all hover:scale-105"
        >
          <PhoneIcon className="h-5 w-5" />
          <span className="hidden sm:inline">(323) 465-2127</span>
        </a>
      </div>
    </div>
  )
}