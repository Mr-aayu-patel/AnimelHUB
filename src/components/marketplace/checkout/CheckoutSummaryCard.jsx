import { formatINR } from '../../../data/marketplaceData';
import { FeedbackBanner, ListingThumb } from '../shared';

export default function CheckoutSummaryCard({
  listing,
  quantity,
  fulfillment,
  subtotal,
  deliveryFee,
  total,
  error,
  onQuantityChange,
}) {
  return (
    <aside className="ah-checkout-summary">
      <section className="ah-card">
        <h2>Order summary</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <ListingThumb
            imageUrl={listing.imageUrls?.[0]}
            alt={listing.title}
            emoji={listing.emoji}
            size={56}
            fontSize={26}
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            <strong style={{ display: 'block', fontSize: 14 }}>{listing.title}</strong>
            <span style={{ fontSize: 12, color: '#616b63' }}>{listing.sellerName}</span>
          </div>
          <div className="ah-stepper" aria-label="Quantity">
            <button
              type="button"
              onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span style={{ fontSize: 13, fontWeight: 700 }}>{quantity}</span>
            <button
              type="button"
              onClick={() => onQuantityChange(quantity + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>
        <div className="ah-divider-line" />
        <div className="ah-kv-row">
          <span>Item price × {quantity}</span>
          <span>{formatINR(subtotal)}</span>
        </div>
        <div className="ah-kv-row">
          <span>{fulfillment === 'Delivery' ? 'Local delivery fee' : 'Pickup'}</span>
          <span>{deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}</span>
        </div>
        <div className="ah-divider-line" />
        <div className="ah-kv-row" style={{ fontSize: 15 }}>
          <strong>Total amount</strong>
          <span style={{ color: '#1f7333', fontSize: 18 }}>{formatINR(total)}</span>
        </div>
        <FeedbackBanner message={error} />
        <button type="submit" className="ah-btn ah-btn--primary">
          Place order • {formatINR(total)}
        </button>
      </section>
    </aside>
  );
}
