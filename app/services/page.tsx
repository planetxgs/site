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
  FaChartLine,
  FaLaptopCode as FaIT,
  FaIndustry,
  FaUniversity,
  FaHeartbeat,
  FaGraduationCap,
  FaShoppingCart
} from 'react-icons/fa'
import PageHero from '@/components/PageHero'

const ServicesPage = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const coreServices = [
    {
      icon: FaUserTie,
      title: 'Recruitment & Talent Development',
      description: 'We recruit, train, develop, and deploy employees or consultants for providing specialized services across various industries. Our comprehensive approach ensures that your organization gets the right talent at the right time.',
      features: [
        { icon: FaSearch, title: 'Executive Search', desc: 'Specialized recruitment for senior-level positions across industries' },
        { icon: FaCode, title: 'Technical Recruitment', desc: 'Expert placement of IT professionals, engineers, and technical specialists' },
        { icon: FaFileContract, title: 'Contract Staffing', desc: 'Flexible staffing solutions for project-based and temporary requirements' },
        { icon: FaUserGraduate, title: 'Training & Development', desc: 'Comprehensive training programs to enhance employee skills and capabilities' }
      ]
    },
    {
      icon: FaHandshake,
      title: 'Strategic Partnerships & Agreements',
      description: 'We enter into contracts and agreements with individuals, companies, firms, government bodies, and organizations for business purposes. Our partnership approach creates mutually beneficial relationships.',
      features: [
        { icon: FaBuilding, title: 'B2B Partnerships', desc: 'Strategic alliances with businesses for mutual growth and expansion' },
        { icon: FaLandmark, title: 'Government Contracts', desc: 'Specialized services for government agencies and public sector organizations' },
        { icon: FaTruck, title: 'Vendor Management', desc: 'Comprehensive vendor relationship management and optimization' },
        { icon: FaNetworkWired, title: 'Strategic Alliances', desc: 'Long-term partnerships for market expansion and service delivery' }
      ]
    },
    {
      icon: FaCogs,
      title: 'Allied HR Services',
      description: 'We provide comprehensive HR consulting, employee benefits management, performance appraisal support, and statutory compliance assistance in connection with our main business activities.',
      features: [
        { icon: FaComments, title: 'HR Consulting', desc: 'Expert advice on HR policies, procedures, and best practices' },
        { icon: FaGift, title: 'Benefits Management', desc: 'Comprehensive employee benefits design and administration' },
        { icon: FaChartBar, title: 'Performance Appraisals', desc: 'Objective performance evaluation systems and feedback mechanisms' },
        { icon: FaBalanceScale, title: 'Compliance Support', desc: 'Ensuring adherence to labor laws and statutory requirements' }
      ]
    },
    {
      icon: FaRocket,
      title: 'Business Development & Growth',
      description: 'We engage in all activities incidental or conducive to the attainment of our core business objectives and client success. Our comprehensive approach ensures sustainable growth.',
      features: [
        { icon: FaExpandArrowsAlt, title: 'Market Expansion', desc: 'Strategic planning and execution for entering new markets and segments' },
        { icon: FaTools, title: 'Process Optimization', desc: 'Streamlining operations and improving efficiency across all business functions' },
        { icon: FaLaptopCode, title: 'Technology Integration', desc: 'Modern technology solutions to enhance productivity and competitiveness' },
        { icon: FaChartLine, title: 'Growth Strategies', desc: 'Data-driven strategies for sustainable business growth and expansion' }
      ]
    }
  ]

  const industries = [
    { icon: FaIT, title: 'Information Technology', desc: 'Software development, cybersecurity, data analytics, and digital transformation' },
    { icon: FaIndustry, title: 'Manufacturing', desc: 'Production management, quality control, supply chain, and operations' },
    { icon: FaUniversity, title: 'Banking & Finance', desc: 'Risk management, compliance, investment banking, and financial services' },
    { icon: FaHeartbeat, title: 'Healthcare', desc: 'Medical professionals, healthcare administration, and pharmaceutical' },
    { icon: FaGraduationCap, title: 'Education', desc: 'Academic professionals, training specialists, and educational technology' },
    { icon: FaShoppingCart, title: 'Retail & E-commerce', desc: 'Supply chain management, digital marketing, and customer experience' }
  ]

  const processSteps = [
    { number: 1, title: 'Discovery & Analysis', desc: 'We begin by understanding your specific requirements, organizational culture, and business objectives.' },
    { number: 2, title: 'Strategy Development', desc: 'Based on our analysis, we develop a customized strategy tailored to your unique needs and goals.' },
    { number: 3, title: 'Implementation', desc: 'We execute the strategy with precision, ensuring quality delivery and adherence to timelines.' },
    { number: 4, title: 'Monitoring & Support', desc: 'Continuous monitoring and support ensure optimal results and long-term success.' }
  ]

  return (
    <div>
      <PageHero 
        title="Our Comprehensive Services"
        subtitle="Tailored HR solutions designed to drive your business success"
      />

      {/* Core Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Core Business Services</h2>
            <p className="section-subtitle">Four pillars of excellence that define our comprehensive approach</p>
          </motion.div>

          <div className="space-y-16">
            {coreServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-gray-50 rounded-2xl p-8 lg:p-12 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-secondary-500" />
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
                  <div className="flex justify-center lg:justify-start">
                    <div className="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center shadow-lg">
                      <service.icon className="text-4xl text-white" />
                    </div>
                  </div>

                  <div className="lg:col-span-3">
                    <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-4">
                      {service.title}
                    </h3>
                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                      {service.description}
                    </p>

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

      {/* Industry Expertise */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Industry Expertise</h2>
            <p className="section-subtitle">Serving diverse sectors with specialized knowledge and experience</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <industry.icon className="text-5xl text-primary-500 mx-auto mb-6" />
                <h3 className="text-xl font-bold text-gray-800 mb-4">{industry.title}</h3>
                <p className="text-gray-600 leading-relaxed">{industry.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Our Process</h2>
            <p className="section-subtitle">A systematic approach to delivering exceptional results</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-white">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage
