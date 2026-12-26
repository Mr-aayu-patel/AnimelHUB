import {
  HeartIcon,
  HomeIcon,
  OrdersIcon,
  PlusIcon,
  StoreIcon,
  TagIcon,
  UserIcon,
} from '../shared/Icons';

const BUYER_NAV = [
  { id: 'home', label: 'Home', Icon: HomeIcon },
  { id: 'saved', label: 'Saved', Icon: HeartIcon },
  { id: 'sell', label: 'Sell', Icon: PlusIcon },
  { id: 'orders', label: 'Orders', Icon: OrdersIcon },
  { id: 'profile', label: 'Profile', Icon: UserIcon },
];

const SELLER_NAV = [
  { id: 'seller-dashboard', label: 'Dashboard', Icon: StoreIcon },
  { id: 'my-listings', label: 'Listings', Icon: TagIcon },
  { id: 'sell', label: 'Add', Icon: PlusIcon },
  { id: 'orders', label: 'Orders', Icon: OrdersIcon },
  { id: 'profile', label: 'Profile', Icon: UserIcon },
];

export default function BottomNav({ activeScreen, mode = 'buyer', onNavigate }) {
  const items = mode === 'seller' ? SELLER_NAV : BUYER_NAV;

  const isSelected = (itemId) => {
    if (activeScreen === itemId) return true;
    if (itemId === 'home' && ['categories', 'search', 'listing-details'].includes(activeScreen)) {
      return mode === 'buyer';
    }
    if (itemId === 'sell' && ['sell-animal', 'sell-product'].includes(activeScreen)) {
      return true;
    }
    if (itemId === 'orders' && ['checkout', 'order-success'].includes(activeScreen)) {
      return true;
    }
    return false;
  };

  return (
    <div className="ah-bottom-nav-wrap">
      <nav className="ah-bottom-nav" aria-label="Primary navigation">
        {items.map((item) => {
          const IconComponent = item.Icon;
          const active = isSelected(item.id);
          return (
            <button
              key={item.id}
              type="button"
              className={`ah-nav-btn ${active ? 'ah-nav-btn--active' : ''}`}
              aria-current={active ? 'page' : undefined}
              onClick={() => onNavigate(item.id)}
            >
              <IconComponent size={19} filled={item.id === 'saved' && active} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
