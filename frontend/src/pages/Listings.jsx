import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { getListings, reset } from '../features/listings/listingSlice'
import ListingCard from '../components/ListingCard'
import Spinner from '../components/Spinner'

function Listings() {
  const [filters, setFilters] = useState({ skill: '', category: '', level: '' })
  const dispatch = useDispatch()
  const { listings, isLoading, isError, message } = useSelector((state) => state.listings)

  useEffect(() => {
    if (isError) toast.error(message)
    dispatch(getListings())
    return () => dispatch(reset())
  }, [isError, message, dispatch])

  const onChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const onFilter = (e) => {
    e.preventDefault()
    const params = {}
    if (filters.skill) params.skill = filters.skill
    if (filters.category) params.category = filters.category
    if (filters.level) params.level = filters.level
    dispatch(getListings(params))
  }

  const onReset = () => {
    setFilters({ skill: '', category: '', level: '' })
    dispatch(getListings())
  }

  if (isLoading) return <Spinner />

  return (
    <div>
      <div className="page-header">
        <h1>Browse Listings</h1>
        <Link to="/listings/create" className="btn btn-primary">+ Create Listing</Link>
      </div>

      <form className="filter-bar" onSubmit={onFilter}>
        <input
          type="text"
          name="skill"
          value={filters.skill}
          onChange={onChange}
          placeholder="Search by skill..."
        />
        <input
          type="text"
          name="category"
          value={filters.category}
          onChange={onChange}
          placeholder="Category..."
        />
        <select name="level" value={filters.level} onChange={onChange}>
          <option value="">All levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
        <div className="filter-actions">
          <button type="submit" className="btn btn-primary">Search</button>
          <button type="button" className="btn btn-secondary" onClick={onReset}>Reset</button>
        </div>
      </form>

      {listings.length === 0 ? (
        <p className="empty-state">No listings found.</p>
      ) : (
        <div className="listings-grid">
          {listings.map((listing) => (
            <ListingCard key={listing._id} listing={listing} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Listings
