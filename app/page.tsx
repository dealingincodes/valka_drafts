'use client'

import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Highlights from './components/Highlights'
import Teams from './components/Teams'
import RulesModal from './components/RulesModal'
import FormatModal from './components/FormatModal'
import Footer from './components/Footer'

export default function Home() {
  const [isRulesModalOpen, setIsRulesModalOpen] = useState(false)
  const [isFormatModalOpen, setIsFormatModalOpen] = useState(false)

  return (
    <main className="min-h-screen section-gradient">
      <Navbar 
        onRulesClick={() => setIsRulesModalOpen(true)}
        onFormatClick={() => setIsFormatModalOpen(true)}
      />
      <Hero />
      <Highlights />
      <Teams />
      <Footer />
      
      {/* Modals */}
      <RulesModal 
        isOpen={isRulesModalOpen} 
        onClose={() => setIsRulesModalOpen(false)} 
      />
      <FormatModal 
        isOpen={isFormatModalOpen} 
        onClose={() => setIsFormatModalOpen(false)} 
      />
    </main>
  )
}
