import { CheckIcon, SearchIcon } from '../shared/Icons';

export default function HomeHero({ searchQuery, onSearchChange, onSearchSubmit }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearchSubmit(searchQuery);
  };

  return (
    <section className="ah-hero-wrapper">
      <form className="ah-search ah-home-search" onSubmit={handleSubmit} role="search">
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
        <div className="ah-hero__copy">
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
        </div>
        <div className="ah-hero__art" aria-hidden="true">
          <span className="ah-hero__art-bubble">🐄</span>
          <span className="ah-hero__art-bubble ah-hero__art-bubble--alt">🐕</span>
        </div>
      </section>
    </section>
  );
}
