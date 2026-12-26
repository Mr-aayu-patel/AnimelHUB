import { MapPinIcon, ShieldIcon } from '../shared/Icons';
import { formatINR } from '../../../data/marketplaceData';

export default function ListingGallery({ listing, activePhotoIdx, onSelectPhoto }) {
  const photos = listing.imageUrls || [];
  const activePhoto = photos[activePhotoIdx] || photos[0] || null;

  return (
    <section className="ah-detail-hero">
      {activePhoto ? (
        <>
          <img
            className="ah-detail-hero__photo"
            src={activePhoto}
            alt={listing.title}
          />
          {photos.length > 1 && (
            <div className="ah-gallery-strip" role="group" aria-label="Listing photos">
              {photos.map((url, index) => (
                <button
                  key={url}
                  type="button"
                  className={`ah-gallery-thumb ${index === activePhotoIdx ? 'ah-gallery-thumb--active' : ''}`}
                  onClick={() => onSelectPhoto(index)}
                  aria-label={`View photo ${index + 1}`}
                >
                  <img src={url} alt="" />
                </button>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="ah-detail-hero__emoji" aria-hidden="true">
          {listing.emoji}
        </div>
      )}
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
  );
}
