import { formatINR } from '../../../data/marketplaceData';
import { ListingThumb } from '../shared';

export default function SellPreviewCard({ form, previewUrl }) {
  return (
    <section className="ah-card" aria-label="Listing preview">
      <span className="ah-badge ah-badge--green" style={{ width: 'fit-content' }}>
        Preview listing
      </span>
      <div className="ah-listing-card" style={{ padding: 0, boxShadow: 'none', border: 0 }}>
        <ListingThumb
          imageUrl={previewUrl}
          alt="Listing preview"
          emoji={form.emoji}
        />
        <div className="ah-listing-card__body">
          <span className="ah-listing-card__title">
            {form.title || 'Untitled listing'}
          </span>
          <span className="ah-listing-card__meta">
            {form.location || 'Location pending'} • {form.condition}
          </span>
          <span className="ah-listing-card__price">
            {form.price ? formatINR(form.price) : '₹0'}
          </span>
        </div>
      </div>
    </section>
  );
}
