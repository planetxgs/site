'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'

const CTASection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section className="py-20 bg-gradient-to-br from-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Build What's Next?
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-4xl mx-auto leading-relaxed">
            Whether you're an organization ready to scale or a professional looking to grow —<br />
            <span className="font-semibold text-blue-300">Planet X is where ambition meets opportunity.</span>
          </p>
          <p className="text-lg mb-12 text-white/80 max-w-3xl mx-auto">
            Let's start the conversation that changes everything. Because the future won't wait — and neither should you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/contact" className="btn btn-primary text-lg px-8 py-4">
              Reach Out Today
            </Link>
            <Link href="/services" className="btn btn-secondary text-lg px-8 py-4">
              Explore Our Services
            </Link>
          </div>

          {/* Tagline Options */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 border border-white/20">
              <p className="text-sm font-medium text-blue-300">"Planet X — Where People Power Progress."</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 border border-white/20">
              <p className="text-sm font-medium text-blue-300">"Smart People. Smarter Solutions."</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 border border-white/20">
              <p className="text-sm font-medium text-blue-300">"Your Growth, Our Mission."</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 border border-white/20">
              <p className="text-sm font-medium text-blue-300">"Because Great Companies Deserve Great People."</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTASection
