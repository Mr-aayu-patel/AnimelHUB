import ListingCard from '../listing/ListingCard';
import { SectionHeader } from '../shared';

export default function FeaturedListingsSection({
  listings,
  savedIds,
  onSeeAll,
  onOpenListing,
  onToggleSave,
}) {
  return (
    <section className="ah-section" aria-label="Featured listings">
      <SectionHeader
        title="Featured listings"
        actionLabel="See all"
        onAction={onSeeAll}
      />
      <div className="ah-listings">
        {listings.map((listing) => (
          <ListingCard
            key={listing.id}
            listing={listing}
            isSaved={savedIds.includes(listing.id)}
            onOpen={onOpenListing}
            onToggleSave={onToggleSave}
          />
        ))}
      </div>
    </section>
  );
}
