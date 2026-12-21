export default function NotificationsScreen({
  notifications,
  preferences,
  onMarkAllRead,
  onOpenNotification,
  onTogglePreference,
}) {
  const prefItems = [
    { key: 'priceAlerts', label: 'Price alerts' },
    { key: 'newListingAlerts', label: 'New listing alerts' },
    { key: 'orderUpdates', label: 'Order updates' },
  ];

  return (
    <>
      <div className="ah-page-intro">
        <h1>Notifications</h1>
        <p>Stay updated</p>
      </div>

      <section className="ah-card">
        <div className="ah-card__header">
          <h2>Today</h2>
          <button type="button" className="ah-link-btn" onClick={onMarkAllRead}>
            Mark all read
          </button>
        </div>
        <div>
          {notifications.map((item) => (
            <button
              key={item.id}
              type="button"
              className="ah-list-row"
              onClick={() => onOpenNotification(item)}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <strong style={{ color: item.read ? '#404a45' : '#171f1a' }}>
                  {!item.read && (
                    <span
                      style={{
                        display: 'inline-block',
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        background: '#1f7333',
                        marginRight: 7,
                      }}
                    />
                  )}
                  {item.title}
                </strong>
                <span style={{ fontSize: 12, color: '#616b63' }}>{item.detail}</span>
              </div>
              <span style={{ fontSize: 11, color: '#616b63', whiteSpace: 'nowrap' }}>
                {item.time}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="ah-card">
        <h2>Preferences</h2>
        {prefItems.map((pref) => (
          <div key={pref.key} className="ah-list-row">
            <span>{pref.label}</span>
            <button
              type="button"
              role="switch"
              aria-checked={preferences[pref.key]}
              aria-label={pref.label}
              className={`ah-toggle ${preferences[pref.key] ? 'ah-toggle--on' : ''}`}
              onClick={() => onTogglePreference(pref.key)}
            />
          </div>
        ))}
      </section>
    </>
  );
}
