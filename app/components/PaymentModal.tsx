'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  onPaymentSuccess: () => void
  teamData: {
    teamName: string
    teamLeaderName: string
    registrationFee: number
  }
}

const PaymentModal = ({ isOpen, onClose, onPaymentSuccess, teamData }: PaymentModalProps) => {
  const [paymentStep, setPaymentStep] = useState<'details' | 'processing' | 'success' | 'failed'>('details')
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking'>('card')
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  })
  const [upiId, setUpiId] = useState('')
  const [selectedBank, setSelectedBank] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePayment = async () => {
    setIsProcessing(true)
    setPaymentStep('processing')

    // Simulate payment processing
    setTimeout(() => {
      // Simulate 90% success rate
      const isSuccess = Math.random() > 0.1
      setPaymentStep(isSuccess ? 'success' : 'failed')
      setIsProcessing(false)

      if (isSuccess) {
        setTimeout(() => {
          onPaymentSuccess()
          handleClose()
        }, 2000)
      }
    }, 3000)
  }

  const handleClose = () => {
    setPaymentStep('details')
    setIsProcessing(false)
    setCardDetails({ cardNumber: '', expiryDate: '', cvv: '', cardholderName: '' })
    setUpiId('')
    setSelectedBank('')
    onClose()
  }

  const formatCardNumber = (value: string) => {
    return value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim()
  }

  const formatExpiryDate = (value: string) => {
    return value.replace(/\D/g, '').replace(/(.{2})/, '$1/').slice(0, 5)
  }

  const isFormValid = () => {
    if (paymentMethod === 'card') {
      return cardDetails.cardNumber.replace(/\s/g, '').length === 16 &&
             cardDetails.expiryDate.length === 5 &&
             cardDetails.cvv.length === 3 &&
             cardDetails.cardholderName.length > 0
    } else if (paymentMethod === 'upi') {
      return upiId.includes('@') && upiId.length > 5
    } else if (paymentMethod === 'netbanking') {
      return selectedBank.length > 0
    }
    return false
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-gradient-to-br from-dark-800 via-burgundy-800 to-dark-800 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-premium-gold/20 shadow-[0_0_60px_-10px_rgba(255,215,0,0.25)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold premium-gold-text mb-2">
                Payment Gateway
              </h2>
              <p className="text-gray-200 text-lg">
                Complete your registration payment
              </p>
            </div>

            {/* Team Info */}
            <div className="bg-black/20 rounded-xl p-6 border border-premium-gold/30 mb-6">
              <h3 className="text-xl font-bold premium-gold-text mb-4">Registration Details</h3>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Team Name:</span>
                  <span className="text-white font-semibold">{teamData.teamName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Team Leader:</span>
                  <span className="text-white font-semibold">{teamData.teamLeaderName}</span>
                </div>
                <div className="flex justify-between border-t border-gray-600 pt-2">
                  <span className="text-lg font-bold">Registration Fee:</span>
                  <span className="text-premium-gold text-xl font-bold">₹{teamData.registrationFee}</span>
                </div>
              </div>
            </div>

            {/* Payment Processing */}
            {paymentStep === 'processing' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 border-4 border-premium-gold border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                <h3 className="text-2xl font-bold text-white mb-4">Processing Payment</h3>
                <p className="text-gray-400">Please wait while we process your payment...</p>
              </motion.div>
            )}

            {/* Payment Success */}
            {paymentStep === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <div className="text-6xl mb-6">✅</div>
                <h3 className="text-2xl font-bold text-green-400 mb-4">Payment Successful!</h3>
                <p className="text-gray-300 mb-6">Your team has been successfully registered for BMCS 2025</p>
                <div className="bg-green-600/20 border border-green-500/50 rounded-xl p-4">
                  <p className="text-green-300 text-sm">
                    You will receive a confirmation email shortly with further tournament details.
                  </p>
                </div>
              </motion.div>
            )}

            {/* Payment Failed */}
            {paymentStep === 'failed' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <div className="text-6xl mb-6">❌</div>
                <h3 className="text-2xl font-bold text-red-400 mb-4">Payment Failed</h3>
                <p className="text-gray-300 mb-6">Your payment could not be processed. Please try again.</p>
                <button
                  onClick={() => setPaymentStep('details')}
                  className="premium-button group"
                >
                  <span className="relative z-10">Try Again</span>
                  <div className="premium-button-hover"></div>
                </button>
              </motion.div>
            )}

            {/* Payment Form */}
            {paymentStep === 'details' && (
              <div className="space-y-6">
                {/* Payment Method Selection */}
                <div>
                  <h3 className="text-xl font-bold premium-gold-text mb-4">Select Payment Method</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
                      { id: 'upi', name: 'UPI Payment', icon: '📱' },
                      { id: 'netbanking', name: 'Net Banking', icon: '🏦' }
                    ].map((method) => (
                      <button
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id as any)}
                        className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                          paymentMethod === method.id
                            ? 'border-premium-gold bg-premium-gold/10'
                            : 'border-gray-600 hover:border-gray-500'
                        }`}
                      >
                        <div className="text-2xl mb-2">{method.icon}</div>
                        <div className="text-white font-medium">{method.name}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Card Payment Form */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-200 mb-2">
                        Card Number
                      </label>
                      <input
                        type="text"
                        value={cardDetails.cardNumber}
                        onChange={(e) => setCardDetails({...cardDetails, cardNumber: formatCardNumber(e.target.value)})}
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          value={cardDetails.expiryDate}
                          onChange={(e) => setCardDetails({...cardDetails, expiryDate: formatExpiryDate(e.target.value)})}
                          placeholder="MM/YY"
                          maxLength={5}
                          className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-200 mb-2">
                          CVV
                        </label>
                        <input
                          type="text"
                          value={cardDetails.cvv}
                          onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value.replace(/\D/g, '').slice(0, 3)})}
                          placeholder="123"
                          maxLength={3}
                          className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-200 mb-2">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        value={cardDetails.cardholderName}
                        onChange={(e) => setCardDetails({...cardDetails, cardholderName: e.target.value})}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                      />
                    </div>
                  </div>
                )}

                {/* UPI Payment Form */}
                {paymentMethod === 'upi' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      UPI ID
                    </label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@paytm"
                      className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                    />
                  </div>
                )}

                {/* Net Banking Form */}
                {paymentMethod === 'netbanking' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      Select Bank
                    </label>
                    <select
                      value={selectedBank}
                      onChange={(e) => setSelectedBank(e.target.value)}
                      className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg text-white focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/20 transition-all duration-200"
                    >
                      <option value="">Select your bank</option>
                      <option value="sbi">State Bank of India</option>
                      <option value="hdfc">HDFC Bank</option>
                      <option value="icici">ICICI Bank</option>
                      <option value="axis">Axis Bank</option>
                      <option value="kotak">Kotak Mahindra Bank</option>
                      <option value="pnb">Punjab National Bank</option>
                    </select>
                  </div>
                )}

                {/* Payment Button */}
                <div className="flex flex-col sm:flex-row gap-4 justify-end">
                  <button
                    type="button"
                    onClick={handleClose}
                    disabled={isProcessing}
                    className="px-6 py-3 bg-gray-600 hover:bg-gray-700 disabled:opacity-50 text-white rounded-lg font-medium transition-all duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handlePayment}
                    disabled={!isFormValid() || isProcessing}
                    className="premium-button group disabled:opacity-50"
                  >
                    <span className="relative z-10">
                      Pay ₹{teamData.registrationFee}
                    </span>
                    <div className="premium-button-hover"></div>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default PaymentModal
