import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { createListing, reset } from '../features/listings/listingSlice'
import Spinner from '../components/Spinner'

function CreateListing() {
  const [formData, setFormData] = useState({
    skillOffered: '',
    skillWanted: '',
    description: '',
    category: '',
    experienceLevel: 'beginner',
  })
  const [submitted, setSubmitted] = useState(false)

  const { skillOffered, skillWanted, description, category, experienceLevel } = formData

  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { isLoading, isError, isSuccess, message } = useSelector((state) => state.listings)

  useEffect(() => {
    if (isError) toast.error(message)
    if (isSuccess && submitted) navigate('/listings')
    return () => dispatch(reset())
  }, [isError, isSuccess, submitted, message, navigate, dispatch])

  const onChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    dispatch(createListing(formData))
  }

  if (isLoading) return <Spinner />

  return (
    <div className="form-card form-wide">
      <h1>Create Listing</h1>
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="skillOffered">Skill Offered</label>
          <input
            type="text"
            id="skillOffered"
            name="skillOffered"
            value={skillOffered}
            onChange={onChange}
            placeholder="What skill can you offer?"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="skillWanted">Skill Wanted</label>
          <input
            type="text"
            id="skillWanted"
            name="skillWanted"
            value={skillWanted}
            onChange={onChange}
            placeholder="What skill do you want to learn?"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={description}
            onChange={onChange}
            placeholder="Describe what you offer and what you're looking for..."
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <input
            type="text"
            id="category"
            name="category"
            value={category}
            onChange={onChange}
            placeholder="e.g. Technology, Music, Languages..."
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="experienceLevel">Experience Level</label>
          <select
            id="experienceLevel"
            name="experienceLevel"
            value={experienceLevel}
            onChange={onChange}
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary" disabled={isLoading || submitted}>
          {isLoading ? 'Creating...' : 'Create Listing'}
        </button>
      </form>
    </div>
  )
}

export default CreateListing
