export default function ListingInfoCards({ listing }) {
  return (
    <>
      <section className="ah-card">
        <h2>{listing.kind === 'product' ? 'Product summary' : 'Animal summary'}</h2>
        <div className="ah-kv-row">
          <span>Seller</span>
          <span>{listing.sellerName}</span>
        </div>
        <div className="ah-kv-row">
          <span>Location • Distance</span>
          <span>
            {listing.location} • {listing.distanceKm} km
          </span>
        </div>
        <div className="ah-kv-row">
          <span>Category</span>
          <span>{listing.subcategory || listing.category}</span>
        </div>
      </section>

      <section className="ah-card">
        <h2>Details</h2>
        <p>{listing.description}</p>
        <div className="ah-divider-line" />
        {listing.kind === 'product' ? (
          <div className="ah-kv-row">
            <span>Pack / quantity</span>
            <span>{listing.quantity || 'Standard pack'}</span>
          </div>
        ) : (
          <>
            <div className="ah-kv-row">
              <span>Breed</span>
              <span>{listing.breed || 'Local breed'}</span>
            </div>
            <div className="ah-kv-row">
              <span>Age / gender</span>
              <span>
                {listing.age || 'N/A'} • {listing.gender || 'N/A'}
              </span>
            </div>
          </>
        )}
        <div className="ah-kv-row">
          <span>Condition</span>
          <span>{listing.condition}</span>
        </div>
        <div className="ah-kv-row">
          <span>Health / product info</span>
          <span>{listing.healthInfo}</span>
        </div>
      </section>
    </>
  );
}
