'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaBuilding, FaBullseye, FaEye, FaHeart, FaAward, FaClock, FaShieldAlt, FaChartBar } from 'react-icons/fa'
import PageHero from '@/components/PageHero'

const AboutPage = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const stats = [
    { number: '500+', label: 'Successful Placements' },
    { number: '50+', label: 'Client Companies' },
    { number: '95%', label: 'Client Satisfaction' },
    { number: '5+', label: 'Years of Experience' },
    { number: '15+', label: 'Industry Sectors' },
    { number: '24/7', label: 'Support Available' },
  ]

  const missionVision = [
    {
      icon: FaBullseye,
      title: 'Our Mission',
      description: 'To provide exceptional human resource solutions that empower organizations to achieve their goals while creating meaningful career opportunities for talented individuals across various industries.'
    },
    {
      icon: FaEye,
      title: 'Our Vision',
      description: 'To be the leading HR solutions provider in India, recognized for our innovative approaches, exceptional service delivery, and commitment to fostering sustainable business growth through people excellence.'
    },
    {
      icon: FaHeart,
      title: 'Our Values',
      description: 'Integrity, Excellence, Innovation, and Partnership form the cornerstone of our operations. We believe in building long-term relationships based on trust, transparency, and mutual success.'
    }
  ]

  const whyChooseUs = [
    {
      icon: FaAward,
      title: 'Proven Track Record',
      description: 'Over 500 successful placements and 95% client satisfaction rate across diverse industries.'
    },
    {
      icon: FaClock,
      title: 'Quick Turnaround',
      description: 'Efficient processes and dedicated teams ensure fast delivery without compromising on quality.'
    },
    {
      icon: FaShieldAlt,
      title: 'Compliance & Security',
      description: 'Full compliance with labor laws and data protection regulations across all jurisdictions.'
    },
    {
      icon: FaChartBar,
      title: 'Data-Driven Insights',
      description: 'Advanced analytics and reporting to help you make informed decisions about your workforce.'
    }
  ]

  return (
    <div>
      <PageHero 
        title="About Planet X Global Solutions"
        subtitle="Empowering businesses through comprehensive HR solutions and strategic partnerships"
      />

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Planet X Global Solutions Pvt Ltd was founded with a vision to revolutionize the human resource landscape in India. We believe that people are the most valuable asset of any organization, and our mission is to bridge the gap between exceptional talent and outstanding opportunities.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Since our inception, we have been committed to providing comprehensive HR solutions that drive business growth and employee satisfaction. Our team of experienced professionals brings together decades of expertise in recruitment, training, and human resource management.
              </p>
            </div>
            <div className="flex justify-center">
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
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {missionVision.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white p-8 rounded-2xl text-center shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="text-3xl text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-800">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Why Choose Planet X Global Solutions?</h2>
            <p className="section-subtitle">We deliver results that matter to your business</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="text-3xl text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-800">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl"
              >
                <h3 className="text-3xl font-bold text-primary-500 mb-2">{stat.number}</h3>
                <p className="text-white/90 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
