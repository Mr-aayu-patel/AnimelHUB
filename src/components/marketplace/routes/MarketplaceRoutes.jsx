import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import CategoryScreen from '../categories/CategoryScreen';
import HelpSupportScreen from '../support/HelpSupportScreen';
import HomeScreen from '../home/HomeScreen';
import LocationScreen from '../location/LocationScreen';
import MyListingsScreen from '../profile/MyListingsScreen';
import NotificationsScreen from '../notifications/NotificationsScreen';
import OrdersScreen from '../orders/OrdersScreen';
import PersonalInfoScreen from '../profile/PersonalInfoScreen';
import PrivacySecurityScreen from '../profile/PrivacySecurityScreen';
import ProfileScreen from '../profile/ProfileScreen';
import SavedScreen from '../saved/SavedScreen';
import SellerDashboardScreen from '../seller/SellerDashboardScreen';
import SellScreen from '../sell/SellScreen';
import SupportChatScreen from '../support/SupportChatScreen';
import TermsScreen from '../legal/TermsScreen';
import {
  CheckoutRoute,
  EditListingRoute,
  ListingDetailsRoute,
  MessagesRoute,
  OrderSuccessRoute,
  SearchRoute,
} from './RouteWrappers';
import { EmptyState } from '../shared';

export default function MarketplaceRoutes({
  data,
  mode,
  isAuthenticated,
  resolvedProfile,
  homeSearchQuery,
  onHomeSearchChange,
  onSwitchMode,
  onBack,
  onUserChange,
  onOpenAuth,
  onLogoutWithReset,
  navigateToScreen,
  showToast,
}) {
  const routerNavigate = useNavigate();

  const {
    listings,
    savedIds,
    orders,
    conversations,
    notifications,
    notificationPrefs,
    loadingListings,
    publishing,
    lastOrder,
    handleToggleSave,
    handleContactSeller,
    handlePublishListing,
    handleUpdateListingStatus,
    handleDeleteListing,
    handlePlaceOrder,
    handleUpdateOrderStatus,
    handleSendMessage,
    handleShareListing,
    handleReportConversation,
    handleUploadAvatar,
    handleTogglePreference,
    handleMarkAllNotificationsRead,
    handleMarkNotificationRead,
  } = data;

  const handleOpenListing = (listing) => {
    navigateToScreen('listing-details', { params: { id: listing.id } });
  };

  const handleSelectCategory = (category) => {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.set('category', category);
    routerNavigate(`/search${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const handleSelectSubcategory = (category, subcategory) => {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (subcategory) params.set('sub', subcategory);
    routerNavigate(`/search?${params.toString()}`);
  };

  const handleSearchSubmit = (query) => {
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    routerNavigate(`/search${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const messagesElement = (
    <MessagesRoute
      conversations={conversations}
      mode={mode}
      onSelectConversation={(conversationId) =>
        navigateToScreen('messages', { params: { conversationId } })
      }
      onSendMessage={handleSendMessage}
      onShareListing={handleShareListing}
      onReportConversation={handleReportConversation}
      onOpenSupportBot={() => navigateToScreen('support-chat')}
    />
  );

  return (
    <Routes>
      <Route
        path="/"
        element={
          loadingListings && listings.length === 0 ? (
            <EmptyState
              title="Loading marketplace…"
              description="Fetching listings from MongoDB."
            />
          ) : (
            <HomeScreen
              listings={listings}
              savedIds={savedIds}
              searchQuery={homeSearchQuery}
              onSearchChange={onHomeSearchChange}
              onSearchSubmit={handleSearchSubmit}
              onSelectCategory={handleSelectCategory}
              onOpenCategories={() => navigateToScreen('categories')}
              onOpenListing={handleOpenListing}
              onToggleSave={handleToggleSave}
            />
          )
        }
      />
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route
        path="/categories"
        element={
          <CategoryScreen
            onSelectCategory={handleSelectCategory}
            onSelectSubcategory={handleSelectSubcategory}
          />
        }
      />
      <Route
        path="/search"
        element={
          <SearchRoute
            listings={listings}
            savedIds={savedIds}
            onOpenListing={handleOpenListing}
            onToggleSave={handleToggleSave}
          />
        }
      />
      <Route
        path="/listings/:id"
        element={
          <ListingDetailsRoute
            listings={listings}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onContactSeller={handleContactSeller}
            onBuyNow={(listing) =>
              navigateToScreen('checkout', { params: { id: listing.id } })
            }
          />
        }
      />
      <Route
        path="/listings/:id/edit"
        element={
          <EditListingRoute
            listings={listings}
            loadingListings={loadingListings}
            submitting={publishing}
            onPublish={handlePublishListing}
            onCancelEdit={() => navigateToScreen('my-listings')}
          />
        }
      />
      <Route path="/sell" element={<Navigate to="/sell/animal" replace />} />
      <Route
        path="/sell/animal"
        element={
          <SellScreen
            key="sell-animal-new"
            initialKind="animal"
            submitting={publishing}
            onPublish={handlePublishListing}
          />
        }
      />
      <Route
        path="/sell/product"
        element={
          <SellScreen
            key="sell-product-new"
            initialKind="product"
            submitting={publishing}
            onPublish={handlePublishListing}
          />
        }
      />
      <Route
        path="/saved"
        element={
          <SavedScreen
            listings={listings}
            savedIds={savedIds}
            onOpenListing={handleOpenListing}
            onToggleSave={handleToggleSave}
            onBrowse={() => navigateToScreen('home')}
          />
        }
      />
      <Route
        path="/orders"
        element={
          <OrdersScreen
            orders={orders}
            mode={mode}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onOpenSupport={(order) => {
              const conv = conversations.find((c) => c.listingId === order.listingId);
              navigateToScreen('messages', {
                params: conv ? { conversationId: conv.id } : {},
              });
            }}
          />
        }
      />
      <Route path="/messages" element={messagesElement} />
      <Route path="/messages/:conversationId" element={messagesElement} />
      <Route
        path="/notifications"
        element={
          <NotificationsScreen
            notifications={notifications}
            preferences={notificationPrefs}
            onMarkAllRead={handleMarkAllNotificationsRead}
            onOpenNotification={handleMarkNotificationRead}
            onTogglePreference={handleTogglePreference}
          />
        }
      />
      <Route
        path="/profile"
        element={
          <ProfileScreen
            mode={mode}
            userProfile={resolvedProfile}
            isAuthenticated={isAuthenticated}
            onSwitchMode={onSwitchMode}
            onNavigate={navigateToScreen}
            onOpenAuth={onOpenAuth}
            onLogout={onLogoutWithReset}
            onUploadAvatar={handleUploadAvatar}
            onShowInfo={showToast}
          />
        }
      />
      <Route
        path="/profile/personal-info"
        element={
          <PersonalInfoScreen
            userProfile={resolvedProfile}
            onUserChange={onUserChange}
            onUploadAvatar={handleUploadAvatar}
            onShowInfo={showToast}
          />
        }
      />
      <Route
        path="/profile/location"
        element={
          <LocationScreen
            userProfile={resolvedProfile}
            onUserChange={onUserChange}
            onShowInfo={showToast}
          />
        }
      />
      <Route
        path="/profile/privacy"
        element={
          <PrivacySecurityScreen
            userProfile={resolvedProfile}
            onUserChange={onUserChange}
            onShowInfo={showToast}
            onLogout={onLogoutWithReset}
          />
        }
      />
      <Route
        path="/help"
        element={
          <HelpSupportScreen
            onOpenMessages={() => navigateToScreen('support-chat')}
            onShowInfo={showToast}
          />
        }
      />
      <Route
        path="/help/chat"
        element={
          <SupportChatScreen
            onOpenHelpEmail={() => navigateToScreen('help')}
            onShowInfo={showToast}
          />
        }
      />
      <Route path="/terms" element={<TermsScreen onBack={onBack} />} />
      <Route
        path="/my-listings"
        element={
          <MyListingsScreen
            listings={listings}
            onAddNew={() => navigateToScreen('sell-animal')}
            onEdit={(listing) =>
              navigateToScreen('edit-listing', { params: { id: listing.id } })
            }
            onUpdateStatus={handleUpdateListingStatus}
            onDelete={handleDeleteListing}
          />
        }
      />
      <Route
        path="/checkout/:id"
        element={
          <CheckoutRoute
            listings={listings}
            loadingListings={loadingListings}
            onPlaceOrder={handlePlaceOrder}
          />
        }
      />
      <Route
        path="/order-success/:orderCode"
        element={
          <OrderSuccessRoute
            orders={orders}
            lastOrder={lastOrder}
            onTrackOrder={() => navigateToScreen('orders', { replace: true })}
            onContinueShopping={() => navigateToScreen('home', { replace: true })}
          />
        }
      />
      <Route
        path="/seller"
        element={
          <SellerDashboardScreen
            listings={listings}
            orders={orders}
            conversations={conversations}
            onNavigate={navigateToScreen}
            onSwitchToBuyer={() => onSwitchMode('buyer', { navigateHome: true })}
          />
        }
      />
      <Route path="/login" element={<Navigate to="/" replace />} />
      <Route path="/signup" element={<Navigate to="/" replace />} />
      <Route path="/forgot-password" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
