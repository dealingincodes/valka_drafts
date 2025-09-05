'use client'

import { motion } from 'framer-motion'

const Format = () => {
  const formatDetails = [
    {
      phase: 'Registration Phase',
      duration: 'August 1 - September 1, 2025',
      description: 'Team registration and verification',
      details: [
        'Online registration through official website',
        'Team verification and document submission',
        'Payment of registration fees (if applicable)',
        'Discord server invitation and setup'
      ]
    },
    {
      phase: 'Qualification Round',
      duration: 'September 12, 2025',
      description: 'Day 1: Opening Ceremony & Qualifiers',
      details: [
        'Opening ceremony at 9:00 AM IST',
        '6 matches across different maps',
        'Top 16 teams advance to Semi-Finals',
        'Live streaming on YouTube'
      ]
    },
    {
      phase: 'Semi-Finals',
      duration: 'September 13, 2025',
      description: 'Day 2: Semi-Finals & Finals',
      details: [
        '16 teams compete in 6 matches',
        'Top 8 teams advance to Grand Finals',
        'Intense competition with live commentary',
        'Prize distribution for eliminated teams'
      ]
    },
    {
      phase: 'Grand Finals',
      duration: 'September 14, 2025',
      description: 'Day 3: Grand Finale & Awards',
      details: [
        '8 final teams compete for championship',
        '6 matches to determine final rankings',
        'Awards ceremony and trophy presentation',
        'MVP and special awards announcement'
      ]
    }
  ]

  const scoringSystem = [
    { placement: '1st Place', points: 15, color: 'text-yellow-400' },
    { placement: '2nd Place', points: 12, color: 'text-gray-300' },
    { placement: '3rd Place', points: 10, color: 'text-orange-400' },
    { placement: '4th-5th Place', points: 8, color: 'text-blue-400' },
    { placement: '6th-10th Place', points: 6, color: 'text-green-400' },
    { placement: '11th-15th Place', points: 4, color: 'text-purple-400' },
    { placement: '16th-20th Place', points: 2, color: 'text-pink-400' },
    { placement: '21st+ Place', points: 0, color: 'text-red-400' }
  ]

  return (
    <section id="format" className="py-20 px-4 sm:px-6 lg:px-8 section-gradient relative">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-premium-red/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-premium-gold/5 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-premium-red/3 rounded-full blur-3xl animate-breathe"></div>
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
            <span className="gradient-text">Tournament Format</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Complete tournament structure and scoring system
          </p>
        </motion.div>

        {/* Tournament Phases */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {formatDetails.map((phase, index) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card-gradient rounded-2xl p-8 shadow-xl"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-premium-gold to-premium-goldDark rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{phase.phase}</h3>
                  <p className="text-premium-gold text-sm">{phase.duration}</p>
                </div>
              </div>
              <p className="text-gray-300 mb-4">{phase.description}</p>
              <ul className="space-y-2">
                {phase.details.map((detail, detailIndex) => (
                  <li key={detailIndex} className="flex items-start text-gray-400 text-sm">
                    <span className="text-premium-gold mr-2 mt-1">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Scoring System */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="card-gradient rounded-2xl p-8 shadow-xl">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">
              <span className="gradient-text">Scoring System</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {scoringSystem.map((score, index) => (
                <div key={index} className="bg-black/20 rounded-lg p-4 text-center border border-gray-600">
                  <div className={`text-lg font-bold ${score.color} mb-1`}>
                    {score.points} Points
                  </div>
                  <div className="text-gray-300 text-sm">
                    {score.placement}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <p className="text-gray-400 text-sm">
                <span className="text-premium-gold font-semibold">Kill Points:</span> 1 point per elimination
              </p>
            </div>
          </div>
        </motion.div>

        {/* Tournament Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="card-gradient rounded-2xl p-8 shadow-xl">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">
              <span className="gradient-text">Tournament Timeline</span>
            </h3>
            <div className="space-y-6">
              {[
                { time: '9:00 AM', event: 'Opening Ceremony & Team Check-in' },
                { time: '10:00 AM', event: 'Match 1 - Erangel' },
                { time: '10:45 AM', event: 'Match 2 - Sanhok' },
                { time: '11:30 AM', event: 'Match 3 - Miramar' },
                { time: '12:15 PM', event: 'Lunch Break' },
                { time: '1:00 PM', event: 'Match 4 - Vikendi' },
                { time: '1:45 PM', event: 'Match 5 - Erangel' },
                { time: '2:30 PM', event: 'Match 6 - Sanhok' },
                { time: '3:15 PM', event: 'Results & Awards Ceremony' }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between bg-black/20 rounded-lg p-4 border border-gray-600">
                  <div className="text-premium-gold font-bold text-lg">{item.time}</div>
                  <div className="text-gray-300 text-right">{item.event}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Format
