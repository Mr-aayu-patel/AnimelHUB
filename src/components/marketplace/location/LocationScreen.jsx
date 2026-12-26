import { useState } from 'react';
import { api } from '../../../lib/api';
import { MapPinIcon } from '../shared/Icons';
import QuickLocationChips from './QuickLocationChips';
import { FeedbackBanner, PageIntro } from '../shared';

export default function LocationScreen({ userProfile, onUserChange, onShowInfo }) {
  const [location, setLocation] = useState(userProfile.location || 'Nashik, MH');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmed = location.trim();
    if (!trimmed) {
      setError('Please enter your city or area.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const res = await api.updateProfile({ location: trimmed });
      onUserChange?.(res.user);
      setLocation(trimmed);
      onShowInfo(`Location updated to ${trimmed}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="ah-form" onSubmit={handleSubmit}>
      <PageIntro
        title="Location"
        subtitle="Set your primary city or village to see nearby listings"
      />

      <section className="ah-card">
        <h2>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <MapPinIcon size={17} /> Current location
          </span>
        </h2>

        <div className="ah-field">
          <label htmlFor="loc-input">City, district, or area</label>
          <input
            id="loc-input"
            type="text"
            placeholder="e.g. Nashik, MH"
            value={location}
            onChange={(event) => {
              setLocation(event.target.value);
              setError('');
            }}
          />
        </div>

        <QuickLocationChips selected={location} onSelect={setLocation} />

        <FeedbackBanner message={error} />

        <button type="submit" className="ah-btn ah-btn--primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save location'}
        </button>
      </section>
    </form>
  );
}
