import { Link, useLocation } from 'react-router-dom'
import { FaBrain } from 'react-icons/fa'

const Navbar = () => {
  const location = useLocation()
  
  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <div className="bg-gradient-to-r from-ibm-blue to-indigo-600 p-2 rounded-lg">
              <FaBrain className="text-2xl text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-ibm-blue to-indigo-600 bg-clip-text text-transparent">
              ArchiMind AI
            </span>
          </Link>
          <div className="flex items-center space-x-8">
            <Link 
              to="/" 
              className={`font-medium transition-colors ${
                isActive('/') ? 'text-ibm-blue' : 'text-gray-700 hover:text-ibm-blue'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/generate" 
              className={`font-medium transition-colors ${
                isActive('/generate') ? 'text-ibm-blue' : 'text-gray-700 hover:text-ibm-blue'
              }`}
            >
              Generate
            </Link>
            <Link 
              to="/about" 
              className={`font-medium transition-colors ${
                isActive('/about') ? 'text-ibm-blue' : 'text-gray-700 hover:text-ibm-blue'
              }`}
            >
              About
            </Link>
            <Link
              to="/generate"
              className="bg-gradient-to-r from-ibm-blue to-indigo-600 hover:from-ibm-blue-dark hover:to-indigo-700 text-white px-6 py-2 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-md"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
