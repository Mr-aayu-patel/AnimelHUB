import { CATEGORY_DIRECTORY } from '../../../data/marketplaceData';
import CategoryGroupCard from './CategoryGroupCard';
import { PageIntro } from '../shared';

export default function CategoryScreen({ onSelectSubcategory, onSelectCategory }) {
  return (
    <>
      <PageIntro
        title="Categories"
        subtitle="Browse by animal or product type"
      />

      <div className="ah-category-dir-grid">
        {CATEGORY_DIRECTORY.map((group) => (
          <CategoryGroupCard
            key={group.id}
            group={group}
            onSelectCategory={onSelectCategory}
            onSelectSubcategory={onSelectSubcategory}
          />
        ))}
      </div>
    </>
  );
}
