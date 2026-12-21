import { useEffect, useRef, useState } from 'react';
import '../../styles/marketplace.css';
import {
  INITIAL_CONVERSATIONS,
  INITIAL_LISTINGS,
  INITIAL_NOTIFICATION_PREFS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  INITIAL_SAVED_IDS,
  formatINR,
} from '../../data/marketplaceData';
import AppHeader from './AppHeader';
import BottomNav from './BottomNav';
import CategoryScreen from './CategoryScreen';
import CheckoutScreen from './CheckoutScreen';
import HomeScreen from './HomeScreen';
import ListingDetailsScreen from './ListingDetailsScreen';
import MessagesScreen from './MessagesScreen';
import MyListingsScreen from './MyListingsScreen';
import NavigationDrawer from './NavigationDrawer';
import NotificationsScreen from './NotificationsScreen';
import OrdersScreen from './OrdersScreen';
import OrderSuccessScreen from './OrderSuccessScreen';
import ProfileScreen from './ProfileScreen';
import SavedScreen from './SavedScreen';
import SearchResultsScreen from './SearchResultsScreen';
import SellerDashboardScreen from './SellerDashboardScreen';
import SellScreen from './SellScreen';

const ROOT_SCREENS = new Set([
  'home',
  'saved',
  'orders',
  'profile',
  'seller-dashboard',
]);

const HEADER_TITLES = {
  home: 'Animal-Hub',
  categories: 'Categories',
  search: 'Search Results',
  'listing-details': 'Listing Details',
  'sell-animal': 'Sell Animal',
  'sell-product': 'Sell Product',
  saved: 'Saved',
  orders: 'Orders',
  messages: 'Messages',
  notifications: 'Notifications',
  profile: 'Profile',
  'my-listings': 'My Listings',
  checkout: 'Checkout',
  'order-success': 'Order Confirmed',
  'seller-dashboard': 'Seller Dashboard',
};

