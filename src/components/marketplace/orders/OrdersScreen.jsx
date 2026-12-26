import { useState } from 'react';
import OrderCard from './OrderCard';
import { EmptyState, PageIntro, SegmentedTabs } from '../shared';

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
      <PageIntro
        title="Orders"
        subtitle={
          mode === 'seller'
            ? 'Manage incoming and completed seller orders'
            : 'Track purchases and offers'
        }
      />

      <SegmentedTabs
        value={tab}
        onChange={setTab}
        ariaLabel="Order groups"
        options={[
          { id: 'active', label: `Active (${activeOrders.length})` },
          { id: 'past', label: `Past orders (${pastOrders.length})` },
        ]}
      />

      {visible.length === 0 ? (
        <EmptyState
          title={`No ${tab} orders yet`}
          description={
            tab === 'active'
              ? 'Purchases or offers you place will appear here.'
              : 'Completed and cancelled orders will appear here.'
          }
        />
      ) : (
        <div className="ah-listings">
          {visible.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              mode={mode}
              onUpdateOrderStatus={onUpdateOrderStatus}
              onOpenSupport={onOpenSupport}
            />
          ))}
        </div>
      )}
    </>
  );
}
