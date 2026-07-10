import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import InputSection from '../components/InputSection'
import { FaCheckCircle, FaSpinner, FaArrowLeft } from 'react-icons/fa'
import { getGenerationStatus } from '../services/api'

const Generate = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [progress, setProgress] = useState(0)
  const [currentIdea, setCurrentIdea] = useState('')

  useEffect(() => {
    let interval
    if (loading) {
      interval = setInterval(async () => {
        const status = await getGenerationStatus()
        if (status && status.progress) {
          setProgress(status.progress)
        }
      }, 500)
    } else {
      setProgress(0)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [loading])

  const handleBlueprintGenerated = (data) => {
    setError(null)
    setProgress(6)
    // Navigate to results page with blueprint data and original idea
    navigate('/results', { 
      state: { 
        blueprint: data,
        originalIdea: currentIdea
      } 
    })
  }

  const handleError = (errorMessage) => {
    setError(errorMessage)
    setProgress(0)
  }

  const handleLoading = (isLoading) => {
    setLoading(isLoading)
    if (!isLoading) {
      setTimeout(() => setProgress(0), 2000)
    }
  }

  const steps = [
    'Analyzing project idea',
    'Processing requirements',
    'Designing architecture',
    'Generating tech stack',
    'Creating database schema',
    'Finalizing blueprint'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-ibm-blue hover:text-ibm-blue-dark font-semibold mb-8 transition-colors"
        >
          <FaArrowLeft />
          <span>Back to Home</span>
        </button>

        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Generate Your Blueprint
          </h1>
          <p className="text-xl text-gray-600">
            Transform your idea into a comprehensive software architecture
          </p>
        </div>

        <InputSection 
          onBlueprintGenerated={handleBlueprintGenerated}
          onError={handleError}
          onLoading={handleLoading}
          onIdeaChange={setCurrentIdea}
        />

        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="text-center max-w-md">
              <div className="relative">
                <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-ibm-blue mx-auto"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-12 w-12 bg-gradient-to-r from-ibm-blue to-purple-600 rounded-full opacity-20 animate-pulse"></div>
                </div>
              </div>
              <p className="mt-6 text-gray-800 text-xl font-bold">Generating your blueprint...</p>
              <p className="mt-2 text-gray-600">IBM watsonx.ai is working on it</p>
              
              <div className="mt-8 space-y-3 text-left bg-white rounded-lg p-6 shadow-lg">
                {steps.map((step, index) => {
                  const stepNumber = index + 1
                  const isComplete = progress >= stepNumber
                  const isCurrent = progress === stepNumber - 1
                  
                  return (
                    <div key={index} className="flex items-center space-x-3">
                      {isComplete ? (
                        <FaCheckCircle className="text-green-500 text-xl flex-shrink-0 animate-bounce-once" />
                      ) : isCurrent ? (
                        <FaSpinner className="text-ibm-blue text-xl flex-shrink-0 animate-spin" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0"></div>
                      )}
                      <span className={`text-sm ${isComplete ? 'text-gray-800 font-medium' : isCurrent ? 'text-ibm-blue font-medium' : 'text-gray-400'}`}>
                        {step}
                      </span>
                    </div>
                  )
                })}
              </div>
              
              <div className="mt-6 bg-blue-50 rounded-lg p-4">
                <p className="text-xs text-gray-600">⚡ Optimized for speed: 15-25 seconds</p>
                <p className="text-xs text-gray-500 mt-1">Real-time progress from backend</p>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
              <p className="text-red-700 font-semibold">Error</p>
              <p className="text-red-600">{error}</p>
              <button
                onClick={() => setError(null)}
                className="mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Generate
