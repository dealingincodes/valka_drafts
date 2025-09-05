'use client'

import { motion } from 'framer-motion'

const Rules = () => {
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
    <section id="rules" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-dark-800 via-burgundy-800 to-dark-800 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Tournament Rules</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Official rules and regulations for BMCS CHALLENGER SERIES 2025
          </p>
        </motion.div>

        {/* Rules Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {rules.map((rule, index) => (
            <motion.div
              key={rule.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card-gradient rounded-2xl p-8 shadow-xl"
            >
              <h3 className="text-2xl font-bold premium-gold-text mb-6 flex items-center">
                <span className="text-3xl mr-3">📋</span>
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
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="card-gradient rounded-2xl p-8 border border-premium-gold/30">
            <div className="text-center">
              <div className="text-4xl mb-4">⚠️</div>
              <h3 className="text-2xl font-bold text-white mb-4">Important Notice</h3>
              <p className="text-gray-300 text-lg leading-relaxed max-w-4xl mx-auto">
                All rules are subject to change at the discretion of tournament organizers. 
                Participants will be notified of any changes at least 24 hours before the tournament begins. 
                By participating, you agree to abide by all rules and regulations.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Rules
