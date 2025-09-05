'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

interface NavbarProps {
  onRulesClick: () => void
  onFormatClick: () => void
}

const Navbar = ({ onRulesClick, onFormatClick }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  const navItems = [
    { 
      name: 'Home', 
      href: '#home',
      preview: {
        title: 'Welcome to BMCS 2025',
        description: 'Join the ultimate Battlegrounds Mobile India tournament',
        icon: '🏠'
      }
    },
    { 
      name: 'Teams', 
      href: '#teams',
      preview: {
        title: 'Tournament Teams',
        description: 'View registered teams and their statistics',
        icon: '👥',
        details: ['Dynamic team listings', 'Real-time registration updates', 'Team statistics and rankings']
      }
    },
    { 
      name: 'Rules', 
      href: '#rules',
      onClick: onRulesClick,
      preview: {
        title: 'Tournament Rules',
        description: 'Official rules and regulations for BMCS 2025',
        icon: '📋',
        details: ['General rules and eligibility', 'Game-specific regulations', 'Technical requirements', 'Conduct guidelines']
      }
    },
    { 
      name: 'Format', 
      href: '#format',
      onClick: onFormatClick,
      preview: {
        title: 'Tournament Format',
        description: 'Complete tournament structure and scoring system',
        icon: '🏆',
        details: ['Tournament phases', 'Scoring system', 'Match timeline', 'Prize distribution']
      }
    },
    { 
      name: 'Contact', 
      href: '#contact',
      preview: {
        title: 'Contact Information',
        description: 'Get in touch with tournament organizers',
        icon: '📞',
        details: ['Email: info@valkaesports.com', 'Phone: +91 98765 43210', 'Location: NCE Chandi, India', 'Discord: Join our server']
      }
    },
  ]

  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-50 navbar-gradient border-b border-premium-gold/20"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-4"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Image
              src="/logo.png"
              alt="Valka Esports"
              width={48}
              height={48}
              className="w-12 h-12"
            />
            <div className="flex flex-col">
              <span className="text-2xl font-bold premium-gold-text">Valka Esports</span>
              <span className="text-sm text-gray-400">BMCS 2025</span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => setHoveredItem(item.name)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                {item.onClick ? (
                  <motion.button
                    onClick={item.onClick}
                    className="text-gray-300 hover:text-premium-gold transition-colors duration-200 font-medium relative group cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-premium-gold transition-all duration-300 group-hover:w-full"></span>
                  </motion.button>
                ) : (
                  <motion.a
                    href={item.href}
                    className="text-gray-300 hover:text-premium-gold transition-colors duration-200 font-medium relative group cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-premium-gold transition-all duration-300 group-hover:w-full"></span>
                  </motion.a>
                )}

                {/* Hover Dialog */}
                <AnimatePresence>
                  {hoveredItem === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className={`absolute top-full mt-2 w-72 sm:w-80 z-50 ${
                        item.name === 'Format' || item.name === 'Contact' 
                          ? 'right-0' 
                          : item.name === 'Home' || item.name === 'Teams'
                          ? 'left-0'
                          : 'left-1/2 transform -translate-x-1/2'
                      }`}
                    >
                      <div className="bg-gradient-to-br from-dark-800 via-burgundy-800 to-dark-800 rounded-xl p-6 shadow-2xl border border-premium-gold/30 backdrop-blur-sm">
                        <div className="flex items-center mb-3">
                          <span className="text-2xl mr-3">{item.preview.icon}</span>
                          <h3 className="text-lg font-bold text-white">{item.preview.title}</h3>
                        </div>
                        <p className="text-gray-300 text-sm mb-4">{item.preview.description}</p>
                        {item.preview.details && (
                          <ul className="space-y-1">
                            {item.preview.details.map((detail, index) => (
                              <li key={index} className="flex items-center text-gray-400 text-xs">
                                <span className="text-premium-gold mr-2">•</span>
                                {detail}
                              </li>
                            ))}
                          </ul>
                        )}
                        <div className="mt-4 pt-3 border-t border-gray-600">
                          <span className="text-premium-gold text-xs font-semibold">Click to view full section</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-premium-gold focus:outline-none focus:text-premium-gold p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div 
            className="md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-premium-gold/20">
              {navItems.map((item) => (
                item.onClick ? (
                  <button
                    key={item.name}
                    onClick={() => {
                      item.onClick?.()
                      setIsOpen(false)
                    }}
                    className="text-gray-300 hover:text-premium-gold block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 w-full text-left"
                  >
                    {item.name}
                  </button>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-gray-300 hover:text-premium-gold block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </a>
                )
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}

export default Navbar
