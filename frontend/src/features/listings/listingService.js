import axios from 'axios'

const API_URL = '/api/listings'

const getConfig = () => {
  const user = JSON.parse(localStorage.getItem('user'))
  return { headers: { Authorization: `Bearer ${user?.token}` } }
}

const getListings = async (params = {}) => {
  const response = await axios.get(API_URL, { params })
  return response.data
}

const getListing = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`)
  return response.data
}

const getMyListings = async () => {
  const response = await axios.get(`${API_URL}/mine`, getConfig())
  return response.data
}

const createListing = async (listingData) => {
  const response = await axios.post(API_URL, listingData, getConfig())
  return response.data
}

const deleteListing = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`, getConfig())
  return response.data
}

const listingService = { getListings, getListing, getMyListings, createListing, deleteListing }
export default listingService
