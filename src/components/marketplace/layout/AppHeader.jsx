import { ArrowLeftIcon } from '../shared/Icons';
import DesktopNav from './DesktopNav';
import HeaderActions from './HeaderActions';

const BUYER_TABS = [
  { id: 'home', label: 'Home' },
  { id: 'categories', label: 'Categories' },
  { id: 'search', label: 'Explore' },
  { id: 'saved', label: 'Saved' },
  { id: 'orders', label: 'Orders' },
];

const SELLER_TABS = [
  { id: 'seller-dashboard', label: 'Dashboard' },
  { id: 'my-listings', label: 'My Listings' },
  { id: 'orders', label: 'Orders' },
  { id: 'messages', label: 'Messages' },
];

export default function AppHeader({
  title = 'Animal-Hub',
  activeScreen = 'home',
  mode = 'buyer',
  isAuthenticated = false,
  showBack = false,
  unreadNotifications = 0,
  onBack,
  onHome,
  onNavigate,
  onSwitchMode,
  onOpenNotifications,
  onOpenMessages,
  onOpenMenu,
  onOpenAuth,
}) {
  const navTabs = mode === 'seller' ? SELLER_TABS : BUYER_TABS;

  return (
    <header className="ah-header">
      <div className="ah-header__inner">
        <div className="ah-header__left">
          {showBack ? (
            <button
              type="button"
              className="ah-icon-btn ah-mobile-only"
              onClick={onBack}
              aria-label="Go back"
            >
              <ArrowLeftIcon />
            </button>
          ) : null}

          <button type="button" className="ah-header__brand" onClick={onHome}>
            <span className={`ah-header__paw ${showBack ? 'ah-desktop-inline' : ''}`} aria-hidden="true">
              🐾
            </span>
            <span className="ah-header__title ah-desktop-inline">
              Animal-Hub
            </span>
            <span
              className={`ah-header__title ah-mobile-only ${showBack ? 'ah-header__title--dark' : ''}`}
            >
              {title}
            </span>
          </button>
        </div>

        <DesktopNav
          tabs={navTabs}
          activeScreen={activeScreen}
          mode={mode}
          onNavigate={onNavigate}
        />

        <HeaderActions
          mode={mode}
          isAuthenticated={isAuthenticated}
          unreadNotifications={unreadNotifications}
          onNavigate={onNavigate}
          onSwitchMode={onSwitchMode}
          onOpenMessages={onOpenMessages}
          onOpenNotifications={onOpenNotifications}
          onOpenAuth={onOpenAuth}
          onOpenMenu={onOpenMenu}
        />
      </div>
    </header>
  );
}
