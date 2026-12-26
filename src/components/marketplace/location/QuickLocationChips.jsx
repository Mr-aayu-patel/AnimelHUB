const QUICK_LOCATIONS = [
  'Nashik, MH',
  'Pune, MH',
  'Mumbai, MH',
  'Nagpur, MH',
  'Ahmednagar, MH',
  'Indore, MP',
];

export default function QuickLocationChips({ selected, onSelect }) {
  return (
    <div className="ah-chip-row">
      {QUICK_LOCATIONS.map((city) => (
        <button
          key={city}
          type="button"
          className={`ah-chip ${selected === city ? 'ah-chip--active' : ''}`}
          onClick={() => onSelect(city)}
        >
          {city}
        </button>
      ))}
    </div>
  );
}
