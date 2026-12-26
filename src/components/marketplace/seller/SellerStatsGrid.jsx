import { formatINR } from '../../../data/marketplaceData';

export default function SellerStatsGrid({
  completedRevenue,
  activeListingsCount,
  pendingOrdersCount,
  messagesCount,
}) {
  const stats = [
    { label: 'Sales overview', value: formatINR(completedRevenue) },
    { label: 'Active listings', value: activeListingsCount },
    { label: 'Pending orders', value: pendingOrdersCount },
    { label: 'Messages', value: messagesCount },
  ];

  return (
    <section className="ah-stats-grid" aria-label="Sales overview">
      {stats.map((stat) => (
        <div key={stat.label} className="ah-stat-card">
          <span className="ah-stat-card__label">{stat.label}</span>
          <span className="ah-stat-card__value">{stat.value}</span>
        </div>
      ))}
    </section>
  );
}
