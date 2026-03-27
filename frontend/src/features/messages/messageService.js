import axios from 'axios'

const API_URL = '/api/messages'

const getConfig = () => {
  const user = JSON.parse(localStorage.getItem('user'))
  return { headers: { Authorization: `Bearer ${user?.token}` } }
}

const getMessages = async (matchId) => {
  const response = await axios.get(`${API_URL}/${matchId}`, getConfig())
  return response.data
}

const sendMessage = async (data) => {
  const response = await axios.post(API_URL, data, getConfig())
  return response.data
}

const messageService = { getMessages, sendMessage }
export default messageService
