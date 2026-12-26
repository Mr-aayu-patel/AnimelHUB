export default function SectionHeader({ title, actionLabel, onAction }) {
  return (
    <div className="ah-section__head">
      <h2 className="ah-section-title">{title}</h2>
      {actionLabel && onAction && (
        <button type="button" className="ah-link-btn" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
