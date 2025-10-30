'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaAward, FaClock, FaShieldAlt, FaChartBar } from 'react-icons/fa'

const FeaturesSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const features = [
    {
      icon: FaAward,
      title: 'Tailored Solutions',
      description: 'We listen first, act next. Every engagement starts with understanding you.'
    },
    {
      icon: FaClock,
      title: 'Industry Expertise',
      description: 'From IT to retail, we know the terrain — and how to win on it.'
    },
    {
      icon: FaShieldAlt,
      title: 'Transparency',
      description: 'No buzzwords, no fine print — just honest, results-driven collaboration.'
    },
    {
      icon: FaChartBar,
      title: 'Agility',
      description: 'The world changes overnight. We\'re built to move with it.'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Clients Choose Planet X</h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Imagine this: Your next hire doesn't just fill a seat — they fuel innovation. That's the Planet X difference.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="text-center group"
            >
              <div className="w-20 h-20 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-white/20 transition-all duration-300">
                <feature.icon className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-white/90 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
