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
  if (error) return <p className="text-muted">{error}</p>

  return (
    <div className="profile-layout">
      <div className="profile-header">
        <h1 className="profile-name">{profileUser.name}</h1>
        {profileUser.bio && <p className="profile-bio">{profileUser.bio}</p>}
        {profileUser.reviewCount > 0 ? (
          <div className="profile-rating">
            <span className="stars">{'★'.repeat(Math.round(profileUser.rating))}{'☆'.repeat(5 - Math.round(profileUser.rating))}</span>
            <span>
              {profileUser.rating.toFixed(1)} / 5 &mdash; {profileUser.reviewCount} review{profileUser.reviewCount !== 1 ? 's' : ''}
            </span>
          </div>
        ) : (
          <p className="text-muted mt-1">No reviews yet</p>
        )}
      </div>

      {(profileUser.skillsOffered?.length > 0 || profileUser.skillsWanted?.length > 0) && (
        <div className="skills-panel">
          {profileUser.skillsOffered?.length > 0 && (
            <div>
              <h3>Skills Offered</h3>
              <ul className="skills-list">
                {profileUser.skillsOffered.map((skill, i) => (
                  <li key={i} className="badge">{skill}</li>
                ))}
              </ul>
            </div>
          )}
          {profileUser.skillsWanted?.length > 0 && (
            <div>
              <h3>Skills Wanted</h3>
              <ul className="skills-list">
                {profileUser.skillsWanted.map((skill, i) => (
                  <li key={i} className="badge badge-gray">{skill}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="reviews-section">
        <h2>Reviews ({reviews.length})</h2>
        {reviews.length === 0 ? (
          <p className="empty-state">No reviews yet.</p>
        ) : (
          reviews.map((review) => (
            <div className="review-card" key={review._id}>
              <div className="review-header">
                <strong>{review.reviewer?.name}</strong>
                <span className="stars">
                  {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                </span>
              </div>
              {review.comment && (
                <p className="review-comment">{review.comment}</p>
              )}
              <p className="review-date">
                {new Date(review.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Profile
