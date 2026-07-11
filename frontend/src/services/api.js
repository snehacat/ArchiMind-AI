import axios from 'axios'

// Support runtime environment variables (for Docker) and build-time (for local dev)
const API_BASE_URL = (window.ENV && window.ENV.VITE_API_URL) || 
                     import.meta.env.VITE_API_URL || 
                     'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 120000, // 2 minutes timeout for AI generation
})

export const generateBlueprint = async (idea) => {
  try {
    const response = await api.post('/generate-blueprint', { idea })
    return response.data
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.detail || 'Server error occurred')
    } else if (error.request) {
      throw new Error('No response from server. Please check if the backend is running.')
    } else {
      throw new Error('Request failed. Please try again.')
    }
  }
}

export const getGenerationStatus = async () => {
  try {
    const response = await api.get('/generation-status')
    return response.data
  } catch (error) {
    return { status: 'idle', progress: 0, message: '' }
  }
}

export const submitFeedback = async (originalIdea, enhancementFeedback, enhancementType, qualityRating = null) => {
  try {
    const response = await api.post('/feedback', {
      original_idea: originalIdea,
      enhancement_feedback: enhancementFeedback,
      enhancement_type: enhancementType,
      blueprint_quality: qualityRating
    })
    return response.data
  } catch (error) {
    console.error('Failed to submit feedback:', error)
    return { success: false, message: 'Failed to submit feedback' }
  }
}

export const getFeedbackStats = async () => {
  try {
    const response = await api.get('/feedback/stats')
    return response.data
  } catch (error) {
    console.error('Failed to get feedback stats:', error)
    return { total_feedback: 0, enhancement_types: {}, average_rating: 0 }
  }
}

export default api
