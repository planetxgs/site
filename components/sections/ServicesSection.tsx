'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FaUserTie, 
  FaHandshake, 
  FaCogs, 
  FaRocket,
  FaSearch,
  FaCode,
  FaFileContract,
  FaUserGraduate,
  FaBuilding,
  FaLandmark,
  FaTruck,
  FaNetworkWired,
  FaComments,
  FaGift,
  FaChartBar,
  FaBalanceScale,
  FaExpandArrowsAlt,
  FaTools,
  FaLaptopCode,
  FaChartLine
} from 'react-icons/fa'

const ServicesSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const services = [
    {
      icon: FaUserTie,
      title: 'Talent Acquisition & Workforce Deployment',
      description: 'Because the right people don\'t just fill roles - they change outcomes. We find, vet, and deploy professionals who fit your culture as perfectly as your business goals. Whether you need a single expert or a full-scale team, we make hiring feel effortless.',
      features: [
        { icon: FaSearch, title: 'Executive Search', desc: 'Specialized recruitment for senior-level positions across industries' },
        { icon: FaCode, title: 'Technical Recruitment', desc: 'Expert placement of IT professionals, engineers, and technical specialists' },
        { icon: FaFileContract, title: 'Contract Staffing', desc: 'Flexible staffing solutions for project-based and temporary requirements' },
        { icon: FaUserGraduate, title: 'Training & Development', desc: 'Comprehensive training programs to enhance employee skills and capabilities' }
      ]
    },
    {
      icon: FaUserGraduate,
      title: 'Corporate Training & Skill Development',
      description: 'Because great teams aren\'t hired - they\'re built. We design learning experiences that make employees want to grow - not because they have to, but because they can see their future in it. From leadership training to technical upskilling, we build programs that spark curiosity, confidence, and competence.',
      features: [
        { icon: FaBuilding, title: 'Leadership Development', desc: 'Transform good employees into great leaders' },
        { icon: FaLandmark, title: 'Technical Upskilling', desc: 'Keep your team ahead of industry trends' },
        { icon: FaTruck, title: 'Soft Skills Training', desc: 'Communication, teamwork, and collaboration' },
        { icon: FaNetworkWired, title: 'Custom Programs', desc: 'Tailored learning experiences for your culture' }
      ]
    },
    {
      icon: FaCogs,
      title: 'HR Consulting & Compliance Management',
      description: 'Because HR shouldn\'t feel like paperwork - it should feel like progress. We take care of the complex stuff - policies, payroll, benefits, appraisals, and compliance - so you can focus on what you do best: growing your business.',
      features: [
        { icon: FaComments, title: 'HR Consulting', desc: 'Expert advice on policies and best practices' },
        { icon: FaGift, title: 'Benefits Management', desc: 'Comprehensive employee benefits design' },
        { icon: FaChartBar, title: 'Performance Appraisals', desc: 'Objective evaluation systems that motivate' },
        { icon: FaBalanceScale, title: 'Compliance Support', desc: 'Navigate complex legal requirements effortlessly' }
      ]
    },
    {
      icon: FaHandshake,
      title: 'Strategic Partnerships & Contracts',
      description: 'Because growth is better when shared. We collaborate with startups, enterprises, and government bodies to craft partnerships that drive mutual success. Every contract, every agreement - designed not just for transactions, but for transformation.',
      features: [
        { icon: FaExpandArrowsAlt, title: 'B2B Partnerships', desc: 'Strategic alliances that multiply success' },
        { icon: FaTools, title: 'Government Contracts', desc: 'Navigate public sector opportunities' },
        { icon: FaLaptopCode, title: 'Vendor Management', desc: 'Optimize your supply chain relationships' },
        { icon: FaChartLine, title: 'Growth Alliances', desc: 'Partnerships that scale with your ambitions' }
      ]
    }
  ]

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
          <h2 className="section-title">Our Core Services</h2>
          <p className="section-subtitle">
            Four pillars of excellence that define our comprehensive approach
          </p>
        </motion.div>

        <div className="space-y-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-gray-50 rounded-2xl p-8 lg:p-12 relative overflow-hidden"
            >
              {/* Top border gradient */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-secondary-500" />
              
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
                {/* Service Icon */}
                <div className="flex justify-center lg:justify-start">
                  <div className="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center shadow-lg">
                    <service.icon className="text-4xl text-white" />
                  </div>
                </div>

                {/* Service Content */}
                <div className="lg:col-span-3">
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {service.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: (index * 0.2) + (featureIndex * 0.1) }}
                        className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                      >
                        <feature.icon className="text-2xl text-primary-500 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-gray-800 mb-2">{feature.title}</h4>
                          <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
