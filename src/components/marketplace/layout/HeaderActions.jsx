import { BellIcon, MenuIcon, MessageIcon, PlusIcon } from '../shared/Icons';

export default function HeaderActions({
  mode,
  isAuthenticated,
  unreadNotifications,
  onNavigate,
  onSwitchMode,
  onOpenMessages,
  onOpenNotifications,
  onOpenAuth,
  onOpenMenu,
}) {
  return (
    <div className="ah-header__actions">
      <button
        type="button"
        className="ah-desktop-sell-btn"
        onClick={() => onNavigate?.('sell-animal')}
      >
        <PlusIcon size={16} />
        <span>Sell</span>
      </button>

      <button
        type="button"
        className="ah-desktop-mode-btn"
        onClick={() => onSwitchMode?.(mode === 'seller' ? 'buyer' : 'seller')}
        title="Switch between Buyer and Seller mode"
      >
        {mode === 'seller' ? 'Buyer View' : 'Seller Mode'}
      </button>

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
        className="ah-desktop-account-btn"
        onClick={() => (isAuthenticated ? onNavigate?.('profile') : onOpenAuth?.('login'))}
      >
        {isAuthenticated ? 'Profile' : 'Log in'}
      </button>

      <button
        type="button"
        className="ah-icon-btn ah-mobile-only"
        onClick={onOpenMenu}
        aria-label="Open menu"
      >
        <MenuIcon />
      </button>
    </div>
  );
}
