import { useState } from 'react';
import { api } from '../../../lib/api';
import {
  AvatarDisplay,
  AvatarUploadButton,
  FeedbackBanner,
  PageIntro,
} from '../shared';

export default function PersonalInfoScreen({
  userProfile,
  onUserChange,
  onUploadAvatar,
  onShowInfo,
}) {
  const [fullName, setFullName] = useState(userProfile.fullName || userProfile.name || '');
  const [phone, setPhone] = useState(userProfile.phone || '');
  const [storeName, setStoreName] = useState(userProfile.storeName || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async (event) => {
    event.preventDefault();
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const res = await api.updateProfile({
        fullName: fullName.trim(),
        phone: phone.trim(),
        storeName: storeName.trim(),
      });
      onUserChange?.(res.user);
      onShowInfo('Personal information saved to MongoDB!');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="ah-form" onSubmit={handleSave}>
      <PageIntro
        title="Personal information"
        subtitle="Update your Animal-Hub account details stored in MongoDB"
      />

      <section className="ah-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <AvatarDisplay
            avatarUrl={userProfile.avatarUrl}
            name={userProfile.name}
          />
          <div>
            <AvatarUploadButton
              hasAvatar={Boolean(userProfile.avatarUrl)}
              onUpload={async (file) => {
                setError('');
                await onUploadAvatar(file);
              }}
              onInvalidFile={() =>
                setError('Please select a JPG, PNG, WebP, or GIF image.')
              }
            />
          </div>
        </div>

        <div className="ah-field">
          <label htmlFor="pi-name">Full name</label>
          <input
            id="pi-name"
            type="text"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            required
          />
        </div>

        <div className="ah-field">
          <label htmlFor="pi-email">Email address (verified)</label>
          <input
            id="pi-email"
            type="email"
            value={userProfile.email || ''}
            disabled
          />
        </div>

        <div className="ah-field">
          <label htmlFor="pi-phone">Phone number</label>
          <input
            id="pi-phone"
            type="tel"
            placeholder="Enter your mobile number"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
        </div>

        <div className="ah-field">
          <label htmlFor="pi-store">Business / farm / store name</label>
          <input
            id="pi-store"
            type="text"
            placeholder="e.g. Patel Dairy Farm"
            value={storeName}
            onChange={(event) => setStoreName(event.target.value)}
          />
        </div>

        <FeedbackBanner message={error} />

        <button type="submit" className="ah-btn ah-btn--primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save changes'}
        </button>
      </section>
    </form>
  );
}
