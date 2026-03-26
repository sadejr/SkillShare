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
    <div>
      <h1>{listing.skillOffered}</h1>
      <p>Wants to learn: <strong>{listing.skillWanted}</strong></p>
      <p>{listing.description}</p>
      <p>Category: {listing.category}</p>
      <p>Level: {listing.experienceLevel}</p>
      <p>Status: {listing.status}</p>
      {listing.user && <p>Posted by: {listing.user.name}</p>}
      {isOwner ? (
        <p><em>This is your listing.</em></p>
      ) : (
        listing.status === 'open' && (
          <button onClick={onRequestSwap} disabled={matchLoading}>
            {matchLoading ? 'Sending...' : 'Request Swap'}
          </button>
        )
      )}
    </div>
  )
}

export default ListingDetail
