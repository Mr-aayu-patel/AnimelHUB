import { useState } from 'react';
import { formatINR } from '../../data/marketplaceData';

const ANIMAL_EMOJIS = ['🐄', '🐐', '🐕', '🐈', '🐓', '🐎'];
const PRODUCT_EMOJIS = ['🌾', '🧴', '🦴', '🧺', '🥣', '💊'];

export default function SellScreen({
  initialKind = 'animal',
  editingListing = null,
  onPublish,
  onCancelEdit,
}) {
  const [kind, setKind] = useState(editingListing?.kind || initialKind);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [form, setForm] = useState(() => ({
    title: editingListing?.title || '',
    category: editingListing?.category || (initialKind === 'product' ? 'products' : 'livestock'),
    subcategory:
      editingListing?.subcategory ||
      (initialKind === 'product' ? 'Feed & nutrition' : 'Cows & buffalo'),
    breed: editingListing?.breed || '',
    age: editingListing?.age || '',
    gender: editingListing?.gender || 'Female',
    condition: editingListing?.condition || (initialKind === 'product' ? 'Fresh stock' : 'Healthy & vaccinated'),
    quantity: editingListing?.quantity || '50 kg bag',
    price: editingListing?.price ? String(editingListing.price) : '',
    location: editingListing?.location || 'Nashik, MH',
    delivery: editingListing?.delivery || 'Pickup & local delivery',
    sellerName: editingListing?.sellerName || 'My Farm Store',
    description: editingListing?.description || '',
    emoji: editingListing?.emoji || (initialKind === 'product' ? '🌾' : '🐄'),
  }));
  const [error, setError] = useState('');

  const switchKind = (nextKind) => {
    setKind(nextKind);
    setPreviewOpen(false);
    setForm((prev) => ({
      ...prev,
      category: nextKind === 'product' ? 'products' : 'livestock',
      subcategory: nextKind === 'product' ? 'Feed & nutrition' : 'Cows & buffalo',
      emoji: nextKind === 'product' ? '🌾' : '🐄',
    }));
  };

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError('');
  };

  const validate = () => {
    if (!form.title.trim()) {
      setError(kind === 'animal' ? 'Please enter an animal title/type.' : 'Please enter a product name.');
      return false;
    }
    if (!form.price || Number(form.price) <= 0) {
      setError('Please enter a valid price greater than 0.');
      return false;
    }
    if (!form.location.trim()) {
      setError('Please set a pickup or listing location.');
      return false;
    }
    return true;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    onPublish({
      id: editingListing?.id || `lst-${Date.now()}`,
      kind,
      category: kind === 'product' ? 'products' : form.category,
      subcategory: form.subcategory,
      title: form.title.trim(),
      subtitle: editingListing?.subtitle || (kind === 'product' ? form.quantity : 'Local seller'),
      emoji: form.emoji,
      price: Number(form.price),
      location: form.location.trim(),
      distanceKm: editingListing?.distanceKm ?? 1.5,
      verified: editingListing?.verified ?? true,
      availability: kind === 'product' ? `${form.quantity} available` : 'Available now',
      status: editingListing?.status || 'active',
      breed: kind === 'animal' ? form.breed || 'Local breed' : undefined,
      age: kind === 'animal' ? form.age || 'N/A' : undefined,
      gender: kind === 'animal' ? form.gender : undefined,
      quantity: kind === 'product' ? form.quantity : undefined,
      condition: form.condition || 'Good',
      delivery: form.delivery,
      healthInfo:
        editingListing?.healthInfo ||
        (kind === 'product'
          ? 'Fresh quality animal product stored safely.'
          : 'Seller confirmed good health and active feeding.'),
      description:
        form.description.trim() ||
        (kind === 'product'
          ? `Quality ${form.title.trim()} available via ${form.delivery.toLowerCase()}.`
          : `Healthy ${form.title.trim()} listed by ${form.sellerName}.`),
      sellerName: form.sellerName.trim() || 'Animal-Hub Seller',
      sellerSince: editingListing?.sellerSince || '2026',
      isMine: true,
    });
  };

  const emojis = kind === 'product' ? PRODUCT_EMOJIS : ANIMAL_EMOJIS;

  return (
    <>
      <div className="ah-page-intro">
        <h1>{editingListing ? 'Edit listing' : kind === 'animal' ? 'Sell animal' : 'Sell product'}</h1>
        <p>
          {kind === 'animal' ? 'Create a new listing' : 'List animal-related products'}
        </p>
      </div>

      {!editingListing && (
        <div className="ah-tabs" role="tablist" aria-label="Listing type">
          <button
            type="button"
            role="tab"
            aria-selected={kind === 'animal'}
            className={`ah-tab ${kind === 'animal' ? 'ah-tab--active' : ''}`}
            onClick={() => switchKind('animal')}
          >
            Sell Animal
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={kind === 'product'}
            className={`ah-tab ${kind === 'product' ? 'ah-tab--active' : ''}`}
            onClick={() => switchKind('product')}
          >
            Sell Product
          </button>
        </div>
      )}

      <form className="ah-form" onSubmit={handleSubmit}>
        <section className="ah-card">
          <h2>{kind === 'animal' ? 'Basic information' : 'Product details'}</h2>

          <div className="ah-field">
            <label htmlFor="sell-title">{kind === 'animal' ? 'Animal type / title' : 'Product name'}</label>
            <input
              id="sell-title"
              type="text"
              placeholder={kind === 'animal' ? 'e.g. Gir Cow, Boer Goat' : 'e.g. Organic cattle feed'}
              value={form.title}
              onChange={(event) => updateField('title', event.target.value)}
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
                    onChange={(event) => updateField('category', event.target.value)}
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
                    onChange={(event) => updateField('gender', event.target.value)}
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
                    onChange={(event) => updateField('breed', event.target.value)}
                  />
                </div>
                <div className="ah-field">
                  <label htmlFor="sell-age">Age</label>
                  <input
                    id="sell-age"
                    type="text"
                    placeholder="e.g. 2 years"
                    value={form.age}
                    onChange={(event) => updateField('age', event.target.value)}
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
                  onChange={(event) => updateField('subcategory', event.target.value)}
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
                  onChange={(event) => updateField('quantity', event.target.value)}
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
                onChange={(event) => updateField('price', event.target.value)}
              />
            </div>
            <div className="ah-field">
              <label htmlFor="sell-condition">Condition</label>
              <input
                id="sell-condition"
                type="text"
                value={form.condition}
                onChange={(event) => updateField('condition', event.target.value)}
              />
            </div>
          </div>
        </section>

        <section className="ah-card">
          <h2>{kind === 'animal' ? 'Photos & location' : 'Media & delivery'}</h2>

          <div className="ah-field">
            <label>Choose photo icon</label>
            <div className="ah-photo-picker" role="group" aria-label="Choose listing icon">
              {emojis.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  className={`ah-photo-option ${form.emoji === emoji ? 'ah-photo-option--active' : ''}`}
                  onClick={() => updateField('emoji', emoji)}
                  aria-label={`Select ${emoji}`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <div className="ah-field-grid">
            <div className="ah-field">
              <label htmlFor="sell-location">Location</label>
              <input
                id="sell-location"
                type="text"
                placeholder="City / area"
                value={form.location}
                onChange={(event) => updateField('location', event.target.value)}
              />
            </div>
            <div className="ah-field">
              <label htmlFor="sell-seller">
                {kind === 'animal' ? 'Seller details' : 'Delivery / pickup'}
              </label>
              {kind === 'animal' ? (
                <input
                  id="sell-seller"
                  type="text"
                  value={form.sellerName}
                  onChange={(event) => updateField('sellerName', event.target.value)}
                />
              ) : (
                <select
                  id="sell-seller"
                  value={form.delivery}
                  onChange={(event) => updateField('delivery', event.target.value)}
                >
                  <option value="Pickup & local delivery">Pickup &amp; local delivery</option>
                  <option value="Pickup only">Pickup only</option>
                  <option value="Local delivery">Local delivery</option>
                </select>
              )}
            </div>
          </div>

          <div className="ah-field">
            <label htmlFor="sell-desc">Description</label>
            <textarea
              id="sell-desc"
              rows={3}
              placeholder="Share health details, usage, or visit hours..."
              value={form.description}
              onChange={(event) => updateField('description', event.target.value)}
            />
          </div>
        </section>

        {previewOpen && (
          <section className="ah-card" aria-label="Listing preview">
            <span className="ah-badge ah-badge--green" style={{ width: 'fit-content' }}>
              Preview listing
            </span>
            <div className="ah-listing-card" style={{ padding: 0, boxShadow: 'none', border: 0 }}>
              <div className="ah-listing-card__thumb">{form.emoji}</div>
              <div className="ah-listing-card__body">
                <span className="ah-listing-card__title">
                  {form.title || 'Untitled listing'}
                </span>
                <span className="ah-listing-card__meta">
                  {form.location || 'Location pending'} • {form.condition}
                </span>
                <span className="ah-listing-card__price">
                  {form.price ? formatINR(form.price) : '₹0'}
                </span>
              </div>
            </div>
          </section>
        )}

        {error && (
          <p className="ah-badge ah-badge--danger" style={{ borderRadius: 10, padding: '8px 12px' }} role="alert">
            {error}
          </p>
        )}

        <section className="ah-card">
          <h2>Publish</h2>
          <div className="ah-btn-row">
            <button
              type="button"
              className="ah-btn ah-btn--outline"
              onClick={() => setPreviewOpen((prev) => !prev)}
            >
              {previewOpen ? 'Hide preview' : 'Preview listing'}
            </button>
            <button type="submit" className="ah-btn ah-btn--primary">
              {editingListing
                ? 'Save changes'
                : kind === 'animal'
                  ? 'Publish listing'
                  : 'Publish product'}
            </button>
          </div>
          {editingListing && (
            <button type="button" className="ah-btn ah-btn--outline" onClick={onCancelEdit}>
              Cancel editing
            </button>
          )}
        </section>
      </form>
    </>
  );
}
