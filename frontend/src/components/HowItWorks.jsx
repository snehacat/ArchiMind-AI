import { useNavigate } from 'react-router-dom'
import { FaLightbulb, FaMicrochip, FaFileCode, FaRocket } from 'react-icons/fa'

const HowItWorks = () => {
  const navigate = useNavigate()
  
  const steps = [
    {
      icon: FaLightbulb,
      title: 'Share Your Idea',
      description: 'Simply describe your software project idea in plain English. Be as detailed or as brief as you like.',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: FaMicrochip,
      title: 'AI Processing',
      description: 'IBM watsonx.ai analyzes your idea using advanced language models trained on software architecture patterns.',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      icon: FaFileCode,
      title: 'Blueprint Generation',
      description: 'Get a complete blueprint with architecture, tech stack, database schema, API design, and development roadmap.',
      color: 'from-green-500 to-teal-600'
    },
    {
      icon: FaRocket,
      title: 'Download & Build',
      description: 'Download your blueprint in multiple formats and start building immediately with clear documentation.',
      color: 'from-purple-500 to-pink-600'
    }
  ]

  return (
    <div className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From idea to production-ready blueprint in 4 simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 h-full">
                <div className="absolute -top-6 left-8">
                  <div className={`bg-gradient-to-br ${step.color} p-4 rounded-xl shadow-lg`}>
                    <step.icon className="text-3xl text-white" />
                  </div>
                </div>
                <div className="mt-8">
                  <div className="text-sm font-bold text-gray-400 mb-2">STEP {index + 1}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <div className="text-3xl text-gray-300">→</div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-ibm-blue to-indigo-600 rounded-2xl p-8 text-white text-center shadow-xl">
          <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Idea?</h3>
          <p className="text-lg text-blue-100 mb-6">
            Join developers worldwide using AI to architect better software
          </p>
          <button 
            onClick={() => navigate('/generate')}
            className="bg-white text-ibm-blue px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            Get Started Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default HowItWorks
