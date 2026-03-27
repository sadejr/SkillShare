import axios from 'axios'

const API_URL = '/api/reviews'

const getConfig = () => {
  const user = JSON.parse(localStorage.getItem('user'))
  return { headers: { Authorization: `Bearer ${user?.token}` } }
}

const createReview = async (reviewData) => {
  const response = await axios.post(API_URL, reviewData, getConfig())
  return response.data
}

const getUserReviews = async (userId) => {
  const response = await axios.get(`${API_URL}/${userId}`)
  return response.data
}

const getMyReviews = async () => {
  const response = await axios.get(`${API_URL}/mine`, getConfig())
  return response.data
}

const reviewService = { createReview, getUserReviews, getMyReviews }
export default reviewService
