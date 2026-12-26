const PREF_ITEMS = [
  { key: 'priceAlerts', label: 'Price alerts' },
  { key: 'newListingAlerts', label: 'New listing alerts' },
  { key: 'orderUpdates', label: 'Order updates' },
];

export default function NotificationPreferencesCard({ preferences, onToggle }) {
  return (
    <section className="ah-card">
      <h2>Preferences</h2>
      {PREF_ITEMS.map((pref) => (
        <div key={pref.key} className="ah-list-row">
          <span>{pref.label}</span>
          <button
            type="button"
            role="switch"
            aria-checked={preferences[pref.key]}
            aria-label={pref.label}
            className={`ah-toggle ${preferences[pref.key] ? 'ah-toggle--on' : ''}`}
            onClick={() => onToggle(pref.key)}
          />
        </div>
      ))}
    </section>
  );
}
