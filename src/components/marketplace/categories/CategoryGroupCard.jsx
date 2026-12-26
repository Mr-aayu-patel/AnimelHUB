import { ChevronRightIcon } from '../shared/Icons';

export default function CategoryGroupCard({
  group,
  onSelectCategory,
  onSelectSubcategory,
}) {
  return (
    <section className="ah-card">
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
  );
}
