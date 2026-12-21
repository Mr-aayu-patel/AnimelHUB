import { formatINR } from '../../data/marketplaceData';
import { ChevronRightIcon } from './Icons';

export default function SellerDashboardScreen({
  listings,
  orders,
  conversations,
  onNavigate,
  onSwitchToBuyer,
}) {
  const myActiveListings = listings.filter((item) => item.isMine && item.status === 'active');
  const pendingOrders = orders.filter((item) => item.group === 'active');
  const completedRevenue = orders
    .filter((item) => item.status === 'Completed' || item.status === 'Confirmed')
    .reduce((sum, item) => sum + item.total, 0);

  return (
    <>
      <div className="ah-page-intro">
        <h1>Seller dashboard</h1>
        <p>Seller management flow</p>
      </div>

      <section className="ah-stats-grid" aria-label="Sales overview">
        <div className="ah-stat-card">
          <span className="ah-stat-card__label">Sales overview</span>
          <span className="ah-stat-card__value">{formatINR(completedRevenue)}</span>
        </div>
        <div className="ah-stat-card">
          <span className="ah-stat-card__label">Active listings</span>
          <span className="ah-stat-card__value">{myActiveListings.length}</span>
        </div>
        <div className="ah-stat-card">
          <span className="ah-stat-card__label">Pending orders</span>
          <span className="ah-stat-card__value">{pendingOrders.length}</span>
        </div>
        <div className="ah-stat-card">
          <span className="ah-stat-card__label">Messages</span>
          <span className="ah-stat-card__value">{conversations.length}</span>
        </div>
      </section>

      <section className="ah-card">
        <h2>Quick actions</h2>
        <div className="ah-btn-row">
          <button
            type="button"
            className="ah-btn ah-btn--primary"
            onClick={() => onNavigate('sell-animal')}
          >
            + Sell Animal
          </button>
          <button
            type="button"
            className="ah-btn ah-btn--secondary"
            onClick={() => onNavigate('sell-product')}
          >
            + Sell Product
          </button>
        </div>
      </section>

      <section className="ah-card">
        <h2>Manage store</h2>
        <button
          type="button"
          className="ah-list-row"
          onClick={() => onNavigate('my-listings')}
        >
          <span>My Listings (Active • Paused • Sold)</span>
          <ChevronRightIcon size={16} />
        </button>
        <button
          type="button"
          className="ah-list-row"
          onClick={() => onNavigate('orders')}
        >
          <span>Orders ({pendingOrders.length} active)</span>
          <ChevronRightIcon size={16} />
        </button>
        <button
          type="button"
          className="ah-list-row"
          onClick={() => onNavigate('messages')}
        >
          <span>Buyer messages ({conversations.length})</span>
          <ChevronRightIcon size={16} />
        </button>
        <button
          type="button"
          className="ah-list-row"
          onClick={() => onNavigate('profile')}
        >
          <span>Seller profile &amp; verification</span>
          <ChevronRightIcon size={16} />
        </button>
      </section>

      <button type="button" className="ah-btn ah-btn--outline" onClick={onSwitchToBuyer}>
        Switch back to Buyer marketplace
      </button>
    </>
  );
}
