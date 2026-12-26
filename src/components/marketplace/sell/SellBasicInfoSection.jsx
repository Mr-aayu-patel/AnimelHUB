export default function SellBasicInfoSection({ kind, form, onUpdateField }) {
  return (
    <section className="ah-card">
      <h2>{kind === 'animal' ? 'Basic information' : 'Product details'}</h2>

      <div className="ah-field">
        <label htmlFor="sell-title">
          {kind === 'animal' ? 'Animal type / title' : 'Product name'}
        </label>
        <input
          id="sell-title"
          type="text"
          placeholder={
            kind === 'animal' ? 'e.g. Gir Cow, Boer Goat' : 'e.g. Organic cattle feed'
          }
          value={form.title}
          onChange={(event) => onUpdateField('title', event.target.value)}
        />
      </div>

      {kind === 'animal' ? (
        <>
          <div className="ah-field-grid">
            <div className="ah-field">
              <label htmlFor="sell-category">Category</label>
              <select
                id="sell-category"
                value={form.category}
                onChange={(event) => onUpdateField('category', event.target.value)}
              >
                <option value="livestock">Livestock</option>
                <option value="pets">Pets</option>
              </select>
            </div>
            <div className="ah-field">
              <label htmlFor="sell-gender">Gender</label>
              <select
                id="sell-gender"
                value={form.gender}
                onChange={(event) => onUpdateField('gender', event.target.value)}
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Pair / Mixed">Pair / Mixed</option>
              </select>
            </div>
          </div>
          <div className="ah-field-grid">
            <div className="ah-field">
              <label htmlFor="sell-breed">Breed</label>
              <input
                id="sell-breed"
                type="text"
                placeholder="e.g. Murrah / Indie"
                value={form.breed}
                onChange={(event) => onUpdateField('breed', event.target.value)}
              />
            </div>
            <div className="ah-field">
              <label htmlFor="sell-age">Age</label>
              <input
                id="sell-age"
                type="text"
                placeholder="e.g. 2 years"
                value={form.age}
                onChange={(event) => onUpdateField('age', event.target.value)}
              />
            </div>
          </div>
        </>
      ) : (
        <div className="ah-field-grid">
          <div className="ah-field">
            <label htmlFor="sell-subcategory">Category</label>
            <select
              id="sell-subcategory"
              value={form.subcategory}
              onChange={(event) => onUpdateField('subcategory', event.target.value)}
            >
              <option value="Feed & nutrition">Feed &amp; nutrition</option>
              <option value="Accessories">Accessories</option>
              <option value="Health products">Health products</option>
            </select>
          </div>
          <div className="ah-field">
            <label htmlFor="sell-quantity">Quantity</label>
            <input
              id="sell-quantity"
              type="text"
              placeholder="e.g. 50 kg bag"
              value={form.quantity}
              onChange={(event) => onUpdateField('quantity', event.target.value)}
            />
          </div>
        </div>
      )}

      <div className="ah-field-grid">
        <div className="ah-field">
          <label htmlFor="sell-price">Price (₹)</label>
          <input
            id="sell-price"
            type="number"
            min="1"
            placeholder="e.g. 15000"
            value={form.price}
            onChange={(event) => onUpdateField('price', event.target.value)}
          />
        </div>
        <div className="ah-field">
          <label htmlFor="sell-condition">Condition</label>
          <input
            id="sell-condition"
            type="text"
            value={form.condition}
            onChange={(event) => onUpdateField('condition', event.target.value)}
          />
        </div>
      </div>
    </section>
  );
}
