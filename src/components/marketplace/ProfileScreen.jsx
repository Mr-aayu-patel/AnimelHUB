import { ChevronRightIcon, ShieldIcon } from './Icons';

export default function ProfileScreen({
  mode = 'buyer',
  userProfile,
  onSwitchMode,
  onNavigate,
  onOpenAuth,
  onShowInfo,
}) {
  return (
    <>
      <div className="ah-page-intro">
        <h1>{mode === 'seller' ? 'Seller profile' : 'Profile'}</h1>
        <p>Manage your Animal-Hub account</p>
      </div>

      <section className="ah-card">
        <div className="ah-card__header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              className="ah-listing-card__thumb"
              style={{ width: 52, height: 52, fontSize: 24, borderRadius: '50%' }}
              aria-hidden="true"
            >
              {mode === 'seller' ? '🧑‍🌾' : '🐾'}
            </div>
            <div>
              <h2>{userProfile.name}</h2>
              <span style={{ fontSize: 12, color: '#616b63' }}>
                {userProfile.location}
              </span>
            </div>
          </div>
          <span className="ah-badge ah-badge--green">
            <ShieldIcon size={12} /> Verified
          </span>
        </div>

        <div className="ah-tabs" role="tablist" aria-label="Account mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'buyer'}
            className={`ah-tab ${mode === 'buyer' ? 'ah-tab--active' : ''}`}
            onClick={() => onSwitchMode('buyer')}
          >
            Buyer mode
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'seller'}
            className={`ah-tab ${mode === 'seller' ? 'ah-tab--active' : ''}`}
            onClick={() => onSwitchMode('seller')}
          >
            Seller mode
          </button>
        </div>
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
            <span style={{ color: '#1f7333' }}>Verified seller</span>
          </div>
          <div className="ah-kv-row">
            <span>Payment details</span>
            <span>UPI &amp; Bank linked</span>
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

      <section className="ah-card">
        <h2>Account</h2>
        <div>
          <button
            type="button"
            className="ah-list-row"
            onClick={() => onShowInfo('Profile details synced with your Animal-Hub account.')}
          >
            <span>Personal information</span>
            <ChevronRightIcon size={16} />
          </button>
          <button
            type="button"
            className="ah-list-row"
            onClick={() => onNavigate('my-listings')}
          >
            <span>My listings</span>
            <ChevronRightIcon size={16} />
          </button>
          <button
            type="button"
            className="ah-list-row"
            onClick={() => onNavigate('saved')}
          >
            <span>Saved listings</span>
            <ChevronRightIcon size={16} />
          </button>
          <button
            type="button"
            className="ah-list-row"
            onClick={() => onNavigate('orders')}
          >
            <span>Orders &amp; purchases</span>
            <ChevronRightIcon size={16} />
          </button>
        </div>
      </section>

      <section className="ah-card">
        <h2>Settings</h2>
        <div>
          <button
            type="button"
            className="ah-list-row"
            onClick={() => onNavigate('notifications')}
          >
            <span>Notifications</span>
            <ChevronRightIcon size={16} />
          </button>
          <button
            type="button"
            className="ah-list-row"
            onClick={() => onShowInfo(`Primary location set to ${userProfile.location}.`)}
          >
            <span>Location</span>
            <ChevronRightIcon size={16} />
          </button>
          <button
            type="button"
            className="ah-list-row"
            onClick={() => onShowInfo('2-step email OTP verification keeps your account protected.')}
          >
            <span>Privacy &amp; security</span>
            <ChevronRightIcon size={16} />
          </button>
          <button
            type="button"
            className="ah-list-row"
            onClick={() => onShowInfo('Support is available daily via Messages or support@animal-hub.example.')}
          >
            <span>Help &amp; support</span>
            <ChevronRightIcon size={16} />
          </button>
        </div>
      </section>

      <button type="button" className="ah-btn ah-btn--primary" onClick={onOpenAuth}>
        Login / Sign up
      </button>
    </>
  );
}
