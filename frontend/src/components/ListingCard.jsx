import { Link } from 'react-router-dom'

function ListingCard({ listing }) {
  return (
    <div className="listing-card">
      <h3>{listing.skillOffered}</h3>
      <p>Wants: <strong>{listing.skillWanted}</strong></p>
      <p>{listing.description}</p>
      <div>
        <span>{listing.category}</span>
        <span> · {listing.experienceLevel}</span>
      </div>
      {listing.user && <p>By: {listing.user.name}</p>}
      <Link to={`/listings/${listing._id}`}>View Details →</Link>
    </div>
  )
}

export default ListingCard
