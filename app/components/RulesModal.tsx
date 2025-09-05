'use client'

import { motion, AnimatePresence } from 'framer-motion'

interface RulesModalProps {
  isOpen: boolean
  onClose: () => void
}

const RulesModal = ({ isOpen, onClose }: RulesModalProps) => {
  const rules = [
    {
      category: 'General Rules',
      items: [
        'All participants must be 18+ years old or have parental consent',
        'Teams must consist of 4-5 players',
        'Each player can only be part of one team',
        'All players must have valid government-issued ID',
        'Registration deadline: September 1, 2025',
        'Late registrations will not be accepted'
      ]
    },
    {
      category: 'Game Rules',
      items: [
        'Game: Battlegrounds Mobile India (BGMI)',
        'Tournament format: Battle Royale',
        'Map: Erangel, Sanhok, Miramar, Vikendi (random selection)',
        'Match duration: 30 minutes per match',
        'Number of matches: 6 matches per day',
        'Points system: Kill points + Placement points',
        'Kill points: 1 point per kill',
        'Placement points: 1st (15), 2nd (12), 3rd (10), 4th-5th (8), 6th-10th (6), 11th-15th (4), 16th-20th (2)'
      ]
    },
    {
      category: 'Technical Rules',
      items: [
        'Players must use their own devices and accounts',
        'No emulators or third-party software allowed',
        'Stable internet connection required (minimum 10 Mbps)',
        'Screen recording must be enabled during matches',
        'No cheating, hacking, or exploiting game mechanics',
        'Players must join Discord server for communication',
        'Microphone and headset required for team communication'
      ]
    },
    {
      category: 'Conduct Rules',
      items: [
        'Respectful behavior towards all participants and organizers',
        'No toxic behavior, harassment, or discrimination',
        'No use of inappropriate language or content',
        'Follow tournament officials\' instructions',
        'No sharing of match information with other teams',
        'Violation of conduct rules may result in disqualification'
      ]
    },
    {
      category: 'Prize Distribution',
      items: [
        '1st Place: Exclusive Trophy + Certificate + ₹50,000',
        '2nd Place: Certificate + ₹30,000',
        '3rd Place: Certificate + ₹20,000',
        '4th-8th Place: Participation Certificates',
        'MVP Award: Special recognition + ₹10,000',
        'All participants receive participation certificates'
      ]
    },
    {
      category: 'Disqualification',
      items: [
        'Cheating or using unauthorized software',
        'Account sharing or impersonation',
        'Violation of game terms of service',
        'Inappropriate behavior or harassment',
        'Failure to attend scheduled matches',
        'Technical issues not resolved within 5 minutes'
      ]
    }
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-gradient-to-br from-premium-redDark/90 via-black/70 to-premium-redLight/80 rounded-2xl p-8 max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-premium-gold/20 shadow-[0_0_60px_-10px_rgba(255,215,0,0.25)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold premium-gold-text mb-2">
                Tournament Rules
              </h2>
              <p className="text-gray-200 text-lg">
                Official rules and regulations for BMCS CHALLENGER SERIES 2025
              </p>
            </div>

            {/* Rules Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {rules.map((rule, index) => (
                <motion.div
                  key={rule.category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-black/20 rounded-xl p-6 border border-premium-gold/30"
                >
                  <h3 className="text-xl font-bold premium-gold-text mb-4 flex items-center">
                    <span className="text-2xl mr-3">📋</span>
                    {rule.category}
                  </h3>
                  <ul className="space-y-3">
                    {rule.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start text-gray-300">
                        <span className="text-premium-gold mr-3 mt-1">•</span>
                        <span className="text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* Important Notice */}
            <div className="bg-black/20 rounded-xl p-6 border border-premium-gold/30">
              <div className="text-center">
                <div className="text-4xl mb-4">⚠️</div>
                <h3 className="text-xl font-bold text-white mb-4">Important Notice</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  All rules are subject to change at the discretion of tournament organizers. 
                  Participants will be notified of any changes at least 24 hours before the tournament begins. 
                  By participating, you agree to abide by all rules and regulations.
                </p>
              </div>
            </div>

            {/* Close Button */}
            <div className="flex justify-end mt-6">
              <button
                onClick={onClose}
                className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-all duration-200"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default RulesModal
