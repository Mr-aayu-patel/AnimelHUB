import ListingCard from '../listing/ListingCard';
import { EmptyState, PageIntro } from '../shared';

export default function SavedScreen({
  listings,
  savedIds,
  onOpenListing,
  onToggleSave,
  onBrowse,
}) {
  const savedListings = listings.filter((item) => savedIds.includes(item.id));

  return (
    <>
      <PageIntro title="Saved listings" subtitle="Your saved listings" />

      {savedListings.length === 0 ? (
        <EmptyState
          as="section"
          title="Empty state"
          description="Save listings to compare them later."
          action={
            <button
              type="button"
              className="ah-btn ah-btn--primary ah-btn--sm"
              style={{ width: 'fit-content' }}
              onClick={onBrowse}
            >
              Browse marketplace
            </button>
          }
        />
      ) : (
        <div className="ah-listings">
          {savedListings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              isSaved
              showDistance
              onOpen={onOpenListing}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      )}
    </>
  );
}
