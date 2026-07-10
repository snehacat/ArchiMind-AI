import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import BlueprintDisplay from '../components/BlueprintDisplay'
import EnhancementModal from '../components/EnhancementModal'
import { FaArrowLeft, FaRedo, FaStar } from 'react-icons/fa'
import { generateBlueprint, submitFeedback } from '../services/api'

const Results = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [blueprint, setBlueprint] = useState(location.state?.blueprint)
  const [originalIdea, setOriginalIdea] = useState(location.state?.originalIdea || '')
  const [showEnhanceModal, setShowEnhanceModal] = useState(false)
  const [isEnhancing, setIsEnhancing] = useState(false)

  useEffect(() => {
    // Redirect to generate page if no blueprint data
    if (!blueprint) {
      navigate('/generate')
    }
  }, [blueprint, navigate])

  const handleEnhance = async (feedback, enhancementType) => {
    setShowEnhanceModal(false)
    setIsEnhancing(true)

    try {
      // Submit feedback to backend for analytics
      await submitFeedback(originalIdea, feedback, enhancementType)
      
      // Combine original idea with enhancement feedback
      const enhancedIdea = `${originalIdea}\n\nEnhancement Request (${enhancementType}):\n${feedback}`
      
      const response = await generateBlueprint(enhancedIdea)
      
      if (response.success && response.blueprint) {
        setBlueprint(response.blueprint)
        setOriginalIdea(enhancedIdea) // Update for future enhancements
        
        // Scroll to top to see new blueprint
        window.scrollTo({ top: 0, behavior: 'smooth' })
        
        // Show success message
        const successMsg = document.createElement('div')
        successMsg.className = 'fixed top-20 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-xl z-50 animate-fade-in'
        successMsg.innerHTML = `
          <div class="flex items-center space-x-2">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            <span class="font-bold">Blueprint enhanced successfully!</span>
          </div>
        `
        document.body.appendChild(successMsg)
        setTimeout(() => successMsg.remove(), 3000)
      } else {
        throw new Error(response.error || 'Enhancement failed')
      }
    } catch (error) {
      const errorMsg = document.createElement('div')
      errorMsg.className = 'fixed top-20 right-4 bg-red-500 text-white px-6 py-4 rounded-lg shadow-xl z-50'
      errorMsg.innerHTML = `
        <div class="flex items-center space-x-2">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
          </svg>
          <span class="font-bold">Enhancement failed: ${error.message}</span>
        </div>
      `
      document.body.appendChild(errorMsg)
      setTimeout(() => errorMsg.remove(), 5000)
    } finally {
      setIsEnhancing(false)
    }
  }

  if (!blueprint) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 text-ibm-blue hover:text-ibm-blue-dark font-semibold transition-colors"
          >
            <FaArrowLeft />
            <span>Back to Home</span>
          </button>
          
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowEnhanceModal(true)}
              disabled={isEnhancing}
              className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FaStar />
              <span>{isEnhancing ? 'Enhancing...' : 'Enhance Blueprint'}</span>
            </button>
            
            <button
              onClick={() => navigate('/generate')}
              className="flex items-center space-x-2 bg-gradient-to-r from-ibm-blue to-indigo-600 hover:from-ibm-blue-dark hover:to-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              <FaRedo />
              <span>New Blueprint</span>
            </button>
          </div>
        </div>

        {isEnhancing && (
          <div className="mb-8 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-600 rounded-lg p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-purple-600"></div>
              <div>
                <p className="font-bold text-gray-900">Enhancing your blueprint...</p>
                <p className="text-sm text-gray-600">AI is incorporating your feedback</p>
              </div>
            </div>
          </div>
        )}

        <BlueprintDisplay blueprint={blueprint} />
      </div>

      <EnhancementModal
        isOpen={showEnhanceModal}
        onClose={() => setShowEnhanceModal(false)}
        onEnhance={handleEnhance}
        currentIdea={originalIdea}
      />
    </div>
  )
}

export default Results
