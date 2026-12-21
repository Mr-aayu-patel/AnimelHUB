import { useState } from 'react';
import { formatINR } from '../../data/marketplaceData';

function badgeClass(status) {
  if (status === 'Confirmed' || status === 'Completed' || status === 'Accepted') {
    return 'ah-badge--green';
  }
  if (status === 'Cancelled') return 'ah-badge--danger';
  return 'ah-badge--warn';
}

export default function OrdersScreen({
  orders,
  mode = 'buyer',
  onUpdateOrderStatus,
  onOpenSupport,
}) {
  const [tab, setTab] = useState('active');
  const activeOrders = orders.filter((order) => order.group === 'active');
  const pastOrders = orders.filter((order) => order.group === 'past');
  const visible = tab === 'active' ? activeOrders : pastOrders;

  return (
    <>
      <div className="ah-page-intro">
        <h1>Orders</h1>
        <p>
          {mode === 'seller'
            ? 'Manage incoming and completed seller orders'
            : 'Track purchases and offers'}
        </p>
      </div>

      <div className="ah-tabs" role="tablist" aria-label="Order groups">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'active'}
          className={`ah-tab ${tab === 'active' ? 'ah-tab--active' : ''}`}
          onClick={() => setTab('active')}
        >
          Active ({activeOrders.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'past'}
          className={`ah-tab ${tab === 'past' ? 'ah-tab--active' : ''}`}
          onClick={() => setTab('past')}
        >
          Past orders ({pastOrders.length})
        </button>
      </div>

      {visible.length === 0 ? (
        <div className="ah-empty-box">
          <h3>No {tab} orders yet</h3>
          <p>
            {tab === 'active'
              ? 'Purchases or offers you place will appear here.'
              : 'Completed and cancelled orders will appear here.'}
          </p>
        </div>
      ) : (
        <div className="ah-listings">
          {visible.map((order) => (
            <article key={order.id} className="ah-card">
              <div className="ah-card__header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    className="ah-listing-card__thumb"
                    style={{ width: 46, height: 46, fontSize: 22 }}
                    aria-hidden="true"
                  >
                    {order.emoji}
                  </div>
                  <div>
                    <h3>Order #{order.id}</h3>
                    <span style={{ fontSize: 12, color: '#616b63' }}>
                      {order.title} × {order.quantity}
                    </span>
                  </div>
                </div>
                <span className={`ah-badge ${badgeClass(order.status)}`}>
                  {order.status}
                </span>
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
          ))}
        </div>
      )}
    </>
  );
}
