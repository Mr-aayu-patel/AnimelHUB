import { ChevronRightIcon } from './Icons';

export default function MenuSectionCard({ title, items, onNavigate }) {
  return (
    <section className="ah-card">
      <h2>{title}</h2>
      <div>
        {items.map((item) => (
          <button
            key={`${item.target}-${item.label}`}
            type="button"
            className="ah-list-row"
            onClick={() => onNavigate(item.target)}
          >
            <span>{item.label}</span>
            <ChevronRightIcon size={16} />
          </button>
        ))}
      </div>
    </section>
  );
}
