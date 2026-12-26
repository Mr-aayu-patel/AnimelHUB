const PAYMENT_METHODS = ['UPI', 'Cash on delivery', 'Card / NetBanking'];

export default function CheckoutFulfillmentCard({
  fulfillment,
  address,
  contact,
  paymentMethod,
  onFulfillmentChange,
  onAddressChange,
  onContactChange,
  onPaymentChange,
}) {
  return (
    <div className="ah-checkout-main">
      <section className="ah-card">
        <h2>Delivery / pickup</h2>
        <div className="ah-tabs">
          <button
            type="button"
            className={`ah-tab ${fulfillment === 'Pickup' ? 'ah-tab--active' : ''}`}
            onClick={() => onFulfillmentChange('Pickup')}
          >
            Pickup
          </button>
          <button
            type="button"
            className={`ah-tab ${fulfillment === 'Delivery' ? 'ah-tab--active' : ''}`}
            onClick={() => onFulfillmentChange('Delivery')}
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
            onChange={(event) => onAddressChange(event.target.value)}
          />
        </div>

        <div className="ah-field">
          <label htmlFor="chk-contact">Contact details</label>
          <input
            id="chk-contact"
            type="tel"
            placeholder="Mobile number or email"
            value={contact}
            onChange={(event) => onContactChange(event.target.value)}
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
              onClick={() => onPaymentChange(method)}
            >
              {method}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
