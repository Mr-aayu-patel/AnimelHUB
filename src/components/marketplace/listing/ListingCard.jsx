import { formatINR } from '../../../data/marketplaceData';
import { HeartIcon, ShieldIcon } from '../shared/Icons';
import { ListingThumb, StatusBadge } from '../shared';

export default function ListingCard({
  listing,
  isSaved = false,
  showDistance = false,
  onOpen,
  onToggleSave,
}) {
  const statusBadge =
    listing.status && listing.status !== 'active'
      ? listing.status === 'paused'
        ? 'Paused'
        : 'Sold'
      : null;

  return (
    <article className="ah-listing-card">
      <button
        type="button"
        className="ah-listing-card__main"
        onClick={() => onOpen(listing)}
      >
        <ListingThumb
          imageUrl={listing.imageUrls?.[0]}
          alt={listing.title}
          emoji={listing.emoji}
          ariaHidden
        />
        <div className="ah-listing-card__body">
          <div className="ah-listing-card__title-row">
            <span className="ah-listing-card__title">{listing.title}</span>
            {statusBadge && (
              <StatusBadge variant={listing.status === 'sold' ? 'muted' : 'warn'}>
                {statusBadge}
              </StatusBadge>
            )}
          </div>
          <span className="ah-listing-card__meta">
            {listing.subtitle}
            {showDistance ? ` • ${listing.distanceKm} km` : ''}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="ah-listing-card__price">{formatINR(listing.price)}</span>
            {listing.verified && (
              <StatusBadge variant="green">
                <ShieldIcon size={12} /> Verified
              </StatusBadge>
            )}
          </div>
        </div>
      </button>

      {onToggleSave && (
        <button
          type="button"
          className={`ah-save-btn ${isSaved ? 'ah-save-btn--saved' : ''}`}
          aria-label={isSaved ? `Remove ${listing.title} from saved` : `Save ${listing.title}`}
          onClick={() => onToggleSave(listing.id)}
        >
          <HeartIcon size={17} filled={isSaved} />
        </button>
      )}
    </article>
  );
}
