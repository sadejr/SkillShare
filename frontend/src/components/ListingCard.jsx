import { useState } from 'react'
import { Link } from 'react-router-dom'
import UserPreviewModal from './UserPreviewModal'

function ListingCard({ listing }) {
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="listing-card">
      <h3>{listing.skillOffered}</h3>
      <p className="swap-label">
        Wants: <strong>{listing.skillWanted}</strong>
      </p>
      {listing.description && (
        <p className="description">{listing.description}</p>
      )}
      <div className="meta">
        {listing.category && <span className="badge badge-gray">{listing.category}</span>}
        {listing.experienceLevel && (
          <span className="badge">{listing.experienceLevel}</span>
        )}
      </div>
      {listing.user && (
        <p className="by">
          by{' '}
          <button className="user-link" onClick={() => setShowModal(true)}>
            {listing.user.name}
          </button>
        </p>
      )}
      <Link to={`/listings/${listing._id}`} className="card-link">
        View Details →
      </Link>

      {showModal && listing.user && (
        <UserPreviewModal
          userId={listing.user._id}
          userName={listing.user.name}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}

export default ListingCard
