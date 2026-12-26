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

export default function SearchFilterSidebar({
  category,
  subcategory,
  priceFilter,
  verifiedOnly,
  onCategoryChange,
  onPriceChange,
  onToggleVerified,
  onClearSubcategory,
}) {
  return (
    <aside className="ah-search-sidebar">
      <section className="ah-card" aria-label="Filters">
        <h2>Filters</h2>
        <div className="ah-chip-row">
          {CATEGORY_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`ah-chip ${category === item.id ? 'ah-chip--active' : ''}`}
              onClick={() => onCategoryChange(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="ah-field-grid ah-search-filter-controls">
          <div className="ah-field">
            <label htmlFor="ah-price-filter">Price</label>
            <select
              id="ah-price-filter"
              value={priceFilter}
              onChange={(event) => onPriceChange(event.target.value)}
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
              onClick={onToggleVerified}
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
              onClick={onClearSubcategory}
            >
              Clear
            </button>
          </div>
        )}
      </section>
    </aside>
  );
}
