import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { createReview, reset } from '../features/reviews/reviewSlice'

function ReviewForm({ matchId, onSuccess }) {
  const [formData, setFormData] = useState({ rating: 5, comment: '' })
  const dispatch = useDispatch()
  const { isLoading, isError, isSuccess, message } = useSelector((state) => state.reviews)

  useEffect(() => {
    if (isError) toast.error(message)
    if (isSuccess) {
      toast.success('Review submitted!')
      if (onSuccess) onSuccess()
    }
    dispatch(reset())
  }, [isError, isSuccess, message, dispatch, onSuccess])

  const onChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    dispatch(
      createReview({
        match: matchId,
        rating: Number(formData.rating),
        comment: formData.comment,
      })
    )
  }

  return (
    <form className="review-form" onSubmit={onSubmit}>
      <div className="form-group">
        <label htmlFor={`rating-${matchId}`}>Rating</label>
        <select
          id={`rating-${matchId}`}
          name="rating"
          value={formData.rating}
          onChange={onChange}
        >
          <option value={5}>5 — Excellent</option>
          <option value={4}>4 — Good</option>
          <option value={3}>3 — Average</option>
          <option value={2}>2 — Below Average</option>
          <option value={1}>1 — Poor</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor={`comment-${matchId}`}>Comment</label>
        <textarea
          id={`comment-${matchId}`}
          name="comment"
          value={formData.comment}
          onChange={onChange}
          placeholder="Share your experience..."
        />
      </div>
      <button type="submit" className="btn btn-primary" disabled={isLoading}>
        {isLoading ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  )
}

export default ReviewForm
