
import axios from 'axios'
import type { PresentationRequest } from '../types/presentation'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000',
  timeout: 120000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  },
})

export const generatePresentation = async (
  payload: PresentationRequest
): Promise<Blob> => {
  try {
    const response = await api.post(
      '/api/generate',
      payload,
      {
        responseType: 'blob',
      }
    )

    return response.data
  } catch (error) {
    console.error('Presentation generation error:', error)
    throw error
  }
}

export default api
