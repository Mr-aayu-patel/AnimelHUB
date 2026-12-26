import NotificationItem from './NotificationItem';
import NotificationPreferencesCard from './NotificationPreferencesCard';
import { PageIntro } from '../shared';

export default function NotificationsScreen({
  notifications,
  preferences,
  onMarkAllRead,
  onOpenNotification,
  onTogglePreference,
}) {
  return (
    <>
      <PageIntro title="Notifications" subtitle="Stay updated" />

      <section className="ah-card">
        <div className="ah-card__header">
          <h2>Today</h2>
          <button type="button" className="ah-link-btn" onClick={onMarkAllRead}>
            Mark all read
          </button>
        </div>
        <div>
          {notifications.map((item) => (
            <NotificationItem
              key={item.id}
              item={item}
              onOpen={onOpenNotification}
            />
          ))}
        </div>
      </section>

      <NotificationPreferencesCard
        preferences={preferences}
        onToggle={onTogglePreference}
      />
    </>
  );
}
