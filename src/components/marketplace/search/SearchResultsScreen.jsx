import { useMemo, useState } from 'react';
import { SearchIcon } from '../shared/Icons';
import ListingCard from '../listing/ListingCard';
import SearchFilterSidebar from './SearchFilterSidebar';
import { EmptyState, PageIntro, SectionHeader } from '../shared';

export default function SearchResultsScreen({
  listings,
  savedIds,
  initialQuery = '',
  initialCategory = 'all',
  initialSubcategory = '',
  onSearchChange,
  onOpenListing,
  onToggleSave,
}) {
  const [category, setCategory] = useState(initialCategory);
  const [subcategory, setSubcategory] = useState(initialSubcategory);
  const [priceFilter, setPriceFilter] = useState('any');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const filtered = useMemo(() => {
    const query = initialQuery.trim().toLowerCase();

    return listings
      .filter((item) => item.status === 'active')
      .filter((item) => {
        if (category === 'nearby') return item.distanceKm <= 3.5;
        if (category !== 'all' && item.category !== category) return false;
        return true;
      })
      .filter((item) => !subcategory || item.subcategory === subcategory)
      .filter((item) => !verifiedOnly || item.verified)
      .filter((item) => {
        if (priceFilter === 'under-5k') return item.price < 5000;
        if (priceFilter === 'under-20k') return item.price <= 20000;
        if (priceFilter === 'over-20k') return item.price >= 20000;
        return true;
      })
      .filter((item) => {
        if (!query) return true;
        const haystack = `${item.title} ${item.subtitle} ${item.category} ${item.subcategory || ''} ${item.location} ${item.breed || ''}`.toLowerCase();
        return haystack.includes(query);
      })
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [listings, initialQuery, category, subcategory, verifiedOnly, priceFilter]);

  const handleCategoryChange = (nextCategory) => {
    setCategory(nextCategory);
    setSubcategory('');
  };

  const resetFilters = () => {
    setCategory('all');
    setSubcategory('');
    setPriceFilter('any');
    setVerifiedOnly(false);
    onSearchChange('');
  };

  return (
    <>
      <PageIntro title="Search results" subtitle="Find nearby listings" />

      <div className="ah-search">
        <SearchIcon size={18} />
        <input
          type="search"
          placeholder="Search animals, livestock & products"
          aria-label="Filter search results"
          value={initialQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="ah-search-layout">
        <SearchFilterSidebar
          category={category}
          subcategory={subcategory}
          priceFilter={priceFilter}
          verifiedOnly={verifiedOnly}
          onCategoryChange={handleCategoryChange}
          onPriceChange={setPriceFilter}
          onToggleVerified={() => setVerifiedOnly((prev) => !prev)}
          onClearSubcategory={() => setSubcategory('')}
        />

        <section className="ah-section">
          <SectionHeader title={`Results (${filtered.length})`} />

          {filtered.length === 0 ? (
            <EmptyState
              title="No matching listings"
              description="Try widening your price range, clearing search text, or switching category."
              action={
                <button
                  type="button"
                  className="ah-btn ah-btn--secondary ah-btn--sm"
                  style={{ width: 'fit-content' }}
                  onClick={resetFilters}
                >
                  Reset filters
                </button>
              }
            />
          ) : (
            <div className="ah-listings">
              {filtered.map((listing) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  isSaved={savedIds.includes(listing.id)}
                  showDistance
                  onOpen={onOpenListing}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
