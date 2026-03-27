import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { getListing, reset } from '../features/listings/listingSlice'
import { createMatch, reset as matchReset } from '../features/matches/matchSlice'
import Spinner from '../components/Spinner'

function ListingDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { listing, isLoading, isError, message } = useSelector((state) => state.listings)
  const {
    isLoading: matchLoading,
    isError: matchError,
    isSuccess: matchSuccess,
    message: matchMessage,
  } = useSelector((state) => state.matches)
  const { user } = useSelector((state) => state.auth)

  useEffect(() => {
    if (isError) toast.error(message)
    dispatch(getListing(id))
    return () => dispatch(reset())
  }, [id, isError, message, dispatch])

  useEffect(() => {
    if (matchError) toast.error(matchMessage)
    if (matchSuccess) toast.success('Swap request sent!')
    dispatch(matchReset())
  }, [matchError, matchSuccess, matchMessage, dispatch])

  const onRequestSwap = () => {
    if (!user) {
      navigate('/login')
      return
    }
    dispatch(createMatch({ listing: id }))
  }

  if (isLoading || !listing) return <Spinner />

  const isOwner = user && listing.user && user._id === listing.user._id

  return (
    <div className="detail-card">
      <h1>{listing.skillOffered}</h1>

      <div className="detail-row">
        <span className="detail-label">Wants to learn</span>
        <strong>{listing.skillWanted}</strong>
      </div>
      <div className="detail-row">
        <span className="detail-label">Category</span>
        <span className="badge badge-gray">{listing.category}</span>
      </div>
      <div className="detail-row">
        <span className="detail-label">Level</span>
        <span className="badge">{listing.experienceLevel}</span>
      </div>
      <div className="detail-row">
        <span className="detail-label">Status</span>
        <span className={`badge ${listing.status === 'open' ? 'badge-success' : 'badge-gray'}`}>
          {listing.status}
        </span>
      </div>
      {listing.user && (
        <div className="detail-row">
          <span className="detail-label">Posted by</span>
          <span>{listing.user.name}</span>
        </div>
      )}

      {listing.description && (
        <div className="description-block">{listing.description}</div>
      )}

      <div className="detail-actions">
        {isOwner ? (
          <p className="text-muted"><em>This is your listing.</em></p>
        ) : (
          listing.status === 'open' && (
            <button
              className="btn btn-primary"
              onClick={onRequestSwap}
              disabled={matchLoading}
            >
              {matchLoading ? 'Sending...' : 'Request Swap'}
            </button>
          )
        )}
      </div>
    </div>
  )
}

export default ListingDetail
