import { useState } from 'react'
import { FaTimes, FaStar, FaLightbulb, FaCheckCircle } from 'react-icons/fa'

const EnhancementModal = ({ isOpen, onClose, onEnhance, currentIdea }) => {
  const [feedback, setFeedback] = useState('')
  const [selectedType, setSelectedType] = useState('refine')

  const enhancementTypes = [
    {
      id: 'refine',
      icon: FaStar,
      title: 'Refine Details',
      description: 'Add more specific requirements or features',
      placeholder: 'e.g., Add real-time notifications, Include mobile app support, Use microservices architecture...'
    },
    {
      id: 'change',
      icon: FaLightbulb,
      title: 'Change Direction',
      description: 'Modify technology stack or approach',
      placeholder: 'e.g., Use Python instead of Node.js, Switch to NoSQL database, Add AI/ML capabilities...'
    },
    {
      id: 'expand',
      icon: FaCheckCircle,
      title: 'Expand Features',
      description: 'Add new functionality or modules',
      placeholder: 'e.g., Add payment integration, Include analytics dashboard, Add user authentication...'
    }
  ]

  const quickSuggestions = [
    'Add real-time notifications',
    'Include mobile app support',
    'Use microservices architecture',
    'Add AI/ML capabilities',
    'Include analytics dashboard',
    'Add multi-language support',
    'Implement OAuth authentication',
    'Add payment gateway integration'
  ]

  const handleEnhance = () => {
    if (!feedback.trim()) return
    onEnhance(feedback, selectedType)
    setFeedback('')
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-ibm-blue to-indigo-600 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-white bg-opacity-20 p-3 rounded-xl">
                <FaStar className="text-2xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Enhance Your Blueprint</h2>
                <p className="text-blue-100 text-sm">Provide feedback to generate an improved version</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors"
            >
              <FaTimes className="text-2xl" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Current Idea */}
          <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-ibm-blue">
            <p className="text-sm font-semibold text-gray-700 mb-1">Current Project Idea:</p>
            <p className="text-gray-900">{currentIdea}</p>
          </div>

          {/* Enhancement Type Selection */}
          <div>
            <p className="font-semibold text-gray-800 mb-3">What would you like to do?</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {enhancementTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    selectedType === type.id
                      ? 'border-ibm-blue bg-blue-50 shadow-md'
                      : 'border-gray-200 hover:border-ibm-blue hover:bg-gray-50'
                  }`}
                >
                  <type.icon className={`text-2xl mb-2 ${
                    selectedType === type.id ? 'text-ibm-blue' : 'text-gray-400'
                  }`} />
                  <h3 className="font-bold text-gray-900 mb-1">{type.title}</h3>
                  <p className="text-xs text-gray-600">{type.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Feedback Input */}
          <div>
            <label className="font-semibold text-gray-800 mb-2 block">
              What changes or additions would you like?
            </label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder={enhancementTypes.find(t => t.id === selectedType)?.placeholder}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-ibm-blue focus:ring-2 focus:ring-ibm-blue focus:outline-none transition-all resize-none"
              rows="5"
            />
            <p className="text-xs text-gray-500 mt-2">
              Be specific about what you want to add, change, or improve. The AI will regenerate the blueprint with your feedback.
            </p>
          </div>

          {/* Quick Suggestions */}
          <div>
            <p className="font-semibold text-gray-800 mb-3">Quick Suggestions:</p>
            <div className="flex flex-wrap gap-2">
              {quickSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => setFeedback(prev => prev ? `${prev}, ${suggestion}` : suggestion)}
                  className="px-3 py-1.5 bg-gray-100 hover:bg-ibm-blue hover:text-white text-gray-700 rounded-full text-sm font-medium transition-all border border-gray-300 hover:border-ibm-blue"
                >
                  + {suggestion}
                </button>
              ))}
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
            <div className="flex items-start space-x-3">
              <div className="bg-purple-500 text-white p-2 rounded-lg mt-0.5">
                <FaLightbulb />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">💡 Pro Tip</h4>
                <p className="text-sm text-gray-700">
                  Your feedback helps train the AI to generate better blueprints. The more specific you are, 
                  the better the results. Your input is valuable for improving the system!
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              onClick={handleEnhance}
              disabled={!feedback.trim()}
              className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-ibm-blue to-indigo-600 hover:from-ibm-blue-dark hover:to-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
            >
              <FaStar />
              <span>Generate Enhanced Blueprint</span>
            </button>
            <button
              onClick={onClose}
              className="sm:w-32 bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EnhancementModal
