import axios from 'axios'

const API_URL = '/api/matches'

const getConfig = () => {
  const user = JSON.parse(localStorage.getItem('user'))
  return { headers: { Authorization: `Bearer ${user?.token}` } }
}

const getMatches = async () => {
  const response = await axios.get(API_URL, getConfig())
  return response.data
}

const createMatch = async (matchData) => {
  const response = await axios.post(API_URL, matchData, getConfig())
  return response.data
}

const updateMatch = async ({ id, status }) => {
  const response = await axios.put(`${API_URL}/${id}`, { status }, getConfig())
  return response.data
}

const completeMatch = async (id) => {
  const response = await axios.put(`${API_URL}/${id}/complete`, {}, getConfig())
  return response.data
}

const matchService = { getMatches, createMatch, updateMatch, completeMatch }
export default matchService
