import CategoryGrid from './CategoryGrid';
import FeaturedListingsSection from './FeaturedListingsSection';
import HomeHero from './HomeHero';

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

  return (
    <>
      <HomeHero
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onSearchSubmit={onSearchSubmit}
      />

      <CategoryGrid
        onSelectCategory={onSelectCategory}
        onOpenCategories={onOpenCategories}
      />

      <FeaturedListingsSection
        listings={featured}
        savedIds={savedIds}
        onSeeAll={() => onSelectCategory('all')}
        onOpenListing={onOpenListing}
        onToggleSave={onToggleSave}
      />
    </>
  );
}
