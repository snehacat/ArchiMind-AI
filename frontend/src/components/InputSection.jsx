import { useState } from 'react'
import { FaLightbulb, FaRocket } from 'react-icons/fa'
import { generateBlueprint } from '../services/api'

const InputSection = ({ onBlueprintGenerated, onError, onLoading, onIdeaChange }) => {
  const [idea, setIdea] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleIdeaChange = (value) => {
    setIdea(value)
    if (onIdeaChange) {
      onIdeaChange(value)
    }
  }

  const examples = [
    'Hospital Management System',
    'AI Resume Analyzer',
    'College ERP System',
    'Smart Farming Platform',
    'Food Delivery App',
    'E-Commerce Website'
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!idea.trim() || idea.trim().length < 5) {
      onError('Please enter a valid software project idea (at least 5 characters)')
      return
    }

    setIsSubmitting(true)
    onLoading(true)
    onError(null)

    try {
      const response = await generateBlueprint(idea)
      
      if (response.success && response.blueprint) {
        onBlueprintGenerated(response.blueprint)
      } else {
        onError(response.error || 'Failed to generate blueprint')
      }
    } catch (error) {
      onError(error.message || 'Network error. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
      onLoading(false)
    }
  }

  const handleExampleClick = (example) => {
    handleIdeaChange(example)
  }

  return (
    <div id="input-section" className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-gray-100 backdrop-blur-sm">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-3 rounded-full mr-3 shadow-lg">
            <FaLightbulb className="text-3xl text-white" />
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-ibm-blue to-indigo-600 bg-clip-text text-transparent">
            Enter Your Project Idea
          </h2>
        </div>
        
        <p className="text-center text-gray-600 mb-6">
          Describe your software project in a few words, and let AI create a comprehensive blueprint
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="idea" className="block text-sm font-medium text-gray-700 mb-2">
              Software Project Idea
            </label>
            <textarea
              id="idea"
              value={idea}
              onChange={(e) => handleIdeaChange(e.target.value)}
              placeholder="e.g., Hospital Management System, AI Resume Analyzer, College ERP..."
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-ibm-blue focus:ring-2 focus:ring-ibm-blue focus:outline-none transition-all resize-none"
              rows="4"
              disabled={isSubmitting}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !idea.trim()}
            className="w-full bg-gradient-to-r from-ibm-blue via-indigo-600 to-purple-600 hover:from-ibm-blue-dark hover:via-indigo-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2 shadow-xl hover:shadow-2xl"
          >
            <FaRocket className="text-xl" />
            <span className="text-lg">{isSubmitting ? 'Generating Blueprint...' : 'Generate Blueprint with AI'}</span>
          </button>
        </form>

        <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
          <p className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
            <span className="bg-ibm-blue text-white px-3 py-1 rounded-full text-xs mr-2">Popular</span>
            Try these examples:
          </p>
          <div className="flex flex-wrap gap-3">
            {examples.map((example, index) => (
              <button
                key={index}
                onClick={() => handleExampleClick(example)}
                disabled={isSubmitting}
                className="px-4 py-2 bg-white hover:bg-gradient-to-r hover:from-ibm-blue hover:to-indigo-600 hover:text-white text-ibm-blue border-2 border-ibm-blue rounded-full text-sm font-medium transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default InputSection
