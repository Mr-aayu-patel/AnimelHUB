import { useState } from 'react';
import CheckoutFulfillmentCard from './CheckoutFulfillmentCard';
import CheckoutSummaryCard from './CheckoutSummaryCard';
import { EmptyState, PageIntro } from '../shared';

export default function CheckoutScreen({ listing, onPlaceOrder }) {
  const [quantity, setQuantity] = useState(1);
  const [fulfillment, setFulfillment] = useState('Pickup');
  const [address, setAddress] = useState(listing?.location || 'Nashik, MH');
  const [contact, setContact] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [error, setError] = useState('');

  if (!listing) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="Select a listing first to review your purchase."
      />
    );
  }

  const deliveryFee = fulfillment === 'Delivery' ? 350 : 0;
  const subtotal = listing.price * quantity;
  const total = subtotal + deliveryFee;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!address.trim()) {
      setError('Please enter a delivery address or pickup location.');
      return;
    }
    if (!contact.trim()) {
      setError('Please add your contact number so the seller can reach you.');
      return;
    }
    onPlaceOrder({
      listing,
      quantity,
      fulfillment,
      address: address.trim(),
      contact: contact.trim(),
      paymentMethod,
      total,
    });
  };

  return (
    <form className="ah-form" onSubmit={handleSubmit}>
      <PageIntro title="Checkout" subtitle="Review your purchase" />

      <div className="ah-checkout-layout">
        <CheckoutFulfillmentCard
          fulfillment={fulfillment}
          address={address}
          contact={contact}
          paymentMethod={paymentMethod}
          onFulfillmentChange={setFulfillment}
          onAddressChange={(value) => {
            setAddress(value);
            setError('');
          }}
          onContactChange={(value) => {
            setContact(value);
            setError('');
          }}
          onPaymentChange={setPaymentMethod}
        />

        <CheckoutSummaryCard
          listing={listing}
          quantity={quantity}
          fulfillment={fulfillment}
          subtotal={subtotal}
          deliveryFee={deliveryFee}
          total={total}
          error={error}
          onQuantityChange={setQuantity}
        />
      </div>
    </form>
  );
}
