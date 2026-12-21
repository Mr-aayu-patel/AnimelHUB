import { TOP_CATEGORIES } from '../../data/marketplaceData';
import { CheckIcon, SearchIcon } from './Icons';
import ListingCard from './ListingCard';

export default function HomeScreen({
  listings,
  savedIds,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onSelectCategory,
  onOpenCategories,
  onOpenListing,
  onToggleSave,
}) {
  const featured = listings.filter((item) => item.status === 'active').slice(0, 4);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearchSubmit(searchQuery);
  };

  return (
    <>
      <form className="ah-search" onSubmit={handleSubmit} role="search">
        <SearchIcon size={18} />
        <input
          type="search"
          placeholder="Search animals, livestock & products"
          aria-label="Search animals, livestock and products"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </form>

      <section className="ah-hero">
        <h1>Trusted animal marketplace</h1>
        <p>
          Buy &amp; sell pets, livestock and animal-related products with a simpler,
          safer experience.
        </p>
        <div className="ah-trust-strip" aria-label="Marketplace trust highlights">
          <span className="ah-trust-item">
            <CheckIcon size={14} /> Verified sellers
          </span>
          <span className="ah-trust-item">
            <CheckIcon size={14} /> Secure transactions
          </span>
        </div>
      </section>

      <section className="ah-section" aria-label="Categories">
        <div className="ah-section__head">
          <h2 className="ah-section-title">Categories</h2>
          <button type="button" className="ah-link-btn" onClick={onOpenCategories}>
            View all
          </button>
        </div>
        <div className="ah-category-grid">
          {TOP_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              className="ah-category-tile"
              onClick={() => onSelectCategory(category.id)}
            >
              <span className="ah-category-tile__emoji" aria-hidden="true">
                {category.emoji}
              </span>
              <span className="ah-category-tile__label">{category.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="ah-section" aria-label="Featured listings">
        <div className="ah-section__head">
          <h2 className="ah-section-title">Featured listings</h2>
          <button
            type="button"
            className="ah-link-btn"
            onClick={() => onSelectCategory('all')}
          >
            See all
          </button>
        </div>
        <div className="ah-listings">
          {featured.map((listing) => (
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
    </>
  );
}