export default function AnimalHubApp({ userProfile, onOpenAuth }) {
  const [mode, setMode] = useState('buyer');
  const [screen, setScreen] = useState('home');
  const [history, setHistory] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [savedIds, setSavedIds] = useState(INITIAL_SAVED_IDS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [notificationPrefs, setNotificationPrefs] = useState(
    INITIAL_NOTIFICATION_PREFS,
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [searchPreset, setSearchPreset] = useState({
    category: 'all',
    subcategory: '',
  });
  const [selectedListingId, setSelectedListingId] = useState(
    INITIAL_LISTINGS[0].id,
  );
  const [editingListing, setEditingListing] = useState(null);
  const [selectedConversationId, setSelectedConversationId] = useState(
    INITIAL_CONVERSATIONS[0].id,
  );
  const [lastOrder, setLastOrder] = useState(null);

  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = (message) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2600);
  };

  useEffect(
    () => () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    },
    [],
  );

  const navigate = (nextScreen, options = {}) => {
    const resolved =
      nextScreen === 'sell' ? 'sell-animal' : nextScreen;

    if (!options.keepEditing) {
      setEditingListing(null);
    }

    if (options.replace || ROOT_SCREENS.has(resolved)) {
      setHistory([]);
    } else if (resolved !== screen) {
      setHistory((prev) => [...prev, screen]);
    }

    setScreen(resolved);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    if (history.length > 0) {
      const previous = history[history.length - 1];
      setHistory((prev) => prev.slice(0, -1));
      setScreen(previous);
      return;
    }
    setScreen(mode === 'seller' ? 'seller-dashboard' : 'home');
  };

  const handleSwitchMode = (nextMode) => {
    setMode(nextMode);
    if (nextMode === 'seller' && screen === 'home') {
      navigate('seller-dashboard', { replace: true });
    } else if (nextMode === 'buyer' && screen === 'seller-dashboard') {
      navigate('home', { replace: true });
    }
    showToast(`Switched to ${nextMode === 'seller' ? 'Seller' : 'Buyer'} mode`);
  };

  const handleToggleSave = (listingId) => {
    setSavedIds((prev) => {
      const exists = prev.includes(listingId);
      showToast(exists ? 'Removed from saved' : 'Saved listing');
      return exists ? prev.filter((id) => id !== listingId) : [...prev, listingId];
    });
  };

  const handleOpenListing = (listing) => {
    setSelectedListingId(listing.id);
    navigate('listing-details');
  };

  const handleSelectCategory = (category) => {
    setSearchPreset({ category, subcategory: '' });
    navigate('search');
  };

  const handleSelectSubcategory = (category, subcategory) => {
    setSearchPreset({ category, subcategory });
    navigate('search');
  };

  const handleSearchSubmit = (query) => {
    setSearchQuery(query);
    setSearchPreset({ category: 'all', subcategory: '' });
    navigate('search');
  };

  const handleContactSeller = (listing) => {
    const existing = conversations.find((conv) => conv.listingId === listing.id);
    if (existing) {
      setSelectedConversationId(existing.id);
    } else {
      const created = {
        id: `conv-${Date.now()}`,
        role: listing.kind === 'product' ? 'Product seller' : 'Seller',
        listingId: listing.id,
        listingLabel: listing.title,
        participant: listing.sellerName,
        emoji: listing.emoji,
        timeLabel: 'Just now',
        reported: false,
        messages: [
          {
            id: `m-${Date.now()}`,
            sender: 'me',
            text: `Hi, I'm interested in your ${listing.title} (${formatINR(listing.price)}).`,
            time: 'Now',
          },
        ],
      };
      setConversations((prev) => [created, ...prev]);
      setSelectedConversationId(created.id);
    }
    navigate('messages');
  };

  const handlePublishListing = (listingData) => {
    const isEdit = Boolean(editingListing);
    setListings((prev) =>
      isEdit
        ? prev.map((item) => (item.id === listingData.id ? listingData : item))
        : [listingData, ...prev],
    );
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: isEdit ? 'Your listing was updated' : 'Your listing was published',
        detail: `${listingData.title} • ${formatINR(listingData.price)}`,
        time: 'Just now',
        read: false,
        target: 'my-listings',
      },
      ...prev,
    ]);
    setEditingListing(null);
    showToast(isEdit ? 'Listing updated' : 'Listing published!');
    navigate('my-listings');
  };

  const handleUpdateListingStatus = (listingId, nextStatus) => {
    setListings((prev) =>
      prev.map((item) =>
        item.id === listingId ? { ...item, status: nextStatus } : item,
      ),
    );
    showToast(
      nextStatus === 'active'
        ? 'Listing resumed'
        : nextStatus === 'paused'
          ? 'Listing paused'
          : 'Listing marked as sold',
    );
  };

  const handleDeleteListing = (listingId) => {
    setListings((prev) => prev.filter((item) => item.id !== listingId));
    setSavedIds((prev) => prev.filter((id) => id !== listingId));
    showToast('Listing deleted');
  };

  const handlePlaceOrder = ({
    listing,
    quantity,
    fulfillment,
    address,
    paymentMethod,
    total,
  }) => {
    const nextNumber = 1029 + orders.length;
    const newOrder = {
      id: `AH${nextNumber}`,
      listingId: listing.id,
      title: listing.title,
      emoji: listing.emoji,
      quantity,
      total,
      status: 'Confirmed',
      group: 'active',
      date: 'Today',
      counterparty: listing.sellerName,
      fulfillment,
      address,
      paymentMethod,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setLastOrder(newOrder);
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: 'Order status updated',
        detail: `Order #${newOrder.id} placed for ${listing.title}.`,
        time: 'Just now',
        read: false,
        target: 'orders',
      },
      ...prev,
    ]);
    navigate('order-success');
  };

  const handleUpdateOrderStatus = (orderId, status, group) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status, group } : order,
      ),
    );
    showToast(`Order #${orderId} marked ${status}`);
  };

  const handleSendMessage = (conversationId, text) => {
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === conversationId
          ? {
              ...conv,
              timeLabel: 'Now',
              messages: [
                ...conv.messages,
                { id: `m-${Date.now()}`, sender: 'me', text, time: 'Now' },
              ],
            }
          : conv,
      ),
    );
  };

  const handleShareListing = (conv) => {
    const listing = listings.find((item) => item.id === conv.listingId);
    const label = listing
      ? `Shared listing: ${listing.title} (${formatINR(listing.price)})`
      : `Shared listing: ${conv.listingLabel}`;
    handleSendMessage(conv.id, label);
    showToast('Listing shared in chat');
  };

  const handleReportConversation = (conversationId) => {
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === conversationId ? { ...conv, reported: true } : conv,
      ),
    );
    showToast('Conversation reported to Animal-Hub safety team');
  };

  const unreadNotifications = notifications.filter((item) => !item.read).length;
  const selectedListing =
    listings.find((item) => item.id === selectedListingId) || listings[0] || null;
  const showBack = !ROOT_SCREENS.has(screen);
  const resolvedProfile = userProfile || {
    name: 'Animal-Hub Member',
    location: 'Nashik, MH',
    storeName: 'Patel Dairy Farm',
  };

  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return (
          <HomeScreen
            listings={listings}
            savedIds={savedIds}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSearchSubmit={handleSearchSubmit}
            onSelectCategory={handleSelectCategory}
            onOpenCategories={() => navigate('categories')}
            onOpenListing={handleOpenListing}
            onToggleSave={handleToggleSave}
          />
        );
      case 'categories':
        return (
          <CategoryScreen
            onSelectCategory={handleSelectCategory}
            onSelectSubcategory={handleSelectSubcategory}
          />
        );
      case 'search':
        return (
          <SearchResultsScreen
            key={`${searchPreset.category}-${searchPreset.subcategory}`}
            listings={listings}
            savedIds={savedIds}
            initialQuery={searchQuery}
            initialCategory={searchPreset.category}
            initialSubcategory={searchPreset.subcategory}
            onSearchChange={setSearchQuery}
            onOpenListing={handleOpenListing}
            onToggleSave={handleToggleSave}
          />
        );
      case 'listing-details':
        return (
          <ListingDetailsScreen
            listing={selectedListing}
            isSaved={selectedListing ? savedIds.includes(selectedListing.id) : false}
            onToggleSave={handleToggleSave}
            onContactSeller={handleContactSeller}
            onBuyNow={(listing) => {
              setSelectedListingId(listing.id);
              navigate('checkout');
            }}
          />
        );
      case 'sell-animal':
      case 'sell-product':
        return (
          <SellScreen
            key={`${screen}-${editingListing?.id || 'new'}`}
            initialKind={screen === 'sell-product' ? 'product' : 'animal'}
            editingListing={editingListing}
            onPublish={handlePublishListing}
            onCancelEdit={() => {
              setEditingListing(null);
              navigate('my-listings');
            }}
          />
        );
      case 'saved':
        return (
          <SavedScreen
            listings={listings}
            savedIds={savedIds}
            onOpenListing={handleOpenListing}
            onToggleSave={handleToggleSave}
            onBrowse={() => navigate('home')}
          />
        );
      case 'orders':
        return (
          <OrdersScreen
            orders={orders}
            mode={mode}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onOpenSupport={(order) => {
              const conv = conversations.find((c) => c.listingId === order.listingId);
              if (conv) setSelectedConversationId(conv.id);
              navigate('messages');
            }}
          />
        );
      case 'messages':
        return (
          <MessagesScreen
            conversations={conversations}
            selectedConversationId={selectedConversationId}
            mode={mode}
            onSelectConversation={setSelectedConversationId}
            onSendMessage={handleSendMessage}
            onShareListing={handleShareListing}
            onReportConversation={handleReportConversation}
          />
        );
      case 'notifications':
        return (
          <NotificationsScreen
            notifications={notifications}
            preferences={notificationPrefs}
            onMarkAllRead={() => {
              setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
              showToast('All notifications marked read');
            }}
            onOpenNotification={(item) => {
              setNotifications((prev) =>
                prev.map((entry) =>
                  entry.id === item.id ? { ...entry, read: true } : entry,
                ),
              );
              if (item.target) navigate(item.target);
            }}
            onTogglePreference={(key) =>
              setNotificationPrefs((prev) => ({ ...prev, [key]: !prev[key] }))
            }
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            mode={mode}
            userProfile={resolvedProfile}
            onSwitchMode={handleSwitchMode}
            onNavigate={navigate}
            onOpenAuth={onOpenAuth}
            onShowInfo={showToast}
          />
        );
      case 'my-listings':
        return (
          <MyListingsScreen
            listings={listings}
            onAddNew={() => navigate('sell-animal')}
            onEdit={(listing) => {
              setEditingListing(listing);
              navigate(
                listing.kind === 'product' ? 'sell-product' : 'sell-animal',
                { keepEditing: true },
              );
            }}
            onUpdateStatus={handleUpdateListingStatus}
            onDelete={handleDeleteListing}
          />
        );
      case 'checkout':
        return (
          <CheckoutScreen
            listing={selectedListing}
            onPlaceOrder={handlePlaceOrder}
          />
        );
      case 'order-success':
        return (
          <OrderSuccessScreen
            order={lastOrder}
            onTrackOrder={() => navigate('orders', { replace: true })}
            onContinueShopping={() => navigate('home', { replace: true })}
          />
        );
      case 'seller-dashboard':
        return (
          <SellerDashboardScreen
            listings={listings}
            orders={orders}
            conversations={conversations}
            onNavigate={navigate}
            onSwitchToBuyer={() => {
              setMode('buyer');
              navigate('home', { replace: true });
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="ah-viewport">
      <div className="ah-shell">
        <AppHeader
          title={HEADER_TITLES[screen] || 'Animal-Hub'}
          showBack={showBack}
          unreadNotifications={unreadNotifications}
          onBack={handleBack}
          onHome={() => navigate(mode === 'seller' ? 'seller-dashboard' : 'home')}
          onOpenMessages={() => navigate('messages')}
          onOpenNotifications={() => navigate('notifications')}
          onOpenMenu={() => setDrawerOpen(true)}
        />

        {mode === 'seller' && (
          <div className="ah-mode-banner">
            <span>Seller management mode</span>
            <button type="button" onClick={() => handleSwitchMode('buyer')}>
              Switch to Buyer
            </button>
          </div>
        )}

        <main className="ah-content">{renderScreen()}</main>

        <BottomNav
          activeScreen={screen}
          mode={mode}
          onNavigate={navigate}
        />

        <NavigationDrawer
          isOpen={drawerOpen}
          activeScreen={screen}
          mode={mode}
          onClose={() => setDrawerOpen(false)}
          onNavigate={navigate}
          onSwitchMode={handleSwitchMode}
          onOpenAuth={onOpenAuth}
        />

        {toast && (
          <div className="ah-toast" role="status" aria-live="polite">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
