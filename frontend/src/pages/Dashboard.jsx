import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { getMyListings, deleteListing, reset } from '../features/listings/listingSlice'
import { getMatches, updateMatch, reset as matchReset } from '../features/matches/matchSlice'
import Spinner from '../components/Spinner'

function Dashboard() {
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

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    if (listError) toast.error(listMessage)
    if (matchError) toast.error(matchMessage)
    dispatch(getMyListings())
    dispatch(getMatches())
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

  const onUpdateMatch = (id, status) => {
    dispatch(updateMatch({ id, status }))
  }

  if (listLoading || matchLoading) return <Spinner />

  const incomingRequests = matches.filter(
    (m) => m.owner && m.owner._id === user?._id && m.status === 'pending'
  )
  const outgoingRequests = matches.filter(
    (m) => m.requester && m.requester._id === user?._id
  )

  return (
    <div>
      <h1>Welcome, {user?.name}</h1>

      <section>
        <div>
          <h2>My Listings</h2>
          <Link to="/listings/create">+ New Listing</Link>
        </div>
        {myListings.length === 0 ? (
          <p>You have no listings yet.</p>
        ) : (
          myListings.map((listing) => (
            <div key={listing._id}>
              <div>
                <strong>{listing.skillOffered}</strong> ↔ {listing.skillWanted}
                <span> [{listing.status}]</span>
              </div>
              <div>
                <Link to={`/listings/${listing._id}`}>View</Link>
                {' '}
                <button onClick={() => onDelete(listing._id)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </section>

      <section>
        <h2>Incoming Swap Requests</h2>
        {incomingRequests.length === 0 ? (
          <p>No pending requests.</p>
        ) : (
          incomingRequests.map((match) => (
            <div key={match._id}>
              <p>
                From: <strong>{match.requester?.name}</strong> for{' '}
                <em>{match.listing?.skillOffered}</em>
              </p>
              {match.message && <p>Message: {match.message}</p>}
              <button onClick={() => onUpdateMatch(match._id, 'accepted')}>Accept</button>
              {' '}
              <button onClick={() => onUpdateMatch(match._id, 'declined')}>Decline</button>
            </div>
          ))
        )}
      </section>

      <section>
        <h2>My Swap Requests</h2>
        {outgoingRequests.length === 0 ? (
          <p>You haven't sent any requests.</p>
        ) : (
          outgoingRequests.map((match) => (
            <div key={match._id}>
              <p>
                <em>{match.listing?.skillOffered}</em> (by {match.owner?.name}) —{' '}
                Status: <strong>{match.status}</strong>
              </p>
            </div>
          ))
        )}
      </section>
    </div>
  )
}

export default Dashboard
