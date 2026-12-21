import {
  ArrowLeftIcon,
  BellIcon,
  MenuIcon,
  MessageIcon,
} from './Icons';

export default function AppHeader({
  title = 'Animal-Hub',
  showBack = false,
  unreadNotifications = 0,
  onBack,
  onHome,
  onOpenNotifications,
  onOpenMessages,
  onOpenMenu,
}) {
  return (
    <header className="ah-header">
      {showBack ? (
        <button
          type="button"
          className="ah-icon-btn"
          onClick={onBack}
          aria-label="Go back"
        >
          <ArrowLeftIcon />
        </button>
      ) : null}

      <button type="button" className="ah-header__brand" onClick={onHome}>
        {!showBack && (
          <span className="ah-header__paw" aria-hidden="true">
            🐾
          </span>
        )}
        <span
          className={`ah-header__title ${showBack ? 'ah-header__title--dark' : ''}`}
        >
          {title}
        </span>
      </button>

      <div className="ah-header__actions">
        <button
          type="button"
          className="ah-icon-btn"
          onClick={onOpenMessages}
          aria-label="Messages"
        >
          <MessageIcon />
        </button>
        <button
          type="button"
          className="ah-icon-btn"
          onClick={onOpenNotifications}
          aria-label="Notifications"
        >
          <BellIcon />
          {unreadNotifications > 0 && (
            <span className="ah-badge-dot" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          className="ah-icon-btn"
          onClick={onOpenMenu}
          aria-label="Open menu"
        >
          <MenuIcon />
        </button>
      </div>
    </header>
  );
}
