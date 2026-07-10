import { useState } from 'react'
import { 
  FaChevronDown, 
  FaChevronUp, 
  FaCopy, 
  FaDownload, 
  FaCheck,
  FaFileAlt,
  FaCog,
  FaDatabase,
  FaNetworkWired,
  FaShieldAlt,
  FaRocket,
  FaLightbulb
} from 'react-icons/fa'

const BlueprintSection = ({ title, icon: Icon, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    const content = typeof children === 'string' ? children : JSON.stringify(children, null, 2)
    navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden mb-4 hover:shadow-lg transition-shadow">
      <div 
        className="flex items-center justify-between p-4 cursor-pointer bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center space-x-3">
          <Icon className="text-ibm-blue text-xl" />
          <h3 className="text-lg font-bold text-gray-800">{title}</h3>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation()
              handleCopy()
            }}
            className="p-2 hover:bg-white rounded-lg transition-colors"
            title="Copy section"
          >
            {copied ? <FaCheck className="text-green-500" /> : <FaCopy className="text-gray-600" />}
          </button>
          {isOpen ? <FaChevronUp className="text-gray-600" /> : <FaChevronDown className="text-gray-600" />}
        </div>
      </div>
      {isOpen && (
        <div className="p-6 bg-white">
          {children}
        </div>
      )}
    </div>
  )
}

