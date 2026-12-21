import { formatINR } from '../../data/marketplaceData';
import { HeartIcon, MapPinIcon, MessageIcon, ShieldIcon } from './Icons';

export default function ListingDetailsScreen({
  listing,
  isSaved,
  onToggleSave,
  onContactSeller,
  onBuyNow,
}) {
  if (!listing) {
    return (
      <div className="ah-empty-box">
        <h3>No listing selected</h3>
        <p>Select an animal or product from Home or Search to view details.</p>
      </div>
    );
  }

  return (
    <>
      <div className="ah-page-intro">
        <h1>{listing.title}</h1>
        <p>Detailed animal/product information</p>
      </div>

      <section className="ah-detail-hero">
        <div className="ah-detail-hero__emoji" aria-hidden="true">
          {listing.emoji}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
          {listing.verified && (
            <span className="ah-badge ah-badge--green">
              <ShieldIcon size={12} /> Verified seller
            </span>
          )}
          <span className="ah-badge ah-badge--muted">
            <MapPinIcon size={12} /> {listing.location} • {listing.distanceKm} km
          </span>
        </div>
        <div className="ah-detail-hero__price">{formatINR(listing.price)}</div>
        <span style={{ fontSize: 12, color: '#404a45', fontWeight: 600 }}>
          {listing.availability}
        </span>
      </section>

      <section className="ah-card">
        <h2>{listing.kind === 'product' ? 'Product summary' : 'Animal summary'}</h2>
        <div className="ah-kv-row">
          <span>Seller</span>
          <span>{listing.sellerName}</span>
        </div>
        <div className="ah-kv-row">
          <span>Location • Distance</span>
          <span>
            {listing.location} • {listing.distanceKm} km
          </span>
        </div>
        <div className="ah-kv-row">
          <span>Category</span>
          <span>{listing.subcategory || listing.category}</span>
        </div>
      </section>

      <section className="ah-card">
        <h2>Details</h2>
        <p>{listing.description}</p>
        <div className="ah-divider-line" />
        {listing.kind === 'product' ? (
          <div className="ah-kv-row">
            <span>Pack / quantity</span>
            <span>{listing.quantity || 'Standard pack'}</span>
          </div>
        ) : (
          <>
            <div className="ah-kv-row">
              <span>Breed</span>
              <span>{listing.breed || 'Local breed'}</span>
            </div>
            <div className="ah-kv-row">
              <span>Age / gender</span>
              <span>
                {listing.age || 'N/A'} • {listing.gender || 'N/A'}
              </span>
            </div>
          </>
        )}
        <div className="ah-kv-row">
          <span>Condition</span>
          <span>{listing.condition}</span>
        </div>
        <div className="ah-kv-row">
          <span>Health / product info</span>
          <span>{listing.healthInfo}</span>
        </div>
      </section>

      <section className="ah-card">
        <h2>Actions</h2>
        <div className="ah-btn-row">
          <button
            type="button"
            className={`ah-btn ${isSaved ? 'ah-btn--secondary' : 'ah-btn--outline'}`}
            onClick={() => onToggleSave(listing.id)}
          >
            <HeartIcon size={17} filled={isSaved} />
            {isSaved ? 'Saved' : 'Save listing'}
          </button>
          <button
            type="button"
            className="ah-btn ah-btn--outline"
            onClick={() => onContactSeller(listing)}
          >
            <MessageIcon size={17} />
            Contact seller
          </button>
        </div>
        <button
          type="button"
          className="ah-btn ah-btn--primary"
          onClick={() => onBuyNow(listing)}
        >
          Buy / Make offer • {formatINR(listing.price)}
        </button>
      </section>
    </>
  );
}
