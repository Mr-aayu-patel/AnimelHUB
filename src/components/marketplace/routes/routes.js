export const SCREEN_PATHS = {
  home: '/',
  categories: '/categories',
  search: '/search',
  'sell-animal': '/sell/animal',
  'sell-product': '/sell/product',
  sell: '/sell/animal',
  saved: '/saved',
  orders: '/orders',
  messages: '/messages',
  notifications: '/notifications',
  profile: '/profile',
  'personal-info': '/profile/personal-info',
  location: '/profile/location',
  privacy: '/profile/privacy',
  help: '/help',
  'support-chat': '/help/chat',
  terms: '/terms',
  'my-listings': '/my-listings',
  'seller-dashboard': '/seller',
};

export function screenToPath(screen, params = {}) {
  if (screen === 'listing-details' && params.id) {
    return `/listings/${encodeURIComponent(params.id)}`;
  }
  if (screen === 'edit-listing' && params.id) {
    return `/listings/${encodeURIComponent(params.id)}/edit`;
  }
  if (screen === 'checkout' && params.id) {
    return `/checkout/${encodeURIComponent(params.id)}`;
  }
  if (screen === 'order-success' && params.orderCode) {
    return `/order-success/${encodeURIComponent(params.orderCode)}`;
  }
  if (screen === 'messages' && params.conversationId) {
    return `/messages/${encodeURIComponent(params.conversationId)}`;
  }
  return SCREEN_PATHS[screen] || '/';
}

export function pathToScreen(pathname) {
  if (pathname === '/' || pathname === '/home') return 'home';
  if (pathname === '/categories') return 'categories';
  if (pathname === '/search') return 'search';
  if (pathname === '/sell' || pathname === '/sell/animal') return 'sell-animal';
  if (pathname === '/sell/product') return 'sell-product';
  if (pathname === '/saved') return 'saved';
  if (pathname === '/orders') return 'orders';
  if (pathname.startsWith('/messages')) return 'messages';
  if (pathname === '/notifications') return 'notifications';
  if (pathname === '/profile/personal-info') return 'personal-info';
  if (pathname === '/profile/location') return 'location';
  if (pathname === '/profile/privacy') return 'privacy';
  if (pathname === '/profile') return 'profile';
  if (pathname === '/help/chat') return 'support-chat';
  if (pathname === '/help') return 'help';
  if (pathname === '/terms') return 'terms';
  if (pathname === '/my-listings') return 'my-listings';
  if (pathname.startsWith('/checkout')) return 'checkout';
  if (pathname.startsWith('/order-success')) return 'order-success';
  if (pathname === '/seller') return 'seller-dashboard';
  if (/^\/listings\/[^/]+\/edit$/.test(pathname)) return 'sell-animal';
  if (/^\/listings\/[^/]+$/.test(pathname)) return 'listing-details';
  return 'home';
}
