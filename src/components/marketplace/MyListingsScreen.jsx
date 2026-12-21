import { useState } from 'react';
import { formatINR } from '../../data/marketplaceData';

const STATUS_TABS = [
  { id: 'active', label: 'Active' },
  { id: 'paused', label: 'Paused' },
  { id: 'sold', label: 'Sold' },
];

export default function MyListingsScreen({
  listings,
  onAddNew,
  onEdit,
  onUpdateStatus,
  onDelete,
}) {
  const [statusFilter, setStatusFilter] = useState('active');
  const mine = listings.filter((item) => item.isMine);
  const visible = mine.filter((item) => item.status === statusFilter);

  return (
    <>
      <div className="ah-page-intro">
        <h1>My listings</h1>
        <p>Manage listings you posted</p>
      </div>

      <div className="ah-tabs ah-tabs--three" role="tablist" aria-label="Listing status">
        {STATUS_TABS.map((tab) => {
          const count = mine.filter((item) => item.status === tab.id).length;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={statusFilter === tab.id}
              className={`ah-tab ${statusFilter === tab.id ? 'ah-tab--active' : ''}`}
              onClick={() => setStatusFilter(tab.id)}
            >
              {tab.label} ({count})
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <section className="ah-empty-box">
          <h3>No {statusFilter} listings</h3>
          <p>Post an animal or product to reach nearby verified buyers.</p>
          <button
            type="button"
            className="ah-btn ah-btn--primary ah-btn--sm"
            style={{ width: 'fit-content' }}
            onClick={onAddNew}
          >
            + Add listing
          </button>
        </section>
      ) : (
        <div className="ah-listings">
          {visible.map((listing) => (
            <article key={listing.id} className="ah-card">
              <div className="ah-card__header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div className="ah-listing-card__thumb" style={{ width: 52, height: 52, fontSize: 26 }}>
                    {listing.emoji}
                  </div>
                  <div>
                    <h3>{listing.title}</h3>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#1f7333' }}>
                      {formatINR(listing.price)}
                    </span>
                  </div>
                </div>
                <span
                  className={`ah-badge ${
                    listing.status === 'active'
                      ? 'ah-badge--green'
                      : listing.status === 'paused'
                        ? 'ah-badge--warn'
                        : 'ah-badge--muted'
                  }`}
                >
                  {listing.status === 'active'
                    ? 'Active'
                    : listing.status === 'paused'
                      ? 'Paused'
                      : 'Sold'}
                </span>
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
          ))}
        </div>
      )}
    </>
  );
}
