import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import axios from 'axios'

function UserPreviewModal({ userId, userName, onClose }) {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios
      .get(`/api/reviews/${userId}`)
      .then((res) => setReviews(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [userId])

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{userName}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="modal-body">
          {loading ? (
            <div className="spinner modal-spinner" />
          ) : reviews.length === 0 ? (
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
    </div>,
    document.body
  )
}

export default UserPreviewModal
