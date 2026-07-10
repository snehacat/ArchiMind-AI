import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaChevronDown, FaChevronUp } from 'react-icons/fa'

const FAQ = () => {
  const navigate = useNavigate()
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: 'What is ArchiMind AI?',
      answer: 'ArchiMind AI is an AI-powered blueprint generator that transforms your software project ideas into complete, production-ready architecture documents. It uses IBM watsonx.ai to analyze your idea and generate comprehensive technical documentation including architecture, database design, API specifications, and development roadmaps.'
    },
    {
      question: 'How accurate are the generated blueprints?',
      answer: 'The blueprints are generated using IBM watsonx.ai enterprise-grade AI models trained on extensive software architecture patterns and best practices. While they provide an excellent starting point and follow industry standards, we recommend having experienced developers review and customize the blueprint for your specific needs.'
    },
    {
      question: 'What information does the blueprint include?',
      answer: 'Each blueprint includes: problem statement, project overview, functional & non-functional requirements, recommended tech stack, folder structure, database schema, API endpoints, security considerations, scalability strategy, development roadmap, feasibility analysis, and comprehensive README documentation.'
    },
    {
      question: 'How long does it take to generate a blueprint?',
      answer: 'Most blueprints are generated in 20-30 seconds. The exact time depends on the complexity of your idea and current server load. You can see real-time progress updates during generation.'
    },
    {
      question: 'Can I edit the generated blueprint?',
      answer: 'Yes! You can download the blueprint in multiple formats (JSON, README.md, PROJECT_OVERVIEW.md) and edit them using any text editor. The blueprint is meant to be a starting point that you can customize to your exact needs.'
    },
    {
      question: 'What types of projects can ArchiMind AI handle?',
      answer: 'ArchiMind AI can generate blueprints for virtually any software project including web applications, mobile apps, APIs, microservices, e-commerce platforms, SaaS products, healthcare systems, educational platforms, and more. Just describe your idea in plain English!'
    },
    {
      question: 'Is my data secure?',
      answer: 'Yes. Your project ideas are processed through IBM watsonx.ai, which follows enterprise-grade security standards. We do not store your ideas or generated blueprints on our servers. Everything is generated in real-time and available only to you.'
    },
    {
      question: 'Do I need technical knowledge to use this?',
      answer: 'No! ArchiMind AI is designed for both technical and non-technical users. Simply describe your software idea in plain English, and the AI will handle the technical architecture. However, having a developer review the blueprint is recommended for implementation.'
    },
    {
      question: 'What makes this different from other AI tools?',
      answer: 'ArchiMind AI uses IBM watsonx.ai, an enterprise-grade AI specifically designed for business applications. It generates complete, structured blueprints following software engineering best practices, not just generic suggestions. You get database schemas, API designs, folder structures, and deployment strategies all in one place.'
    },
    {
      question: 'Can I use the blueprints for commercial projects?',
      answer: 'Absolutely! The generated blueprints are yours to use for any purpose, including commercial projects. There are no licensing restrictions on the output. Build, modify, and deploy your projects freely.'
    }
  ]

  return (
    <div className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about ArchiMind AI
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <h3 className="text-lg font-bold text-gray-900 pr-8">{faq.question}</h3>
                {openIndex === index ? (
                  <FaChevronUp className="text-ibm-blue flex-shrink-0 text-xl" />
                ) : (
                  <FaChevronDown className="text-gray-400 flex-shrink-0 text-xl" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-ibm-blue to-indigo-600 rounded-2xl p-8 text-white text-center shadow-xl">
          <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
          <p className="text-lg text-blue-100 mb-6">
            The best way to understand ArchiMind AI is to try it yourself
          </p>
          <button 
            onClick={() => navigate('/generate')}
            className="bg-white text-ibm-blue px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            Generate Your First Blueprint
          </button>
        </div>
      </div>
    </div>
  )
}

export default FAQ
