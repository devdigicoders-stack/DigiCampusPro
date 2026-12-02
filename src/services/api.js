// Base API Service Configuration
const isLocalHost = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
const envUrl = import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL
const isEnvLocal = !envUrl || envUrl.includes('localhost') || envUrl.includes('127.0.0.1')
const API_BASE_URL = isLocalHost
  ? (envUrl || 'http://localhost:5003/api')
  : (!isEnvLocal ? envUrl : 'https://collegeerp.thedigicoders.com/api')

export const submitContactInquiry = async (data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    return await response.json()
  } catch (error) {
    console.error('Inquiry Submission Error:', error)
    throw error
  }
}
