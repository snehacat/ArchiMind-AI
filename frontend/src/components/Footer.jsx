import { FaHeart, FaGithub, FaCloud } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <span className="text-gray-400">Made with</span>
            <FaHeart className="text-red-500" />
            <span className="text-gray-400">by ArchiMind AI Team</span>
          </div>
          
          <div className="flex items-center space-x-3">
            <span className="text-gray-400">Powered by</span>
            <FaCloud className="text-2xl text-blue-400" />
            <span className="font-semibold text-blue-400">IBM watsonx.ai</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors"
            >
              <FaGithub className="text-2xl" />
            </a>
          </div>
        </div>
        
        <div className="mt-6 text-center text-gray-500 text-sm">
          <p>&copy; 2024 ArchiMind AI. All rights reserved.</p>
          <p className="mt-1">Transform any software idea into a complete project blueprint</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
