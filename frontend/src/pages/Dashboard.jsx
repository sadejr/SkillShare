import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { getMyListings, deleteListing, reset } from '../features/listings/listingSlice'
import {
  getMatches,
  updateMatch,
  completeMatch,
  reset as matchReset,
} from '../features/matches/matchSlice'
import { getMyReviews } from '../features/reviews/reviewSlice'
import ReviewForm from '../components/ReviewForm'
import MessageThread from '../components/MessageThread'
import Spinner from '../components/Spinner'

function Dashboard() {
  const [reviewingMatchId, setReviewingMatchId] = useState(null)
  const [messagingMatchId, setMessagingMatchId] = useState(null)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const {
    myListings,
    isLoading: listLoading,
    isError: listError,
    message: listMessage,
  } = useSelector((state) => state.listings)
  const {
    matches,
    isLoading: matchLoading,
    isError: matchError,
    message: matchMessage,
  } = useSelector((state) => state.matches)
  const { myReviews } = useSelector((state) => state.reviews)

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    if (listError) toast.error(listMessage)
    if (matchError) toast.error(matchMessage)
    dispatch(getMyListings())
    dispatch(getMatches())
    dispatch(getMyReviews())
    return () => {
      dispatch(reset())
      dispatch(matchReset())
    }
  }, [user, listError, matchError, listMessage, matchMessage, navigate, dispatch])

  const onDelete = (id) => {
    if (window.confirm('Delete this listing?')) {
      dispatch(deleteListing(id))
    }
  }

  const onUpdateMatch = async (id, status) => {
    try {
      await dispatch(updateMatch({ id, status })).unwrap()
      dispatch(getMatches())
      dispatch(getMyListings())
    } catch (err) {
      toast.error(err)
    }
  }

  const onCompleteMatch = async (id) => {
    if (window.confirm('Mark this swap as completed?')) {
      try {
        await dispatch(completeMatch(id)).unwrap()
        dispatch(getMatches())
        dispatch(getMyListings())
      } catch (err) {
        toast.error(err)
      }
    }
  }

  if (listLoading || matchLoading) return <Spinner />

  const incomingRequests = matches.filter(
    (m) => m.owner && m.owner._id === user?._id && m.status === 'pending'
  )
  const outgoingRequests = matches.filter(
    (m) => m.requester && m.requester._id === user?._id && m.status === 'pending'
  )
  const acceptedMatches = matches.filter((m) => m.status === 'accepted')
  const completedMatches = matches.filter((m) => m.status === 'completed')
  const reviewedMatchIds = new Set(myReviews.map((r) => r.match))

  return (
    <div>
      <div className="dashboard-header">
        <h1>Welcome, {user?.name}</h1>
        <p>Manage your listings and skill swaps</p>
      </div>

      {/* My Listings */}
      <section className="dashboard-section">
        <div className="section-header">
          <h2>My Listings</h2>
          <Link to="/listings/create" className="btn btn-primary">+ New Listing</Link>
        </div>
        {myListings.length === 0 ? (
          <p className="empty-state">You have no listings yet.</p>
        ) : (
          myListings.map((listing) => (
            <div className="listing-item" key={listing._id}>
              <p>
                <strong>{listing.skillOffered}</strong>
                {' ↔ '}
                {listing.skillWanted}
                {' '}
                <span className={`badge ${listing.status === 'open' ? 'badge-success' : 'badge-gray'}`}>
                  {listing.status}
                </span>
              </p>
              <div className="item-actions">
                <Link to={`/listings/${listing._id}`} className="btn btn-secondary">View</Link>
                <button className="btn btn-danger" onClick={() => onDelete(listing._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </section>

      {/* Incoming Requests */}
      <section className="dashboard-section">
        <div className="section-header">
          <h2>Incoming Swap Requests</h2>
        </div>
        {incomingRequests.length === 0 ? (
          <p className="empty-state">No pending requests.</p>
        ) : (
          incomingRequests.map((match) => (
            <div className="match-card" key={match._id}>
              <div>
                <p>
                  From <strong>{match.requester?.name}</strong> for{' '}
                  <em>{match.listing?.skillOffered}</em>
                </p>
                {match.message && (
                  <p className="match-message">"{match.message}"</p>
                )}
              </div>
              <div className="item-actions">
                <button
                  className="btn btn-success"
                  onClick={() => onUpdateMatch(match._id, 'accepted')}
                >
                  Accept
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => onUpdateMatch(match._id, 'declined')}
                >
                  Decline
                </button>
              </div>
            </div>
          ))
        )}
      </section>

      {/* My Pending Requests */}
      <section className="dashboard-section">
        <div className="section-header">
          <h2>My Pending Requests</h2>
        </div>
        {outgoingRequests.length === 0 ? (
          <p className="empty-state">You haven't sent any pending requests.</p>
        ) : (
          outgoingRequests.map((match) => (
            <div className="match-card" key={match._id}>
              <p>
                <em>{match.listing?.skillOffered}</em>
                {' (by '}
                {match.owner?.name}
                {') — '}
                <span className="badge badge-gray">{match.status}</span>
              </p>
            </div>
          ))
        )}
      </section>

      {/* Active Swaps */}
      <section className="dashboard-section">
        <div className="section-header">
          <h2>Active Swaps</h2>
        </div>
        {acceptedMatches.length === 0 ? (
          <p className="empty-state">No active swaps.</p>
        ) : (
          acceptedMatches.map((match) => (
            <div key={match._id}>
              <div className="match-card">
                <p>
                  <em>{match.listing?.skillOffered}</em>
                  {' — with '}
                  <strong>
                    {match.owner?._id === user?._id ? match.requester?.name : match.owner?.name}
                  </strong>
                </p>
                <div className="item-actions">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setMessagingMatchId(
                      messagingMatchId === match._id ? null : match._id
                    )}
                  >
                    {messagingMatchId === match._id ? 'Close Chat' : 'Messages'}
                  </button>
                  <button
                    className="btn btn-success"
                    onClick={() => onCompleteMatch(match._id)}
                  >
                    Mark as Completed
                  </button>
                </div>
              </div>
              {messagingMatchId === match._id && (
                <MessageThread matchId={match._id} currentUserId={user._id} />
              )}
            </div>
          ))
        )}
      </section>

      {/* Completed Swaps */}
      <section className="dashboard-section">
        <div className="section-header">
          <h2>Completed Swaps</h2>
        </div>
        {completedMatches.length === 0 ? (
          <p className="empty-state">No completed swaps yet.</p>
        ) : (
          completedMatches.map((match) => (
            <div key={match._id}>
              <div className="match-card">
                <p>
                  <em>{match.listing?.skillOffered}</em>
                  {' — with '}
                  <strong>
                    {match.owner?._id === user?._id ? match.requester?.name : match.owner?.name}
                  </strong>
                </p>
                {!reviewedMatchIds.has(match._id) && reviewingMatchId !== match._id && (
                  <button
                    className="btn btn-secondary"
                    onClick={() => setReviewingMatchId(match._id)}
                  >
                    Leave Review
                  </button>
                )}
                {reviewedMatchIds.has(match._id) && (
                  <span className="badge badge-success">Reviewed</span>
                )}
              </div>
              {reviewingMatchId === match._id && (
                <ReviewForm
                  matchId={match._id}
                  onSuccess={() => {
                    setReviewingMatchId(null)
                    dispatch(getMyReviews())
                  }}
                />
              )}
            </div>
          ))
        )}
      </section>
    </div>
  )
}

export default Dashboard
