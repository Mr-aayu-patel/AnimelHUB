import SellerQuickActions from './SellerQuickActions';
import SellerStatsGrid from './SellerStatsGrid';
import { MenuSectionCard, PageIntro } from '../shared';

export default function SellerDashboardScreen({
  listings,
  orders,
  conversations,
  onNavigate,
  onSwitchToBuyer,
}) {
  const myActiveListings = listings.filter(
    (item) => item.isMine && item.status === 'active',
  );
  const pendingOrders = orders.filter((item) => item.group === 'active');
  const completedRevenue = orders
    .filter((item) => item.status === 'Completed' || item.status === 'Confirmed')
    .reduce((sum, item) => sum + item.total, 0);

  const manageItems = [
    { target: 'my-listings', label: 'My Listings (Active • Paused • Sold)' },
    { target: 'orders', label: `Orders (${pendingOrders.length} active)` },
    { target: 'messages', label: `Buyer messages (${conversations.length})` },
    { target: 'profile', label: 'Seller profile & verification' },
  ];

  return (
    <>
      <PageIntro title="Seller dashboard" subtitle="Seller management flow" />

      <SellerStatsGrid
        completedRevenue={completedRevenue}
        activeListingsCount={myActiveListings.length}
        pendingOrdersCount={pendingOrders.length}
        messagesCount={conversations.length}
      />

      <SellerQuickActions onNavigate={onNavigate} />

      <MenuSectionCard
        title="Manage store"
        items={manageItems}
        onNavigate={onNavigate}
      />

      <button type="button" className="ah-btn ah-btn--outline" onClick={onSwitchToBuyer}>
        Switch back to Buyer marketplace
      </button>
    </>
  );
}
