import { useState } from 'react';
import { formatINR } from '../../data/marketplaceData';

const PAYMENT_METHODS = ['UPI', 'Cash on delivery', 'Card / NetBanking'];

export default function CheckoutScreen({ listing, onPlaceOrder }) {
  const [quantity, setQuantity] = useState(1);
  const [fulfillment, setFulfillment] = useState('Pickup');
  const [address, setAddress] = useState(listing?.location || 'Nashik, MH');
  const [contact, setContact] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [error, setError] = useState('');

  if (!listing) {
    return (
      <div className="ah-empty-box">
        <h3>Your cart is empty</h3>
        <p>Select a listing first to review your purchase.</p>
      </div>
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
      <div className="ah-page-intro">
        <h1>Checkout</h1>
        <p>Review your purchase</p>
      </div>

      <section className="ah-card">
        <h2>Order summary</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="ah-listing-card__thumb" style={{ width: 56, height: 56, fontSize: 26 }}>
            {listing.emoji}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <strong style={{ display: 'block', fontSize: 14 }}>{listing.title}</strong>
            <span style={{ fontSize: 12, color: '#616b63' }}>{listing.sellerName}</span>
          </div>
          <div className="ah-stepper" aria-label="Quantity">
            <button
              type="button"
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span style={{ fontSize: 13, fontWeight: 700 }}>{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((prev) => prev + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>
        <div className="ah-divider-line" />
        <div className="ah-kv-row">
          <span>Item price × {quantity}</span>
          <span>{formatINR(subtotal)}</span>
        </div>
        <div className="ah-kv-row">
          <span>{fulfillment === 'Delivery' ? 'Local delivery fee' : 'Pickup'}</span>
          <span>{deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}</span>
        </div>
      </section>

      <section className="ah-card">
        <h2>Delivery / pickup</h2>
        <div className="ah-tabs">
          <button
            type="button"
            className={`ah-tab ${fulfillment === 'Pickup' ? 'ah-tab--active' : ''}`}
            onClick={() => setFulfillment('Pickup')}
          >
            Pickup
          </button>
          <button
            type="button"
            className={`ah-tab ${fulfillment === 'Delivery' ? 'ah-tab--active' : ''}`}
            onClick={() => setFulfillment('Delivery')}
          >
            Delivery (+₹350)
          </button>
        </div>

        <div className="ah-field">
          <label htmlFor="chk-address">
            {fulfillment === 'Delivery' ? 'Delivery address' : 'Pickup location'}
          </label>
          <input
            id="chk-address"
            type="text"
            value={address}
            onChange={(event) => {
              setAddress(event.target.value);
              setError('');
            }}
          />
        </div>

        <div className="ah-field">
          <label htmlFor="chk-contact">Contact details</label>
          <input
            id="chk-contact"
            type="tel"
            placeholder="Mobile number or email"
            value={contact}
            onChange={(event) => {
              setContact(event.target.value);
              setError('');
            }}
          />
        </div>
      </section>

      <section className="ah-card">
        <h2>Payment</h2>
        <div className="ah-chip-row">
          {PAYMENT_METHODS.map((method) => (
            <button
              key={method}
              type="button"
              className={`ah-chip ${paymentMethod === method ? 'ah-chip--active' : ''}`}
              onClick={() => setPaymentMethod(method)}
            >
              {method}
            </button>
          ))}
        </div>
        <div className="ah-divider-line" />
        <div className="ah-kv-row" style={{ fontSize: 15 }}>
          <strong>Total amount</strong>
          <span style={{ color: '#1f7333', fontSize: 18 }}>{formatINR(total)}</span>
        </div>
      </section>

      {error && (
        <p className="ah-badge ah-badge--danger" style={{ borderRadius: 10, padding: '8px 12px' }} role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="ah-btn ah-btn--primary">
        Place order • {formatINR(total)}
      </button>
    </form>
  );
}
