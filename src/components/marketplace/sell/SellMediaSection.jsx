const ANIMAL_EMOJIS = ['🐄', '🐐', '🐕', '🐈', '🐓', '🐎'];
const PRODUCT_EMOJIS = ['🌾', '🧴', '🦴', '🧺', '🥣', '💊'];

export default function SellMediaSection({
  kind,
  form,
  maxImages,
  existingImages,
  newFiles,
  onFilePick,
  onRemoveExisting,
  onRemoveNew,
  onUpdateField,
}) {
  const emojis = kind === 'product' ? PRODUCT_EMOJIS : ANIMAL_EMOJIS;
  const totalImages = existingImages.length + newFiles.length;

  return (
    <section className="ah-card">
      <h2>{kind === 'animal' ? 'Photos & location' : 'Media & delivery'}</h2>

      <div className="ah-field">
        <label htmlFor="sell-photos">
          Upload photos (stored in MongoDB, up to {maxImages})
        </label>
        <input
          id="sell-photos"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          multiple
          onChange={onFilePick}
          disabled={totalImages >= maxImages}
          className="ah-file-input"
        />
        {totalImages > 0 && (
          <div className="ah-upload-grid">
            {existingImages.map((img) => (
              <div key={img.id} className="ah-upload-item">
                <img src={img.url} alt="Uploaded listing" />
                <button
                  type="button"
                  className="ah-upload-remove"
                  aria-label="Remove photo"
                  onClick={() => onRemoveExisting(img.id)}
                >
                  ×
                </button>
              </div>
            ))}
            {newFiles.map((item) => (
              <div key={item.previewUrl} className="ah-upload-item">
                <img src={item.previewUrl} alt="Selected listing preview" />
                <button
                  type="button"
                  className="ah-upload-remove"
                  aria-label="Remove selected photo"
                  onClick={() => onRemoveNew(item.previewUrl)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="ah-field">
        <label>Fallback icon (if no photo uploaded)</label>
        <div className="ah-photo-picker" role="group" aria-label="Choose listing icon">
          {emojis.map((emoji) => (
            <button
              key={emoji}
              type="button"
              className={`ah-photo-option ${form.emoji === emoji ? 'ah-photo-option--active' : ''}`}
              onClick={() => onUpdateField('emoji', emoji)}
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
            onChange={(event) => onUpdateField('location', event.target.value)}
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
              onChange={(event) => onUpdateField('sellerName', event.target.value)}
            />
          ) : (
            <select
              id="sell-seller"
              value={form.delivery}
              onChange={(event) => onUpdateField('delivery', event.target.value)}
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
          onChange={(event) => onUpdateField('description', event.target.value)}
        />
      </div>
    </section>
  );
}
