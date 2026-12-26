import { ShieldIcon } from '../shared/Icons';
import {
  AvatarDisplay,
  AvatarUploadButton,
  MenuSectionCard,
  PageIntro,
  SegmentedTabs,
  StatusBadge,
} from '../shared';

const ACCOUNT_MODE_TABS = [
  { id: 'buyer', label: 'Buyer mode' },
  { id: 'seller', label: 'Seller mode' },
];

const ACCOUNT_ITEMS = [
  { target: 'personal-info', label: 'Personal information' },
  { target: 'my-listings', label: 'My listings' },
  { target: 'saved', label: 'Saved listings' },
  { target: 'orders', label: 'Orders & purchases' },
];

const SETTINGS_ITEMS = [
  { target: 'notifications', label: 'Notifications' },
  { target: 'location', label: 'Location' },
  { target: 'privacy', label: 'Privacy & security' },
  { target: 'help', label: 'Help & support' },
];

export default function ProfileScreen({
  mode = 'buyer',
  userProfile,
  isAuthenticated = false,
  onSwitchMode,
  onNavigate,
  onOpenAuth,
  onLogout,
  onUploadAvatar,
  onShowInfo,
}) {
  return (
    <>
      <PageIntro
        title={mode === 'seller' ? 'Seller profile' : 'Profile'}
        subtitle="Manage your Animal-Hub account"
      />

      <section className="ah-card">
        <div className="ah-card__header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <AvatarDisplay
              avatarUrl={userProfile.avatarUrl}
              name={userProfile.name}
              fallbackEmoji={mode === 'seller' ? '🧑‍🌾' : '🐾'}
            />
            <div>
              <h2>{userProfile.name}</h2>
              <span style={{ fontSize: 12, color: '#616b63' }}>
                {isAuthenticated ? userProfile.email : userProfile.location}
              </span>
            </div>
          </div>
          <StatusBadge variant={isAuthenticated ? 'green' : 'muted'}>
            <ShieldIcon size={12} /> {isAuthenticated ? 'Verified' : 'Guest'}
          </StatusBadge>
        </div>

        {isAuthenticated && (
          <AvatarUploadButton
            hasAvatar={Boolean(userProfile.avatarUrl)}
            onUpload={onUploadAvatar}
            onInvalidFile={onShowInfo}
            uploadLabel="Upload profile photo"
            changeLabel="Change photo"
            uploadingLabel="Uploading photo…"
            style={{ width: 'fit-content' }}
          />
        )}

        <SegmentedTabs
          options={ACCOUNT_MODE_TABS}
          value={mode}
          onChange={onSwitchMode}
          ariaLabel="Account mode"
        />
      </section>

      {mode === 'seller' && (
        <section className="ah-card">
          <h2>Seller details</h2>
          <div className="ah-kv-row">
            <span>Business / store</span>
            <span>{userProfile.storeName}</span>
          </div>
          <div className="ah-kv-row">
            <span>Verification status</span>
            <span style={{ color: '#1f7333' }}>
              {isAuthenticated ? 'Verified seller' : 'Sign in to verify'}
            </span>
          </div>
          <div className="ah-kv-row">
            <span>Payment details</span>
            <span>UPI &amp; Bank ready</span>
          </div>
          <button
            type="button"
            className="ah-btn ah-btn--secondary ah-btn--sm"
            onClick={() => onNavigate('seller-dashboard')}
          >
            Open Seller Dashboard
          </button>
        </section>
      )}

      <div className="ah-profile-grid">
        <MenuSectionCard
          title="Account"
          items={ACCOUNT_ITEMS}
          onNavigate={onNavigate}
        />
        <MenuSectionCard
          title="Settings"
          items={SETTINGS_ITEMS}
          onNavigate={onNavigate}
        />
      </div>

      {isAuthenticated ? (
        <button type="button" className="ah-btn ah-btn--danger" onClick={onLogout}>
          Log out
        </button>
      ) : (
        <button
          type="button"
          className="ah-btn ah-btn--primary"
          onClick={() => onOpenAuth('login')}
        >
          Login / Sign up
        </button>
      )}
    </>
  );
}
