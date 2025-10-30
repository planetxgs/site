'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const AboutSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
            Who We Are
          </h2>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            At Planet X, we believe that people are every organization's greatest advantage. We exist to help companies unlock that advantage — through smarter talent strategies, performance-driven development, and seamless HR operations.
          </p>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            Our approach blends global best practices with local expertise, ensuring that every solution feels tailor-made, practical, and future-ready. Because let's be honest — the business world changes fast. You deserve a partner who moves faster.
          </p>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed font-semibold">
            We're not just another consulting or staffing company. We're your growth partner — helping you recruit, train, and empower the right people so your business doesn't just function… it flourishes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
              Our Mission
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-600">
                  To recruit, train, develop, and deploy exceptional professionals who drive business results and elevate organizational culture.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-600">
                  To collaborate with individuals, companies, and institutions in building sustainable, performance-driven ecosystems.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-600">
                  To deliver allied services — from HR consulting and performance appraisals to compliance and benefits management — that make work simpler, smarter, and more human.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-600">
                  To pursue excellence in every engagement, every project, and every partnership we build.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center"
          >
            <div className="w-80 h-80 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl flex items-center justify-center shadow-2xl border border-blue-200 p-6">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-4">
                  <img
                    src="/globe.png"
                    alt="Planet X Global Solutions"
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Global Solutions</h3>
                <p className="text-gray-600 text-sm">Connecting People & Opportunities</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection