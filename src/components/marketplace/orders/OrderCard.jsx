import { formatINR } from '../../../data/marketplaceData';
import { ListingThumb, StatusBadge } from '../shared';

function badgeVariant(status) {
  if (status === 'Confirmed' || status === 'Completed' || status === 'Accepted') {
    return 'green';
  }
  if (status === 'Cancelled') return 'danger';
  return 'warn';
}

export default function OrderCard({
  order,
  mode,
  onUpdateOrderStatus,
  onOpenSupport,
}) {
  return (
    <article className="ah-card">
      <div className="ah-card__header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ListingThumb emoji={order.emoji} size={46} fontSize={22} ariaHidden />
          <div>
            <h3>Order #{order.id}</h3>
            <span style={{ fontSize: 12, color: '#616b63' }}>
              {order.title} × {order.quantity}
            </span>
          </div>
        </div>
        <StatusBadge variant={badgeVariant(order.status)}>
          {order.status}
        </StatusBadge>
      </div>

      <div className="ah-kv-row">
        <span>{mode === 'seller' ? 'Fulfillment' : 'Seller'}</span>
        <span>{mode === 'seller' ? order.fulfillment : order.counterparty}</span>
      </div>
      <div className="ah-kv-row">
        <span>Total ({order.paymentMethod})</span>
        <span style={{ color: '#1f7333' }}>{formatINR(order.total)}</span>
      </div>
      <div className="ah-kv-row">
        <span>Location</span>
        <span>{order.address}</span>
      </div>

      {order.group === 'active' && mode === 'seller' && (
        <div className="ah-btn-row">
          {order.status === 'Awaiting seller' ? (
            <button
              type="button"
              className="ah-btn ah-btn--primary ah-btn--sm"
              onClick={() => onUpdateOrderStatus(order.id, 'Accepted', 'active')}
            >
              Accept order
            </button>
          ) : (
            <button
              type="button"
              className="ah-btn ah-btn--primary ah-btn--sm"
              onClick={() => onUpdateOrderStatus(order.id, 'Completed', 'past')}
            >
              Mark completed
            </button>
          )}
          <button
            type="button"
            className="ah-btn ah-btn--outline ah-btn--sm"
            onClick={() => onUpdateOrderStatus(order.id, 'Ready for pickup', 'active')}
          >
            Ready for pickup
          </button>
        </div>
      )}

      {order.group === 'active' && mode === 'buyer' && (
        <div className="ah-btn-row">
          <button
            type="button"
            className="ah-btn ah-btn--secondary ah-btn--sm"
            onClick={() => onOpenSupport(order)}
          >
            Message seller
          </button>
          <button
            type="button"
            className="ah-btn ah-btn--danger ah-btn--sm"
            onClick={() => onUpdateOrderStatus(order.id, 'Cancelled', 'past')}
          >
            Cancel order
          </button>
        </div>
      )}
    </article>
  );
}
