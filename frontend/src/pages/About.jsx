import { useNavigate } from 'react-router-dom'
import { FaRocket, FaBrain, FaCloud, FaCode, FaShieldAlt, FaUsers } from 'react-icons/fa'

const About = () => {
  const navigate = useNavigate()

  const features = [
    {
      icon: FaBrain,
      title: 'AI-Powered Intelligence',
      description: 'Leverages IBM watsonx.ai, one of the most advanced enterprise AI platforms, trained on extensive software architecture patterns and industry best practices.'
    },
    {
      icon: FaCode,
      title: 'Complete Architecture',
      description: 'Generate comprehensive blueprints including database schemas, API designs, folder structures, security considerations, and deployment strategies.'
    },
    {
      icon: FaCloud,
      title: 'IBM Cloud Ready',
      description: 'All blueprints include IBM Cloud service recommendations and deployment strategies optimized for enterprise-grade infrastructure.'
    },
    {
      icon: FaShieldAlt,
      title: 'Enterprise Security',
      description: 'Security-first approach with built-in recommendations for authentication, encryption, and compliance requirements.'
    },
    {
      icon: FaRocket,
      title: 'Lightning Fast',
      description: 'Optimized generation pipeline delivers complete blueprints in 15-25 seconds, allowing rapid prototyping and iteration.'
    },
    {
      icon: FaUsers,
      title: 'Team Collaboration',
      description: 'Download blueprints in multiple formats (README, Project Overview) to share with your team and stakeholders.'
    }
  ]

  const stats = [
    { number: '100%', label: 'AI Generated' },
    { number: '30+', label: 'Blueprint Sections' },
    { number: '15-25s', label: 'Average Generation Time' },
    { number: '∞', label: 'Project Types Supported' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-ibm-blue via-indigo-600 to-purple-700 text-white py-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-60 -left-40 w-96 h-96 bg-purple-300 opacity-10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            About ArchiMind AI
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Transforming software development with AI-powered architecture generation
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We believe every great software project starts with a solid blueprint. ArchiMind AI democratizes 
            software architecture by making enterprise-grade planning accessible to everyone—from solo developers 
            to large teams. Our mission is to accelerate innovation by eliminating the complexity of initial 
            project planning, allowing developers to focus on what they do best: building amazing software.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg text-center transform hover:scale-105 transition-all">
              <div className="text-4xl font-bold text-ibm-blue mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Why Choose ArchiMind AI?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all">
                <div className="bg-gradient-to-br from-ibm-blue to-indigo-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="text-3xl text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Section */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-12 mb-20">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Powered by IBM watsonx.ai</h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              ArchiMind AI is built on <strong>IBM watsonx.ai</strong>, IBM's next-generation enterprise AI and 
              data platform. We use state-of-the-art language models specifically trained and optimized for 
              software development tasks.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Our current implementation uses the <strong>Llama 3.3 70B Instruct</strong> model, fine-tuned for 
              structured output generation. This ensures consistent, high-quality blueprints that follow industry 
              standards and best practices.
            </p>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-bold text-gray-900 mb-3">Technical Specifications:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• <strong>Model:</strong> Meta Llama 3.3 70B Instruct</li>
                <li>• <strong>Platform:</strong> IBM watsonx.ai (Australia Sydney Region)</li>
                <li>• <strong>Response Time:</strong> 15-25 seconds average</li>
                <li>• <strong>Output Format:</strong> Structured JSON with 30+ fields</li>
                <li>• <strong>Reliability:</strong> 90%+ success rate with error handling</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-ibm-blue to-indigo-600 rounded-3xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Build Your Next Project?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Get your comprehensive software blueprint in under 30 seconds
          </p>
          <button
            onClick={() => navigate('/generate')}
            className="bg-white text-ibm-blue px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl"
          >
            Generate Your Blueprint Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default About
