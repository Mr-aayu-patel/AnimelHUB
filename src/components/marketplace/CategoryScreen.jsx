import { CATEGORY_DIRECTORY } from '../../data/marketplaceData';
import { ChevronRightIcon } from './Icons';

export default function CategoryScreen({ onSelectSubcategory, onSelectCategory }) {
  return (
    <>
      <div className="ah-page-intro">
        <h1>Categories</h1>
        <p>Browse by animal or product type</p>
      </div>

      {CATEGORY_DIRECTORY.map((group) => (
        <section key={group.id} className="ah-card">
          <div className="ah-card__header">
            <h2>
              <span aria-hidden="true" style={{ marginRight: 8 }}>
                {group.emoji}
              </span>
              {group.title}
            </h2>
            <button
              type="button"
              className="ah-link-btn"
              onClick={() => onSelectCategory(group.id)}
            >
              Browse all
            </button>
          </div>
          <div>
            {group.items.map((item) => (
              <button
                key={item}
                type="button"
                className="ah-list-row"
                onClick={() => onSelectSubcategory(group.id, item)}
              >
                <span>{item}</span>
                <ChevronRightIcon size={16} />
              </button>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
