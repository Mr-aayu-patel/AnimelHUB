import { formatINR } from '../../../data/marketplaceData';
import { ListingThumb, StatusBadge } from '../shared';

function listingStatusMeta(status) {
  if (status === 'active') return { variant: 'green', label: 'Active' };
  if (status === 'paused') return { variant: 'warn', label: 'Paused' };
  return { variant: 'muted', label: 'Sold' };
}

export default function MyListingCard({
  listing,
  onEdit,
  onUpdateStatus,
  onDelete,
}) {
  const statusMeta = listingStatusMeta(listing.status);

  return (
    <article className="ah-card">
      <div className="ah-card__header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <ListingThumb
            imageUrl={listing.imageUrls?.[0]}
            alt={listing.title}
            emoji={listing.emoji}
            size={52}
            fontSize={26}
          />
          <div>
            <h3>{listing.title}</h3>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#1f7333' }}>
              {formatINR(listing.price)}
            </span>
          </div>
        </div>
        <StatusBadge variant={statusMeta.variant}>{statusMeta.label}</StatusBadge>
      </div>

      <div className="ah-action-grid">
        <button
          type="button"
          className="ah-btn ah-btn--outline ah-btn--sm"
          onClick={() => onEdit(listing)}
        >
          Edit
        </button>
        <button
          type="button"
          className="ah-btn ah-btn--outline ah-btn--sm"
          onClick={() =>
            onUpdateStatus(
              listing.id,
              listing.status === 'paused' ? 'active' : 'paused',
            )
          }
          disabled={listing.status === 'sold'}
        >
          {listing.status === 'paused' ? 'Resume' : 'Pause'}
        </button>
        <button
          type="button"
          className="ah-btn ah-btn--secondary ah-btn--sm"
          onClick={() => onUpdateStatus(listing.id, 'sold')}
          disabled={listing.status === 'sold'}
        >
          Mark as sold
        </button>
        <button
          type="button"
          className="ah-btn ah-btn--danger ah-btn--sm"
          onClick={() => onDelete(listing.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
