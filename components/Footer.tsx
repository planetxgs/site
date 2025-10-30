import Link from 'next/link'
import Image from 'next/image'
import { FaInstagram, FaLinkedin } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Quick Links',
      links: [
        { href: '/', label: 'Home' },
        { href: '/about', label: 'About' },
        { href: '/services', label: 'Services' },
        { href: '/contact', label: 'Contact' },
      ]
    },
    {
      title: 'Services',
      links: [
        { href: '/services#recruitment', label: 'Recruitment' },
        { href: '/services#training', label: 'Training' },
        { href: '/services#consulting', label: 'HR Consulting' },
        { href: '/services#partnerships', label: 'Partnerships' },
      ]
    },
    {
      title: 'Contact Info',
      content: (
        <div className="space-y-2">
          <p className="flex items-center space-x-2">
            <span className="text-primary-500">📞</span>
            <span>+91 8282841166</span>
          </p>
          <p className="flex items-center space-x-2">
            <span className="text-primary-500">✉️</span>
            <span>info@planetxgs.com</span>
          </p>
          <p className="flex items-center space-x-2">
            <span className="text-primary-500">📍</span>
            <span>Hyderabad, India</span>
          </p>
        </div>
      )
    }
  ]

  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <Image
                src="/planetxgslogo.jpeg"
                alt="Planet X Global Solutions"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <span className="text-lg font-bold">Planet X Global Solutions Pvt Ltd</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Empowering businesses through comprehensive HR solutions and strategic partnerships.
            </p>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold mb-4 text-primary-400">
                {section.title}
              </h3>
              {section.links ? (
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        href={link.href}
                        className="text-gray-300 hover:text-primary-400 transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                section.content
              )}
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear}{' '}
              <a
                href="https://vertechie.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-400 transition-colors duration-200"
              >
                https://vertechie.com/
              </a>
              . All rights reserved.
            </p>
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
              {/* Social Media Links */}
              <div className="flex space-x-4">
                <a
                  href="https://www.instagram.com/planetxgs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-pink-500 transition-colors duration-200"
                  aria-label="Follow us on Instagram"
                >
                  <FaInstagram className="text-2xl" />
                </a>
                <a
                  href="https://www.linkedin.com/company/planetxgs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
                  aria-label="Connect with us on LinkedIn"
                >
                  <FaLinkedin className="text-2xl" />
                </a>
              </div>
              
              {/* Legal Links */}
              <div className="flex space-x-6">
                <Link href="/privacy" className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
