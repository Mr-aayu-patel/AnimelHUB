import { useCallback, useEffect, useState } from 'react';
import {
  INITIAL_NOTIFICATION_PREFS,
  formatINR,
} from '../../../data/marketplaceData';
import { api } from '../../../lib/api';

export function useMarketplaceData({
  currentUser,
  authReady,
  onUserChange,
  showToast,
  navigateToScreen,
}) {
  const [listings, setListings] = useState([]);
  const [savedIds, setSavedIds] = useState([]);
  const [orders, setOrders] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [notificationPrefs, setNotificationPrefs] = useState(
    INITIAL_NOTIFICATION_PREFS,
  );
  const [loadingListings, setLoadingListings] = useState(true);
  const [dbError, setDbError] = useState('');
  const [publishing, setPublishing] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  const loadListings = useCallback(async () => {
    setLoadingListings(true);
    try {
      const data = await api.getListings();
      setListings(data.listings || []);
      setDbError('');
    } catch (error) {
      setDbError(error.message);
    } finally {
      setLoadingListings(false);
    }
  }, []);

  const loadPrivateData = useCallback(async () => {
    if (!currentUser) {
      setSavedIds([]);
      setOrders([]);
      setConversations([]);
      setNotifications([]);
      setNotificationPrefs(INITIAL_NOTIFICATION_PREFS);
      return;
    }

    setSavedIds(currentUser.savedListingIds || []);
    setNotificationPrefs(
      currentUser.notificationPrefs || INITIAL_NOTIFICATION_PREFS,
    );

    try {
      const [ordersRes, convsRes, notifsRes] = await Promise.all([
        api.getOrders(),
        api.getConversations(),
        api.getNotifications(),
      ]);
      setOrders(ordersRes.orders || []);
      setConversations(convsRes.conversations || []);
      setNotifications(notifsRes.notifications || []);
    } catch (error) {
      setDbError(error.message);
    }
  }, [currentUser]);

  useEffect(() => {
    if (!authReady) return;
    loadListings();
  }, [authReady, currentUser?.id, loadListings]);

  useEffect(() => {
    if (!authReady) return;
    loadPrivateData();
  }, [authReady, loadPrivateData]);

  const handleToggleSave = async (listingId) => {
    try {
      const res = await api.toggleSaved(listingId);
      setSavedIds(res.savedListingIds);
      showToast(res.saved ? 'Saved listing' : 'Removed from saved');
    } catch (error) {
      showToast(error.message);
    }
  };

  const handleContactSeller = async (listing) => {
    try {
      const res = await api.startConversation(listing.id);
      const conv = res.conversation;
      setConversations((prev) => {
        const exists = prev.some((item) => item.id === conv.id);
        return exists
          ? prev.map((item) => (item.id === conv.id ? conv : item))
          : [conv, ...prev];
      });
      navigateToScreen('messages', { params: { conversationId: conv.id } });
    } catch (error) {
      showToast(error.message);
    }
  };

  const handlePublishListing = async (listingData, imageFiles = []) => {
    setPublishing(true);
    try {
      let uploadedIds = [];
      if (imageFiles.length > 0) {
        const uploadRes = await api.uploadImages(imageFiles);
        uploadedIds = (uploadRes.images || []).map((img) => img.id);
      }

      const payload = {
        ...listingData,
        imageIds: [...(listingData.existingImageIds || []), ...uploadedIds],
      };
      delete payload.existingImageIds;

      const isEdit = Boolean(listingData.id);
      const res = isEdit
        ? await api.updateListing(listingData.id, payload)
        : await api.createListing(payload);

      const saved = res.listing;
      setListings((prev) =>
        isEdit
          ? prev.map((item) => (item.id === saved.id ? saved : item))
          : [saved, ...prev],
      );
      await loadPrivateData();
      showToast(
        isEdit
          ? 'Listing updated in MongoDB'
          : 'Listing & photos saved to MongoDB!',
      );
      navigateToScreen('my-listings');
    } catch (error) {
      showToast(error.message);
    } finally {
      setPublishing(false);
    }
  };

  const handleUpdateListingStatus = async (listingId, nextStatus) => {
    try {
      const res = await api.updateListing(listingId, { status: nextStatus });
      setListings((prev) =>
        prev.map((item) => (item.id === listingId ? res.listing : item)),
      );
      showToast(
        nextStatus === 'active'
          ? 'Listing resumed'
          : nextStatus === 'paused'
            ? 'Listing paused'
            : 'Listing marked as sold',
      );
    } catch (error) {
      showToast(error.message);
    }
  };

  const handleDeleteListing = async (listingId) => {
    try {
      await api.deleteListing(listingId);
      setListings((prev) => prev.filter((item) => item.id !== listingId));
      setSavedIds((prev) => prev.filter((id) => id !== listingId));
      showToast('Listing and photos deleted');
    } catch (error) {
      showToast(error.message);
    }
  };

  const handlePlaceOrder = async ({
    listing,
    quantity,
    fulfillment,
    address,
    contact,
    paymentMethod,
  }) => {
    try {
      const res = await api.createOrder({
        listingId: listing.id,
        quantity,
        fulfillment,
        address,
        contact,
        paymentMethod,
      });
      setOrders((prev) => [res.order, ...prev]);
      setLastOrder(res.order);
      await loadPrivateData();
      navigateToScreen('order-success', { params: { orderCode: res.order.id } });
    } catch (error) {
      showToast(error.message);
    }
  };

  const handleUpdateOrderStatus = async (orderId, status) => {
    try {
      const res = await api.updateOrderStatus(orderId, status);
      setOrders((prev) =>
        prev.map((order) => (order.id === orderId ? res.order : order)),
      );
      showToast(`Order #${orderId} marked ${status}`);
    } catch (error) {
      showToast(error.message);
    }
  };

  const handleSendMessage = async (conversationId, text) => {
    try {
      const res = await api.sendMessage(conversationId, text);
      setConversations((prev) =>
        prev.map((conv) => (conv.id === conversationId ? res.conversation : conv)),
      );
    } catch (error) {
      showToast(error.message);
    }
  };

  const handleShareListing = (conv) => {
    const listing = listings.find((item) => item.id === conv.listingId);
    const label = listing
      ? `Shared listing: ${listing.title} (${formatINR(listing.price)})`
      : `Shared listing: ${conv.listingLabel}`;
    handleSendMessage(conv.id, label);
    showToast('Listing shared in chat');
  };

  const handleReportConversation = async (conversationId) => {
    try {
      const res = await api.reportConversation(conversationId);
      setConversations((prev) =>
        prev.map((conv) => (conv.id === conversationId ? res.conversation : conv)),
      );
      showToast('Conversation reported to Animal-Hub safety team');
    } catch (error) {
      showToast(error.message);
    }
  };

  const handleUploadAvatar = async (file) => {
    try {
      const res = await api.uploadAvatar(file);
      onUserChange?.(res.user);
      showToast('Profile photo saved to MongoDB!');
    } catch (error) {
      showToast(error.message);
    }
  };

  const handleTogglePreference = async (key) => {
    const nextPrefs = { ...notificationPrefs, [key]: !notificationPrefs[key] };
    setNotificationPrefs(nextPrefs);
    try {
      await api.updatePreferences(nextPrefs);
    } catch (error) {
      setNotificationPrefs(notificationPrefs);
      showToast(error.message);
    }
  };

  const handleMarkAllNotificationsRead = async () => {
    try {
      await api.markAllNotificationsRead();
      setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
      showToast('All notifications marked read');
    } catch (error) {
      showToast(error.message);
    }
  };

  const handleMarkNotificationRead = async (item) => {
    try {
      await api.markNotificationRead(item.id);
      setNotifications((prev) =>
        prev.map((entry) =>
          entry.id === item.id ? { ...entry, read: true } : entry,
        ),
      );
    } catch {
      // Continue navigating even if read status update fails.
    }
    if (item.target) navigateToScreen(item.target);
  };

  const retryAll = () => {
    loadListings();
    loadPrivateData();
  };

  return {
    listings,
    savedIds,
    orders,
    conversations,
    notifications,
    notificationPrefs,
    loadingListings,
    dbError,
    publishing,
    lastOrder,
    retryAll,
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
  };
}
