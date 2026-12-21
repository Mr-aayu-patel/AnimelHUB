import ListingCard from './ListingCard';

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
      <div className="ah-page-intro">
        <h1>Saved listings</h1>
        <p>Your saved listings</p>
      </div>

      {savedListings.length === 0 ? (
        <section className="ah-empty-box">
          <h3>Empty state</h3>
          <p>Save listings to compare them later.</p>
          <button
            type="button"
            className="ah-btn ah-btn--primary ah-btn--sm"
            style={{ width: 'fit-content' }}
            onClick={onBrowse}
          >
            Browse marketplace
          </button>
        </section>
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
