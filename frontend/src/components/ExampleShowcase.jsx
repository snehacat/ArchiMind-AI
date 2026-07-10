import { useNavigate } from 'react-router-dom'
import { FaShoppingCart, FaHospital, FaGraduationCap, FaChartLine } from 'react-icons/fa'

const ExampleShowcase = () => {
  const navigate = useNavigate()
  
  const examples = [
    {
      icon: FaShoppingCart,
      title: 'E-Commerce Platform',
      idea: '"Build an e-commerce platform with AI product recommendations"',
      highlights: [
        'React + Node.js architecture',
        'PostgreSQL with Redis caching',
        'Microservices design',
        'AI recommendation engine',
        'Payment gateway integration'
      ],
      color: 'from-blue-500 to-indigo-600',
      time: '~25s'
    },
    {
      icon: FaHospital,
      title: 'Healthcare Portal',
      idea: '"Patient management system with telemedicine features"',
      highlights: [
        'HIPAA-compliant architecture',
        'Video consultation integration',
        'Electronic health records',
        'Appointment scheduling',
        'Secure data encryption'
      ],
      color: 'from-green-500 to-teal-600',
      time: '~28s'
    },
    {
      icon: FaGraduationCap,
      title: 'Learning Platform',
      idea: '"Online learning platform with interactive courses and assessments"',
      highlights: [
        'Content management system',
        'Video streaming setup',
        'Progress tracking',
        'Quiz & assessment engine',
        'Certificate generation'
      ],
      color: 'from-purple-500 to-pink-600',
      time: '~26s'
    },
    {
      icon: FaChartLine,
      title: 'Analytics Dashboard',
      idea: '"Real-time analytics dashboard for business intelligence"',
      highlights: [
        'Data pipeline architecture',
        'Real-time data processing',
        'Interactive visualizations',
        'Multi-tenant support',
        'Export & reporting'
      ],
      color: 'from-orange-500 to-red-600',
      time: '~24s'
    }
  ]

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Example Blueprints
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See what ArchiMind AI can generate for different types of projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {examples.map((example, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="flex items-center space-x-4 mb-6">
                <div className={`bg-gradient-to-br ${example.color} p-4 rounded-xl shadow-lg`}>
                  <example.icon className="text-3xl text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{example.title}</h3>
                  <p className="text-sm text-gray-500">Generated in {example.time}</p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 mb-6 border-l-4 border-ibm-blue">
                <p className="text-gray-700 italic">{example.idea}</p>
              </div>

              <div className="space-y-2">
                <p className="font-semibold text-gray-800 mb-3">Blueprint Includes:</p>
                {example.highlights.map((highlight, i) => (
                  <div key={i} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            These are just examples. ArchiMind AI can handle any software project idea!
          </p>
          <button 
            onClick={() => navigate('/generate')}
            className="bg-gradient-to-r from-ibm-blue to-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:shadow-lg transition-all transform hover:scale-105"
          >
            Try Your Own Idea
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExampleShowcase
