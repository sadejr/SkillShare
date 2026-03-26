import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import Spinner from '../components/Spinner'

function Profile() {
  const { id } = useParams()
  const [profileUser, setProfileUser] = useState(null)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, reviewsRes] = await Promise.all([
          axios.get(`/api/users/${id}`),
          axios.get(`/api/reviews/${id}`),
        ])
        setProfileUser(userRes.data)
        setReviews(reviewsRes.data)
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load profile')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [id])

  if (loading) return <Spinner />
  if (error) return <p>{error}</p>

  return (
    <div>
      <h1>{profileUser.name}</h1>
      {profileUser.bio && <p>{profileUser.bio}</p>}
      <p>
        Rating:{' '}
        {profileUser.reviewCount > 0
          ? `${profileUser.rating} / 5 (${profileUser.reviewCount} review${profileUser.reviewCount !== 1 ? 's' : ''})`
          : 'No reviews yet'}
      </p>

      {profileUser.skillsOffered?.length > 0 && (
        <div>
          <h3>Skills Offered</h3>
          <ul>
            {profileUser.skillsOffered.map((skill, i) => (
              <li key={i}>{skill}</li>
            ))}
          </ul>
        </div>
      )}

      {profileUser.skillsWanted?.length > 0 && (
        <div>
          <h3>Skills Wanted</h3>
          <ul>
            {profileUser.skillsWanted.map((skill, i) => (
              <li key={i}>{skill}</li>
            ))}
          </ul>
        </div>
      )}

      <h2>Reviews ({reviews.length})</h2>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        reviews.map((review) => (
          <div key={review._id}>
            <div>
              <strong>{review.reviewer?.name}</strong>
              {' — '}
              {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
            </div>
            {review.comment && <p>{review.comment}</p>}
            <small>{new Date(review.createdAt).toLocaleDateString()}</small>
          </div>
        ))
      )}
    </div>
  )
}

export default Profile
