export default function SellerQuickActions({ onNavigate }) {
  return (
    <section className="ah-card">
      <h2>Quick actions</h2>
      <div className="ah-btn-row">
        <button
          type="button"
          className="ah-btn ah-btn--primary"
          onClick={() => onNavigate('sell-animal')}
        >
          + Sell Animal
        </button>
        <button
          type="button"
          className="ah-btn ah-btn--secondary"
          onClick={() => onNavigate('sell-product')}
        >
          + Sell Product
        </button>
      </div>
    </section>
  );
}
