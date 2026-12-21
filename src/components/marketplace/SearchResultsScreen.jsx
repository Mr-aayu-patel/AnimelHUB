import { useMemo, useState } from 'react';
import { SearchIcon } from './Icons';
import ListingCard from './ListingCard';

const CATEGORY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'livestock', label: 'Livestock' },
  { id: 'pets', label: 'Pets' },
  { id: 'products', label: 'Products' },
  { id: 'nearby', label: 'Nearby' },
];

const PRICE_OPTIONS = [
  { id: 'any', label: 'Any price' },
  { id: 'under-5k', label: 'Under ₹5,000' },
  { id: 'under-20k', label: 'Under ₹20,000' },
  { id: 'over-20k', label: '₹20,000+' },
];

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
      .filter((item) => {
        if (subcategory && item.subcategory !== subcategory) return false;
        return true;
      })
      .filter((item) => {
        if (verifiedOnly && !item.verified) return false;
        return true;
      })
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

  return (
    <>
      <div className="ah-page-intro">
        <h1>Search results</h1>
        <p>Find nearby listings</p>
      </div>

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

      <section className="ah-card" aria-label="Filters">
        <h2>Filters</h2>
        <div className="ah-chip-row">
          {CATEGORY_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`ah-chip ${category === item.id ? 'ah-chip--active' : ''}`}
              onClick={() => handleCategoryChange(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="ah-field-grid">
          <div className="ah-field">
            <label htmlFor="ah-price-filter">Price</label>
            <select
              id="ah-price-filter"
              value={priceFilter}
              onChange={(event) => setPriceFilter(event.target.value)}
            >
              {PRICE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="ah-field" style={{ justifyContent: 'flex-end' }}>
            <button
              type="button"
              className={`ah-btn ah-btn--sm ${verifiedOnly ? 'ah-btn--primary' : 'ah-btn--outline'}`}
              style={{ minHeight: 40 }}
              onClick={() => setVerifiedOnly((prev) => !prev)}
            >
              {verifiedOnly ? '✓ Verified only' : 'Verified seller'}
            </button>
          </div>
        </div>

        {subcategory && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="ah-badge ah-badge--green">{subcategory}</span>
            <button
              type="button"
              className="ah-link-btn"
              onClick={() => setSubcategory('')}
            >
              Clear
            </button>
          </div>
        )}
      </section>

      <section className="ah-section">
        <div className="ah-section__head">
          <h2 className="ah-section-title">Results ({filtered.length})</h2>
        </div>

        {filtered.length === 0 ? (
          <div className="ah-empty-box">
            <h3>No matching listings</h3>
            <p>Try widening your price range, clearing search text, or switching category.</p>
            <button
              type="button"
              className="ah-btn ah-btn--secondary ah-btn--sm"
              style={{ width: 'fit-content' }}
              onClick={() => {
                setCategory('all');
                setSubcategory('');
                setPriceFilter('any');
                setVerifiedOnly(false);
                onSearchChange('');
              }}
            >
              Reset filters
            </button>
          </div>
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
    </>
  );
}
