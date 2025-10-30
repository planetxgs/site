'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaUsers, FaGraduationCap, FaHandshake, FaChartLine } from 'react-icons/fa'

const HeroSection = () => {
  const floatingCards = [
    { icon: FaUsers, text: 'Recruitment', delay: 0 },
    { icon: FaGraduationCap, text: 'Training', delay: 0.5 },
    { icon: FaHandshake, text: 'Partnerships', delay: 1 },
    { icon: FaChartLine, text: 'Growth', delay: 1.5 },
  ]

  return (
    <section className="min-h-screen flex items-center relative bg-gradient-to-br from-blue-600 to-blue-800 overflow-hidden">
      {/* Background Particles */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.1)_1px,transparent_1px),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.1)_1px,transparent_1px),radial-gradient(circle_at_40%_80%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:50px_50px,80px_80px,60px_60px] animate-pulse" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              <span className="text-white">Planet X Global Solutions</span>
              <br />
              Pvt Ltd
            </h1>
            <p className="text-lg md:text-xl mb-4 text-white/90 leading-relaxed">
              Empowering People. Elevating Businesses. Expanding Possibilities.
            </p>
            <p className="text-xl md:text-2xl mb-8 text-white/90 leading-relaxed font-semibold">
              The Future of Work Starts Here
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/services" className="btn btn-primary">
                Our Services
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Get In Touch
              </Link>
            </div>
          </motion.div>

          {/* Floating Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-96 lg:h-[500px]"
          >
            {floatingCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: card.delay,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  repeatDelay: 3
                }}
                className={`floating-card ${
                  index === 0 ? 'top-4 left-4' :
                  index === 1 ? 'top-16 right-4' :
                  index === 2 ? 'bottom-20 left-8' :
                  'bottom-4 right-8'
                }`}
              >
                <card.icon className="text-3xl mb-3 mx-auto" />
                <span className="font-semibold text-lg">{card.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-6 border-2 border-white border-t-0 border-r-0 transform rotate-[-45deg]"
        />
      </motion.div>
    </section>
  )
}

export default HeroSection
