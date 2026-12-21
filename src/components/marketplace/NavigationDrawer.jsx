import {
  BellIcon,
  CloseIcon,
  GridIcon,
  HeartIcon,
  HomeIcon,
  MessageIcon,
  OrdersIcon,
  PlusIcon,
  SearchIcon,
  StoreIcon,
  TagIcon,
  UserIcon,
} from './Icons';

const BUYER_LINKS = [
  { id: 'home', label: '01 • Home', Icon: HomeIcon },
  { id: 'categories', label: '02 • Categories', Icon: GridIcon },
  { id: 'search', label: '03 • Search Results', Icon: SearchIcon },
  { id: 'saved', label: '07 • Saved', Icon: HeartIcon },
  { id: 'orders', label: '08 • Orders', Icon: OrdersIcon },
  { id: 'messages', label: '09 • Messages', Icon: MessageIcon },
  { id: 'notifications', label: '10 • Notifications', Icon: BellIcon },
  { id: 'profile', label: '11 • Profile', Icon: UserIcon },
];

const SELLER_LINKS = [
  { id: 'seller-dashboard', label: 'Seller Dashboard', Icon: StoreIcon },
  { id: 'sell-animal', label: '05 • Sell Animal', Icon: PlusIcon },
  { id: 'sell-product', label: '06 • Sell Product', Icon: PlusIcon },
  { id: 'my-listings', label: '12 • My Listings', Icon: TagIcon },
];

export default function NavigationDrawer({
  isOpen,
  activeScreen,
  mode,
  onClose,
  onNavigate,
  onSwitchMode,
  onOpenAuth,
}) {
  if (!isOpen) return null;

  const go = (screen) => {
    onNavigate(screen);
    onClose();
  };

  return (
    <div
      className="ah-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Animal-Hub navigation menu"
      onClick={onClose}
    >
      <div className="ah-drawer-frame">
        <aside className="ah-drawer" onClick={(event) => event.stopPropagation()}>
          <div className="ah-drawer__head">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 22 }} aria-hidden="true">🐾</span>
              <strong style={{ color: '#1f7333', fontSize: 18 }}>Animal-Hub</strong>
            </div>
            <button
              type="button"
              className="ah-icon-btn"
              onClick={onClose}
              aria-label="Close menu"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="ah-tabs" role="tablist" aria-label="Workspace mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'buyer'}
              className={`ah-tab ${mode === 'buyer' ? 'ah-tab--active' : ''}`}
              onClick={() => onSwitchMode('buyer')}
            >
              Buyer Flow
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'seller'}
              className={`ah-tab ${mode === 'seller' ? 'ah-tab--active' : ''}`}
              onClick={() => onSwitchMode('seller')}
            >
              Seller Flow
            </button>
          </div>

          <div>
            <p className="ah-drawer__section-label">Marketplace</p>
            {BUYER_LINKS.map((item) => {
              const IconComponent = item.Icon;
              const active = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`ah-drawer__link ${active ? 'ah-drawer__link--active' : ''}`}
                  onClick={() => go(item.id)}
                >
                  <IconComponent size={17} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="ah-divider-line" />

          <div>
            <p className="ah-drawer__section-label">Seller tools</p>
            {SELLER_LINKS.map((item) => {
              const IconComponent = item.Icon;
              const active = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`ah-drawer__link ${active ? 'ah-drawer__link--active' : ''}`}
                  onClick={() => go(item.id)}
                >
                  <IconComponent size={17} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="ah-divider-line" />

          <button
            type="button"
            className="ah-btn ah-btn--primary"
            onClick={() => {
              onClose();
              onOpenAuth();
            }}
          >
            15 • Login / Sign up
          </button>
        </aside>
      </div>
    </div>
  );
}
