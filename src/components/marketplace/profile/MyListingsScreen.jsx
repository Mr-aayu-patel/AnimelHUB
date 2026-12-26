import { useState } from 'react';
import MyListingCard from './MyListingCard';
import { EmptyState, PageIntro, SegmentedTabs } from '../shared';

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

  const tabOptions = STATUS_TABS.map((tab) => ({
    id: tab.id,
    label: `${tab.label} (${mine.filter((item) => item.status === tab.id).length})`,
  }));

  return (
    <>
      <PageIntro title="My listings" subtitle="Manage listings you posted" />

      <SegmentedTabs
        options={tabOptions}
        value={statusFilter}
        onChange={setStatusFilter}
        ariaLabel="Listing status"
        threeColumn
      />

      {visible.length === 0 ? (
        <EmptyState
          as="section"
          title={`No ${statusFilter} listings`}
          description="Post an animal or product to reach nearby verified buyers."
          action={
            <button
              type="button"
              className="ah-btn ah-btn--primary ah-btn--sm"
              style={{ width: 'fit-content' }}
              onClick={onAddNew}
            >
              + Add listing
            </button>
          }
        />
      ) : (
        <div className="ah-listings">
          {visible.map((listing) => (
            <MyListingCard
              key={listing.id}
              listing={listing}
              onEdit={onEdit}
              onUpdateStatus={onUpdateStatus}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </>
  );
}
