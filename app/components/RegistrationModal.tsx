'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface TeamMember {
  name: string
  idNumber: string
  idName: string
  rollNumber: string
  batchYear: string
}

interface RegistrationForm {
  teamName: string
  teamLeaderName: string
  teamLeaderRollNumber: string
  teamLeaderWhatsApp: string
  teamLeaderUPI: string
  batch: string
  member1: TeamMember
  member2: TeamMember
  member3: TeamMember
  member4: TeamMember
  member5: TeamMember
  paymentScreenshot?: string // base64 encoded image
  paymentScreenshotName?: string // original filename
}

interface RegistrationModalProps {
  isOpen: boolean
  onClose: () => void
}

const RegistrationModal = ({ isOpen, onClose }: RegistrationModalProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [selectedImage, setSelectedImage] = useState<File | null>(null)

  // Form state
  const [formData, setFormData] = useState<RegistrationForm>({
    teamName: '',
    teamLeaderName: '',
    teamLeaderRollNumber: '',
    teamLeaderWhatsApp: '',
    teamLeaderUPI: '',
    batch: '',
    member1: { name: '', idNumber: '', idName: '', rollNumber: '', batchYear: '' },
    member2: { name: '', idNumber: '', idName: '', rollNumber: '', batchYear: '' },
    member3: { name: '', idNumber: '', idName: '', rollNumber: '', batchYear: '' },
    member4: { name: '', idNumber: '', idName: '', rollNumber: '', batchYear: '' },
    member5: { name: '', idNumber: '', idName: '', rollNumber: '', batchYear: '' },
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleMemberChange = (memberKey: keyof RegistrationForm, field: keyof TeamMember, value: string) => {
    setFormData(prev => ({
      ...prev,
      [memberKey]: {
        ...(prev[memberKey] as TeamMember),
        [field]: value
      }
    }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setErrorMessage('Please select a valid image file.')
        setSubmitStatus('error')
        return
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrorMessage('Image size should be less than 5MB.')
        setSubmitStatus('error')
        return
      }
      
      setSelectedImage(file)
      setSubmitStatus('idle')
      setErrorMessage('')
    }
  }

  const convertImageToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
          const base64 = reader.result.split(',')[1]
          resolve(base64)
        } else {
          reject(new Error('Failed to convert image to base64'))
        }
      }
      reader.onerror = () => reject(new Error('Failed to read image file'))
      reader.readAsDataURL(file)
    })
  }

  const validateForm = (): boolean => {
    // Check required team information
    if (!formData.teamName || !formData.teamLeaderName || !formData.teamLeaderRollNumber || 
        !formData.teamLeaderWhatsApp || !formData.teamLeaderUPI || !formData.batch) {
      setErrorMessage('Please fill in all team information fields.')
      return false
    }

    // Check required members 1-4
    const requiredMembers = [formData.member1, formData.member2, formData.member3, formData.member4]
    for (let i = 0; i < requiredMembers.length; i++) {
      const member = requiredMembers[i]
      if (!member.name || !member.idNumber || !member.idName || !member.rollNumber || !member.batchYear) {
        setErrorMessage(`Please fill in all fields for Member ${i + 1}.`)
        return false
      }
    }

    // Check if payment screenshot is uploaded
    if (!selectedImage) {
      setErrorMessage('Please upload a payment screenshot.')
      return false
    }

    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      setSubmitStatus('error')
      return
    }

    setIsSubmitting(true)
    setErrorMessage('')
    setSubmitStatus('idle')

    try {
      console.log('Converting image to base64...')
      
      // Convert image to base64
      const base64Image = await convertImageToBase64(selectedImage!)
      
      // Prepare form data with image
      const submissionData = {
        ...formData,
        paymentScreenshot: base64Image,
        paymentScreenshotName: selectedImage!.name,
        timestamp: new Date().toISOString()
      }

      console.log('Submitting form data with image:', {
        ...submissionData,
        paymentScreenshot: `[Base64 Image - ${selectedImage!.name}]` // Don't log the actual base64 string
      })
      
      const response = await fetch('https://script.google.com/macros/s/AKfycbyfZpIi0f2oOyEZVOSDSPB91WeF1pAI-sa6mgwT-7EGG5Bb5EylKoAepLtxp6qqFuWFog/exec' + Date.now(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
        mode: 'no-cors' // Required for Google Apps Script to avoid CORS issues
      })

      console.log('Response received (no-cors mode):', response)
      
      // With no-cors mode, we can't read the response status or body
      // If no error is thrown, assume success
      setSubmitStatus('success')
      alert('Form submitted successfully! Your registration has been received.')
      
      // Reset form
      setFormData({
        teamName: '',
        teamLeaderName: '',
        teamLeaderRollNumber: '',
        teamLeaderWhatsApp: '',
        teamLeaderUPI: '',
        batch: '',
        member1: { name: '', idNumber: '', idName: '', rollNumber: '', batchYear: '' },
        member2: { name: '', idNumber: '', idName: '', rollNumber: '', batchYear: '' },
        member3: { name: '', idNumber: '', idName: '', rollNumber: '', batchYear: '' },
        member4: { name: '', idNumber: '', idName: '', rollNumber: '', batchYear: '' },
        member5: { name: '', idNumber: '', idName: '', rollNumber: '', batchYear: '' },
      })
      
      setSelectedImage(null)
      
      // Reset file input
      const fileInput = document.getElementById('paymentScreenshot') as HTMLInputElement
      if (fileInput) fileInput.value = ''

      // Close modal after 2 seconds
      setTimeout(() => {
        onClose()
        setSubmitStatus('idle')
      }, 2000)

    } catch (error) {
      console.error('Form submission error:', error)
      setErrorMessage(`Failed to submit form: ${error instanceof Error ? error.message : 'Unknown error'}. Please try again.`)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    if (!isSubmitting) {
      setSubmitStatus('idle')
      setErrorMessage('')
      onClose()
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-gradient-to-br from-premium-redDark/90 via-black/70 to-premium-redLight/80 rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-premium-gold/20 shadow-[0_0_60px_-10px_rgba(255,215,0,0.25)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold premium-gold-text mb-2">
                Team Registration
              </h2>
              <p className="text-gray-200 text-lg">
                Join the BMCS CHALLENGER SERIES 2025
              </p>
              <div className="mt-4 bg-premium-gold/10 border border-premium-gold/30 rounded-lg p-3">
                <p className="text-premium-gold font-semibold">
                  Registration Fee: ₹500 per team
                </p>
                <p className="text-gray-300 text-sm">
                  Complete the form and upload payment screenshot
                </p>
              </div>
            </div>

            {/* Success Message */}
            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-600/20 border border-green-500/50 rounded-xl p-6 text-center mb-6"
              >
                <div className="text-4xl mb-2">🎉</div>
                <h3 className="text-xl font-bold text-green-400 mb-2">
                  Registration Successful!
                </h3>
                <p className="text-green-300">
                  We'll contact you soon with further details.
                </p>
              </motion.div>
            )}

            {/* Error Message */}
            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-600/20 border border-red-500/50 rounded-xl p-6 text-center mb-6"
              >
                <div className="text-4xl mb-2">❌</div>
                <h3 className="text-xl font-bold text-red-400 mb-2">
                  Registration Failed
                </h3>
                <p className="text-red-300">{errorMessage}</p>
                <p className="text-red-300 text-sm mt-2">
                  Check the browser console for more details.
                </p>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Team Information */}
              <div className="bg-black/20 rounded-xl p-6 border border-premium-gold/30">
                <h3 className="text-xl font-bold premium-gold-text mb-4">
                  Team Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      Team Name *
                    </label>
                    <input
                      id="teamName"
                      type="text"
                      value={formData.teamName}
                      onChange={(e) => handleInputChange('teamName', e.target.value)}
                      className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                      placeholder="Enter team name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      Team Leader Name *
                    </label>
                    <input
                      id="teamLeaderName"
                      type="text"
                      value={formData.teamLeaderName}
                      onChange={(e) => handleInputChange('teamLeaderName', e.target.value)}
                      className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                      placeholder="Enter leader name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      Team Leader Roll Number *
                    </label>
                    <input
                      id="teamLeaderRollNumber"
                      type="text"
                      value={formData.teamLeaderRollNumber}
                      onChange={(e) => handleInputChange('teamLeaderRollNumber', e.target.value)}
                      className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                      placeholder="Enter roll number"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      Team Leader WhatsApp Number *
                    </label>
                    <input
                      id="teamLeaderWhatsApp"
                      type="tel"
                      value={formData.teamLeaderWhatsApp}
                      onChange={(e) => handleInputChange('teamLeaderWhatsApp', e.target.value)}
                      className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                      placeholder="Enter WhatsApp number"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      Team Leader UPI ID *
                    </label>
                    <input
                      id="teamLeaderUPI"
                      type="text"
                      value={formData.teamLeaderUPI}
                      onChange={(e) => handleInputChange('teamLeaderUPI', e.target.value)}
                      className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                      placeholder="Enter UPI ID (e.g., 1234567890@paytm)"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      Batch *
                    </label>
                    <select
                      id="batch"
                      value={formData.batch}
                      onChange={(e) => handleInputChange('batch', e.target.value)}
                      className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg text-white focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                      required
                    >
                      <option value="">Select batch</option>
                      <option value="2022">2022</option>
                      <option value="2023">2023</option>
                      <option value="2024">2024</option>
                      <option value="2025">2025</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Team Members */}
              <div className="bg-black/20 rounded-xl p-6 border border-premium-gold/30">
                <h3 className="text-xl font-bold premium-gold-text mb-4">
                  Team Members
                </h3>
                <p className="text-gray-300 text-sm mb-6">
                  * Required for members 1-4. Member 5 is optional.
                </p>

                <div className="space-y-6">
                  {(['member1', 'member2', 'member3', 'member4', 'member5'] as const).map((memberKey, index) => (
                    <div key={memberKey} className="bg-black/20 rounded-lg p-4 border border-gray-600">
                      <h4 className="text-lg font-semibold text-white mb-4">
                        Member {index + 1} {index < 4 ? '*' : '(Optional)'}
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-200 mb-2">
                            Name {index < 4 ? '*' : ''}
                          </label>
                          <input
                            id={`${memberKey}Name`}
                            type="text"
                            value={formData[memberKey].name}
                            onChange={(e) => handleMemberChange(memberKey, 'name', e.target.value)}
                            className="w-full px-3 py-2 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                            placeholder="Enter Name"
                            required={index < 4}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-200 mb-2">
                            ID Number {index < 4 ? '*' : ''}
                          </label>
                          <input
                            id={`${memberKey}IdNumber`}
                            type="text"
                            value={formData[memberKey].idNumber}
                            onChange={(e) => handleMemberChange(memberKey, 'idNumber', e.target.value)}
                            className="w-full px-3 py-2 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                            placeholder="Enter ID number"
                            required={index < 4}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-200 mb-2">
                            ID Name {index < 4 ? '*' : ''}
                          </label>
                          <input
                            id={`${memberKey}IdName`}
                            type="text"
                            value={formData[memberKey].idName}
                            onChange={(e) => handleMemberChange(memberKey, 'idName', e.target.value)}
                            className="w-full px-3 py-2 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                            placeholder="Enter ID name"
                            required={index < 4}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-200 mb-2">
                            Roll Number {index < 4 ? '*' : ''}
                          </label>
                          <input
                            id={`${memberKey}RollNumber`}
                            type="text"
                            value={formData[memberKey].rollNumber}
                            onChange={(e) => handleMemberChange(memberKey, 'rollNumber', e.target.value)}
                            className="w-full px-3 py-2 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                            placeholder="Enter roll number"
                            required={index < 4}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-200 mb-2">
                            Batch Year {index < 4 ? '*' : ''}
                          </label>
                          <select
                            id={`${memberKey}BatchYear`}
                            value={formData[memberKey].batchYear}
                            onChange={(e) => handleMemberChange(memberKey, 'batchYear', e.target.value)}
                            className="w-full px-3 py-2 bg-black/40 border border-gray-600 rounded-lg text-white focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                            required={index < 4}
                          >
                            <option value="">Select batch year</option>
                            <option value="2022">2022</option>
                            <option value="2023">2023</option>
                            <option value="2024">2024</option>
                            <option value="2025">2025</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Screenshot Upload */}
              <div className="bg-black/20 rounded-xl p-6 border border-premium-gold/30">
                <h3 className="text-xl font-bold premium-gold-text mb-4">
                  Payment Screenshot
                </h3>
                <p className="text-gray-300 text-sm mb-4">
                  Upload a screenshot of your payment confirmation (₹500 registration fee)
                </p>
                
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Payment Screenshot *
                  </label>
                  <input
                    id="paymentScreenshot"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-premium-gold file:text-black hover:file:bg-premium-goldDark transition-all duration-200"
                    required
                  />
                  {selectedImage && (
                    <div className="mt-3 p-3 bg-green-600/20 border border-green-500/50 rounded-lg">
                      <p className="text-green-400 text-sm">
                        ✓ File selected: {selectedImage.name} ({(selectedImage.size / 1024 / 1024).toFixed(2)} MB)
                      </p>
                    </div>
                  )}
                  <p className="text-gray-400 text-xs mt-2">
                    Supported formats: JPG, PNG, GIF, WebP. Max size: 5MB
                  </p>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-end">
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-gray-600 hover:bg-gray-700 disabled:opacity-50 text-white rounded-lg font-medium transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="premium-button group disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Registration'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default RegistrationModal
