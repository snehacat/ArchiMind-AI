import { useNavigate } from 'react-router-dom'
import { FaRocket, FaLightbulb, FaCode, FaCog, FaChartLine } from 'react-icons/fa'

const Hero = () => {
  const navigate = useNavigate()

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-ibm-blue via-indigo-600 to-purple-700 text-white py-24">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-60 -left-40 w-96 h-96 bg-purple-300 opacity-10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main heading */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 animate-fade-in">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-purple-200">
              Transform Ideas into Blueprints
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Enter any software project idea and get a complete, production-ready blueprint
          </p>
          <p className="text-lg text-blue-200 max-w-2xl mx-auto">
            Powered by <span className="font-bold">IBM watsonx.ai</span> - Enterprise-grade AI for software architecture
          </p>
          
          <div className="mt-8">
            <button
              onClick={() => navigate('/generate')}
              className="bg-white text-ibm-blue px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-2xl"
            >
              Start Building Now →
            </button>
          </div>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-16">
          <div className="flex flex-col items-center glass-effect p-6 rounded-2xl backdrop-blur-lg bg-white/10 hover:bg-white/20 transition-all transform hover:scale-105 hover:-translate-y-2">
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-4 rounded-full mb-4 shadow-lg">
              <FaLightbulb className="text-3xl text-white" />
            </div>
            <p className="font-bold text-lg">Smart Analysis</p>
            <p className="text-sm text-blue-100 mt-2 text-center">AI-powered requirement analysis</p>
          </div>
          
          <div className="flex flex-col items-center glass-effect p-6 rounded-2xl backdrop-blur-lg bg-white/10 hover:bg-white/20 transition-all transform hover:scale-105 hover:-translate-y-2">
            <div className="bg-gradient-to-br from-blue-400 to-indigo-500 p-4 rounded-full mb-4 shadow-lg">
              <FaCode className="text-3xl text-white" />
            </div>
            <p className="font-bold text-lg">Complete Architecture</p>
            <p className="text-sm text-blue-100 mt-2 text-center">Full system design & structure</p>
          </div>
          
          <div className="flex flex-col items-center glass-effect p-6 rounded-2xl backdrop-blur-lg bg-white/10 hover:bg-white/20 transition-all transform hover:scale-105 hover:-translate-y-2">
            <div className="bg-gradient-to-br from-green-400 to-teal-500 p-4 rounded-full mb-4 shadow-lg">
              <FaCog className="text-3xl text-white" />
            </div>
            <p className="font-bold text-lg">Tech Stack</p>
            <p className="text-sm text-blue-100 mt-2 text-center">Recommended technologies</p>
          </div>
          
          <div className="flex flex-col items-center glass-effect p-6 rounded-2xl backdrop-blur-lg bg-white/10 hover:bg-white/20 transition-all transform hover:scale-105 hover:-translate-y-2">
            <div className="bg-gradient-to-br from-purple-400 to-pink-500 p-4 rounded-full mb-4 shadow-lg">
              <FaChartLine className="text-3xl text-white" />
            </div>
            <p className="font-bold text-lg">Roadmap</p>
            <p className="text-sm text-blue-100 mt-2 text-center">Development timeline</p>
          </div>
          
          <div className="flex flex-col items-center glass-effect p-6 rounded-2xl backdrop-blur-lg bg-white/10 hover:bg-white/20 transition-all transform hover:scale-105 hover:-translate-y-2">
            <div className="bg-gradient-to-br from-red-400 to-orange-500 p-4 rounded-full mb-4 shadow-lg">
              <FaRocket className="text-3xl text-white" />
            </div>
            <p className="font-bold text-lg">Deploy Ready</p>
            <p className="text-sm text-blue-100 mt-2 text-center">IBM Cloud integration</p>
          </div>
        </div>

        {/* Stats section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 text-center">
          <div className="glass-effect p-6 rounded-xl backdrop-blur-lg bg-white/10">
            <div className="text-4xl font-bold mb-2">100%</div>
            <div className="text-sm text-blue-100">AI Generated</div>
          </div>
          <div className="glass-effect p-6 rounded-xl backdrop-blur-lg bg-white/10">
            <div className="text-4xl font-bold mb-2">30+</div>
            <div className="text-sm text-blue-100">Blueprint Sections</div>
          </div>
          <div className="glass-effect p-6 rounded-xl backdrop-blur-lg bg-white/10">
            <div className="text-4xl font-bold mb-2">3</div>
            <div className="text-sm text-blue-100">Download Formats</div>
          </div>
          <div className="glass-effect p-6 rounded-xl backdrop-blur-lg bg-white/10">
            <div className="text-4xl font-bold mb-2">IBM</div>
            <div className="text-sm text-blue-100">Enterprise AI</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
