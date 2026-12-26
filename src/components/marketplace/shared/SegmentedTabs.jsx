export default function SegmentedTabs({
  options,
  value,
  onChange,
  ariaLabel,
  threeColumn = false,
}) {
  return (
    <div
      className={`ah-tabs ${threeColumn ? 'ah-tabs--three' : ''}`}
      role="tablist"
      aria-label={ariaLabel}
    >
      {options.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            className={`ah-tab ${active ? 'ah-tab--active' : ''}`}
            onClick={() => onChange(opt.id)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
