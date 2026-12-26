import { useParams, useSearchParams } from 'react-router-dom';
import CheckoutScreen from '../checkout/CheckoutScreen';
import ListingDetailsScreen from '../listing/ListingDetailsScreen';
import MessagesScreen from '../messages/MessagesScreen';
import OrderSuccessScreen from '../orders/OrderSuccessScreen';
import SearchResultsScreen from '../search/SearchResultsScreen';
import SellScreen from '../sell/SellScreen';
import { EmptyState } from '../shared';

export function ListingDetailsRoute({ listings, savedIds, ...props }) {
  const { id } = useParams();
  const listing = listings.find((item) => item.id === id) || null;
  const isSaved = listing ? savedIds.includes(listing.id) : false;
  return <ListingDetailsScreen key={id} listing={listing} isSaved={isSaved} {...props} />;
}

export function EditListingRoute({ listings, loadingListings, ...props }) {
  const { id } = useParams();
  const listing = listings.find((item) => item.id === id) || null;
  if (loadingListings && !listing) {
    return (
      <EmptyState
        title="Loading listing…"
        description="Fetching details from MongoDB."
      />
    );
  }
  return (
    <SellScreen
      key={`edit-${id}-${listing ? 'loaded' : 'missing'}`}
      initialKind={listing?.kind || 'animal'}
      editingListing={listing}
      {...props}
    />
  );
}

export function CheckoutRoute({ listings, loadingListings, onPlaceOrder }) {
  const { id } = useParams();
  const listing = listings.find((item) => item.id === id) || null;
  if (loadingListings && !listing) {
    return (
      <EmptyState
        title="Loading checkout…"
        description="Fetching listing from MongoDB."
      />
    );
  }
  return <CheckoutScreen key={id} listing={listing} onPlaceOrder={onPlaceOrder} />;
}

export function OrderSuccessRoute({ orders, lastOrder, ...props }) {
  const { orderCode } = useParams();
  const order =
    orders.find((item) => item.id === orderCode) ||
    (lastOrder?.id === orderCode ? lastOrder : null) ||
    lastOrder;
  return <OrderSuccessScreen order={order} {...props} />;
}

export function MessagesRoute({ conversations, ...props }) {
  const { conversationId } = useParams();
  const activeId = conversationId || conversations[0]?.id || null;
  return (
    <MessagesScreen
      conversations={conversations}
      selectedConversationId={activeId}
      {...props}
    />
  );
}

export function SearchRoute({ listings, savedIds, onOpenListing, onToggleSave }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const category = searchParams.get('category') || 'all';
  const subcategory = searchParams.get('sub') || '';

  const handleSearchChange = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set('q', value);
    else next.delete('q');
    setSearchParams(next, { replace: true });
  };

  return (
    <SearchResultsScreen
      key={`${category}-${subcategory}`}
      listings={listings}
      savedIds={savedIds}
      initialQuery={q}
      initialCategory={category}
      initialSubcategory={subcategory}
      onSearchChange={handleSearchChange}
      onOpenListing={onOpenListing}
      onToggleSave={onToggleSave}
    />
  );
}