const BlueprintDisplay = ({ blueprint }) => {
  const [showOverview, setShowOverview] = useState(false)

  const downloadJSON = () => {
    const dataStr = JSON.stringify(blueprint, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'blueprint.json'
    link.click()
  }

  const downloadREADME = () => {
    const readme = generateREADME(blueprint)
    const dataBlob = new Blob([readme], { type: 'text/markdown' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'README.md'
    link.click()
  }

  const generateREADME = (data) => {
    const backendFolders = Object.entries(data.folder_structure).find(([key]) => key === 'backend')?.[1] || ['app/'];
    const frontendFolders = Object.entries(data.folder_structure).find(([key]) => key === 'frontend')?.[1] || ['src/'];
    
    // Format folder structure for display
    const formatFolders = (folders, prefix = '│   ├── ') => {
      return folders.map((f, i) => {
        if (i === folders.length - 1) {
          return `│   └── ${f}`;
        }
        return `${prefix}${f}`;
      }).join('\n');
    };
    
    return `# ${data.project_overview.split('.')[0] || 'Project'}

## 📋 Overview

${data.project_overview}

## 🎯 Problem Statement

${data.problem_statement}

## ✨ Features

${data.core_features.map((f, i) => `${i + 1}. **${f}**`).join('\n')}

## 🛠️ Technology Stack

### Frontend
${data.recommended_tech_stack.frontend?.map(t => `- ${t}`).join('\n') || '- Not specified'}

### Backend
${data.recommended_tech_stack.backend?.map(t => `- ${t}`).join('\n') || '- Not specified'}

### Database
${data.recommended_tech_stack.database?.map(t => `- ${t}`).join('\n') || '- Not specified'}

### Deployment
${data.recommended_tech_stack.deployment?.map(t => `- ${t}`).join('\n') || '- Not specified'}

## 📁 Project Structure

\`\`\`
project/
├── backend/
${formatFolders(backendFolders)}
├── frontend/
${formatFolders(frontendFolders)}
└── README.md
\`\`\`

## 🗄️ Database Schema

${data.database_tables.map(table => `
### ${table.table_name}
**Columns:** ${table.columns.join(', ')}
**Relationships:** ${table.relationships?.join(', ') || 'None'}
`).join('\n')}

## 🔌 API Endpoints

${data.api_endpoints.slice(0, 5).map(endpoint => `
### ${endpoint.method} ${endpoint.path}
${endpoint.description}

**Request:**
\`\`\`json
${JSON.stringify(endpoint.request, null, 2)}
\`\`\`

**Response:**
\`\`\`json
${JSON.stringify(endpoint.response, null, 2)}
\`\`\`
`).join('\n')}

## 🏗️ Architecture

${data.high_level_architecture}

## 🔒 Security

${data.security_considerations.map(s => `- ${s}`).join('\n')}

## 📈 Scalability

${data.scalability}

## 🗓️ Development Roadmap

${data.development_roadmap.map(phase => `
### ${phase.phase} (${phase.duration})
${phase.tasks}
`).join('\n')}

## 🚀 Future Enhancements

${data.future_scope.map(s => `- ${s}`).join('\n')}

## 📊 Project Feasibility

- **Complexity:** ${data.project_feasibility.complexity}
- **Duration:** ${data.project_feasibility.estimated_duration}
- **Team Size:** ${data.project_feasibility.team_size}
- **Commercial Potential:** ${data.project_feasibility.commercial_potential}

## 📝 Installation

\`\`\`bash
# Backend
cd backend
pip install -r requirements.txt
python main.py

# Frontend
cd frontend
npm install
npm run dev
\`\`\`

## 👥 User Roles

${data.user_roles.map(role => `- ${role}`).join('\n')}

## 📄 License

MIT License

---

*Generated by ArchiMind AI powered by IBM watsonx.ai*
`
  }

  const downloadProjectOverview = () => {
    const overview = generateProjectOverview(blueprint)
    const dataBlob = new Blob([overview], { type: 'text/markdown' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'PROJECT_OVERVIEW.md'
    link.click()
  }

  const generateProjectOverview = (data) => {
    return `# PROJECT OVERVIEW - ${new Date().toLocaleDateString()}

## 📋 Executive Summary

${data.project_overview}

## 🎯 Problem Statement

${data.problem_statement}

## ✨ Core Features

${data.core_features.map((f, i) => `${i + 1}. **${f}**`).join('\\n')}

## 👥 Target Users

${data.user_roles.map((role, i) => `${i + 1}. **${role}**`).join('\\n')}

## 📊 Functional Requirements

${data.functional_requirements.map((req, i) => `${i + 1}. ${req}`).join('\\n')}

## ⚡ Non-Functional Requirements

${data.non_functional_requirements.map((req, i) => `- ${req}`).join('\\n')}

## 🏗️ System Architecture

### High-Level Architecture
${data.high_level_architecture}

### Technology Stack

**Frontend:**
${data.recommended_tech_stack.frontend?.map(t => `- ${t}`).join('\\n') || '- Not specified'}

**Backend:**
${data.recommended_tech_stack.backend?.map(t => `- ${t}`).join('\\n') || '- Not specified'}

**Database:**
${data.recommended_tech_stack.database?.map(t => `- ${t}`).join('\\n') || '- Not specified'}

**Deployment:**
${data.recommended_tech_stack.deployment?.map(t => `- ${t}`).join('\\n') || '- Not specified'}

**Additional Tools:**
${data.recommended_tech_stack.additional?.map(t => `- ${t}`).join('\\n') || '- Not specified'}

## 📁 Project Structure

**Frontend Structure:**
\`\`\`
${Object.entries(data.folder_structure).find(([key]) => key === 'frontend')?.[1]?.join('\\n') || 'frontend/\\n  src/\\n  public/'}
\`\`\`

**Backend Structure:**
\`\`\`
${Object.entries(data.folder_structure).find(([key]) => key === 'backend')?.[1]?.join('\\n') || 'backend/\\n  app/\\n  tests/'}
\`\`\`

## 🗄️ Database Design

${data.database_tables.map(table => `
### ${table.table_name}
**Columns:**
${table.columns.map(col => `- ${col}`).join('\\n')}

**Relationships:**
${table.relationships?.map(rel => `- ${rel}`).join('\\n') || '- None'}
`).join('\\n')}

## 🔌 API Endpoints

${data.api_endpoints.map(endpoint => `
### ${endpoint.method} ${endpoint.path}
**Description:** ${endpoint.description}

**Request:**
\`\`\`json
${JSON.stringify(endpoint.request, null, 2)}
\`\`\`

**Response:**
\`\`\`json
${JSON.stringify(endpoint.response, null, 2)}
\`\`\`
`).join('\\n')}

## ☁️ IBM Cloud Services

${data.ibm_cloud_services.map(service => `- ${service}`).join('\\n')}

## 🔒 Security Considerations

${data.security_considerations.map(sec => `- ${sec}`).join('\\n')}

## 📈 Scalability Strategy

${data.scalability}

## 🗓️ Development Roadmap

${data.development_roadmap.map(phase => `
### ${phase.phase} (${phase.duration})
**Tasks:** ${phase.tasks}
`).join('\\n')}

## 🚀 Future Enhancements

${data.future_scope.map((scope, i) => `${i + 1}. ${scope}`).join('\\n')}

## 📊 Project Feasibility Analysis

**Complexity:** ${data.project_feasibility.complexity}

**Estimated Duration:** ${data.project_feasibility.estimated_duration}

**Team Size:** ${data.project_feasibility.team_size}

**Commercial Potential:** ${data.project_feasibility.commercial_potential}

**Deployment Readiness:** ${data.project_feasibility.deployment_readiness}

## 📝 Presentation Summary

${data.ppt_summary.map((slide, i) => `${i + 1}. ${slide}`).join('\\n')}

---

**Generated by ArchiMind AI**  
**Powered by IBM watsonx.ai**  
**Date:** ${new Date().toLocaleString()}
`
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Your Software Blueprint</h2>
        <p className="text-gray-600 mb-6">Generated by IBM watsonx.ai</p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={downloadREADME}
            className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            <FaDownload />
            <span>Download README</span>
          </button>
          <button
            onClick={() => setShowOverview(!showOverview)}
            className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            <FaFileAlt />
            <span>{showOverview ? 'Hide' : 'View'} Project Overview</span>
          </button>
        </div>
      </div>

      {showOverview && (
        <div className="mb-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-200 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-xl">
                <FaFileAlt className="text-2xl text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">📋 Complete Project Overview</h3>
            </div>
            <button
              onClick={() => setShowOverview(false)}
              className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
            >
              ×
            </button>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-inner max-h-96 overflow-y-auto">
            <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono leading-relaxed">
              {generateProjectOverview(blueprint)}
            </pre>
          </div>
          <div className="mt-4 text-center">
            <button
              onClick={downloadProjectOverview}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              <FaDownload />
              <span>Download This Overview</span>
            </button>
          </div>
        </div>
      )}

      <BlueprintSection title="Problem Statement" icon={FaLightbulb} defaultOpen={true}>
        <p className="text-gray-700 leading-relaxed">{blueprint.problem_statement}</p>
      </BlueprintSection>

      <BlueprintSection title="Project Overview" icon={FaFileAlt}>
        <p className="text-gray-700 leading-relaxed">{blueprint.project_overview}</p>
      </BlueprintSection>

      <BlueprintSection title="Functional Requirements" icon={FaCheck}>
        <ul className="space-y-2">
          {blueprint.functional_requirements.map((req, index) => (
            <li key={index} className="flex items-start space-x-2">
              <span className="text-ibm-blue font-bold mt-1">•</span>
              <span className="text-gray-700">{req}</span>
            </li>
          ))}
        </ul>
      </BlueprintSection>

      <BlueprintSection title="Non-Functional Requirements" icon={FaCog}>
        <ul className="space-y-2">
          {blueprint.non_functional_requirements.map((req, index) => (
            <li key={index} className="flex items-start space-x-2">
              <span className="text-ibm-blue font-bold mt-1">•</span>
              <span className="text-gray-700">{req}</span>
            </li>
          ))}
        </ul>
      </BlueprintSection>

      <BlueprintSection title="User Roles" icon={FaNetworkWired}>
        <div className="flex flex-wrap gap-3">
          {blueprint.user_roles.map((role, index) => (
            <span key={index} className="px-4 py-2 bg-blue-100 text-ibm-blue rounded-full font-medium">
              {role}
            </span>
          ))}
        </div>
      </BlueprintSection>

      <BlueprintSection title="Core Features" icon={FaRocket}>
        <ul className="space-y-2">
          {blueprint.core_features.map((feature, index) => (
            <li key={index} className="flex items-start space-x-2">
              <span className="text-green-500 font-bold mt-1">✓</span>
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>
      </BlueprintSection>

      <BlueprintSection title="Optional Features" icon={FaLightbulb}>
        <ul className="space-y-2">
          {blueprint.optional_features.map((feature, index) => (
            <li key={index} className="flex items-start space-x-2">
              <span className="text-yellow-500 font-bold mt-1">○</span>
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>
      </BlueprintSection>

      <BlueprintSection title="Recommended Tech Stack" icon={FaCog}>
        <div className="space-y-4">
          {Object.entries(blueprint.recommended_tech_stack).map(([category, technologies]) => (
            <div key={category}>
              <h4 className="font-bold text-gray-800 mb-2 capitalize">{category}</h4>
              <div className="flex flex-wrap gap-2">
                {Array.isArray(technologies) ? (
                  technologies.map((tech, index) => (
                    <span key={index} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium">
                      {tech}
                    </span>
                  ))
                ) : (
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium">
                    {technologies}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </BlueprintSection>

      <BlueprintSection title="Database Schema" icon={FaDatabase}>
        <div className="space-y-4">
          {blueprint.database_tables.map((table, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
              <h4 className="font-bold text-gray-800 mb-2">{table.table_name}</h4>
              <p className="text-sm text-gray-600 mb-2">Columns:</p>
              <div className="flex flex-wrap gap-2 mb-2">
                {table.columns.map((col, colIndex) => (
                  <span key={colIndex} className="px-2 py-1 bg-white border border-gray-300 rounded text-xs font-mono">
                    {col}
                  </span>
                ))}
              </div>
              {table.relationships && (
                <>
                  <p className="text-sm text-gray-600 mb-1">Relationships:</p>
                  <ul className="text-sm text-gray-700">
                    {table.relationships.map((rel, relIndex) => (
                      <li key={relIndex}>• {rel}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ))}
        </div>
      </BlueprintSection>

      <BlueprintSection title="API Endpoints" icon={FaNetworkWired}>
        <div className="space-y-3">
          {blueprint.api_endpoints.map((endpoint, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
              <div className="flex items-center space-x-3 mb-2">
                <span className={`px-3 py-1 rounded font-bold text-sm ${
                  endpoint.method === 'GET' ? 'bg-green-100 text-green-700' :
                  endpoint.method === 'POST' ? 'bg-blue-100 text-blue-700' :
                  endpoint.method === 'PUT' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {endpoint.method}
                </span>
                <code className="text-sm font-mono text-gray-800">{endpoint.path}</code>
              </div>
              <p className="text-sm text-gray-700 mb-2">{endpoint.description}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="font-semibold text-gray-600">Request:</p>
                  <pre className="bg-white p-2 rounded border border-gray-200 overflow-x-auto">
                    {JSON.stringify(endpoint.request, null, 2)}
                  </pre>
                </div>
                <div>
                  <p className="font-semibold text-gray-600">Response:</p>
                  <pre className="bg-white p-2 rounded border border-gray-200 overflow-x-auto">
                    {JSON.stringify(endpoint.response, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          ))}
        </div>
      </BlueprintSection>

      <BlueprintSection title="High-Level Architecture" icon={FaNetworkWired}>
        <p className="text-gray-700 leading-relaxed whitespace-pre-line">{blueprint.high_level_architecture}</p>
      </BlueprintSection>

      <BlueprintSection title="IBM Cloud Services" icon={FaRocket}>
        <div className="flex flex-wrap gap-3">
          {blueprint.ibm_cloud_services.map((service, index) => (
            <span key={index} className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium shadow-md">
              {service}
            </span>
          ))}
        </div>
      </BlueprintSection>

      <BlueprintSection title="Security Considerations" icon={FaShieldAlt}>
        <ul className="space-y-2">
          {blueprint.security_considerations.map((consideration, index) => (
            <li key={index} className="flex items-start space-x-2">
              <span className="text-red-500 font-bold mt-1">🔒</span>
              <span className="text-gray-700">{consideration}</span>
            </li>
          ))}
        </ul>
      </BlueprintSection>

      <BlueprintSection title="Scalability" icon={FaNetworkWired}>
        <p className="text-gray-700 leading-relaxed">{blueprint.scalability}</p>
      </BlueprintSection>

      <BlueprintSection title="Development Roadmap" icon={FaRocket}>
        <div className="space-y-3">
          {blueprint.development_roadmap.map((phase, index) => (
            <div key={index} className="border-l-4 border-ibm-blue pl-4 py-2">
              <h4 className="font-bold text-gray-800">{phase.phase}</h4>
              <p className="text-sm text-gray-600">Duration: {phase.duration}</p>
              <p className="text-gray-700">{phase.tasks}</p>
            </div>
          ))}
        </div>
      </BlueprintSection>

      <BlueprintSection title="Future Scope" icon={FaLightbulb}>
        <ul className="space-y-2">
          {blueprint.future_scope.map((item, index) => (
            <li key={index} className="flex items-start space-x-2">
              <span className="text-purple-500 font-bold mt-1">→</span>
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
      </BlueprintSection>

      <BlueprintSection title="Project Feasibility" icon={FaCheck}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-1">Complexity</h4>
            <p className="text-gray-700">{blueprint.project_feasibility.complexity}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-1">Estimated Duration</h4>
            <p className="text-gray-700">{blueprint.project_feasibility.estimated_duration}</p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-1">Team Size</h4>
            <p className="text-gray-700">{blueprint.project_feasibility.team_size}</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-1">Commercial Potential</h4>
            <p className="text-gray-700">{blueprint.project_feasibility.commercial_potential}</p>
          </div>
          <div className="bg-indigo-50 p-4 rounded-lg md:col-span-2">
            <h4 className="font-semibold text-gray-800 mb-1">Deployment Readiness</h4>
            <p className="text-gray-700">{blueprint.project_feasibility.deployment_readiness}</p>
          </div>
        </div>
      </BlueprintSection>

      <BlueprintSection title="README Preview" icon={FaFileAlt}>
        <pre className="bg-gray-50 p-4 rounded-lg overflow-x-auto text-sm border border-gray-200">
          {blueprint.readme}
        </pre>
      </BlueprintSection>

      <BlueprintSection title="PPT Summary" icon={FaFileAlt}>
        <ol className="space-y-2">
          {blueprint.ppt_summary.map((slide, index) => (
            <li key={index} className="flex items-start space-x-2">
              <span className="text-ibm-blue font-bold">{index + 1}.</span>
              <span className="text-gray-700">{slide}</span>
            </li>
          ))}
        </ol>
      </BlueprintSection>
    </div>
  )
}

export default BlueprintDisplay
