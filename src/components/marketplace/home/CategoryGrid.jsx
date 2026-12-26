import { TOP_CATEGORIES } from '../../../data/marketplaceData';
import { SectionHeader } from '../shared';

export default function CategoryGrid({ onSelectCategory, onOpenCategories }) {
  return (
    <section className="ah-section" aria-label="Categories">
      <SectionHeader
        title="Categories"
        actionLabel="View all"
        onAction={onOpenCategories}
      />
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
  );
}
