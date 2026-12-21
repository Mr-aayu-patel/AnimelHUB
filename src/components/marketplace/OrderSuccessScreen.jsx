import { formatINR } from '../../data/marketplaceData';
import { CheckIcon } from './Icons';

export default function OrderSuccessScreen({
  order,
  onTrackOrder,
  onContinueShopping,
}) {
  return (
    <>
      <div className="ah-page-intro">
        <h1>Order confirmed</h1>
        <p>Your order has been placed</p>
      </div>

      <section className="ah-card" style={{ textAlign: 'center', padding: '24px 18px' }}>
        <div className="ah-success-mark" aria-hidden="true">
          <CheckIcon size={30} />
        </div>
        <h2>Order placed successfully</h2>
        <p>
          Order ID: <strong>{order?.id || 'AH1024'}</strong>
        </p>
        {order && (
          <p>
            {order.title} × {order.quantity} • <strong>{formatINR(order.total)}</strong>
          </p>
        )}
        <p>Seller will contact you with next steps.</p>
      </section>

      <section className="ah-card">
        <h2>Next actions</h2>
        <div className="ah-btn-stack">
          <button type="button" className="ah-btn ah-btn--primary" onClick={onTrackOrder}>
            Track order
          </button>
          <button type="button" className="ah-btn ah-btn--outline" onClick={onContinueShopping}>
            Continue shopping
          </button>
        </div>
      </section>
    </>
  );
}
