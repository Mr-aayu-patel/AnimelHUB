import { useState } from 'react';
import { api } from '../../../lib/api';
import { ShieldIcon } from '../shared/Icons';
import { FeedbackBanner, PageIntro, StatusBadge } from '../shared';

export default function PrivacySecurityScreen({
  userProfile,
  onUserChange,
  onShowInfo,
  onLogout,
}) {
  const isGoogleOnly = userProfile.authProvider === 'google';
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleChangePassword = async (event) => {
    event.preventDefault();
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('New passwords do not match.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const res = await api.changePassword({
        currentPassword,
        newPassword,
        confirmPassword,
      });
      onUserChange?.(res.user);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      onShowInfo(res.message || 'Password updated successfully.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="ah-form">
      <PageIntro
        title="Privacy & security"
        subtitle="Manage your sign-in method, password, and active session"
      />

      <section className="ah-card">
        <div className="ah-card__header">
          <h2>Account security</h2>
          <StatusBadge variant="green">
            <ShieldIcon size={12} /> Protected
          </StatusBadge>
        </div>
        <div className="ah-kv-row">
          <span>Email verification</span>
          <span style={{ color: '#1f7333' }}>Verified</span>
        </div>
        <div className="ah-kv-row">
          <span>Sign-in method</span>
          <span>
            {userProfile.authProvider === 'both'
              ? 'Email + Google'
              : userProfile.authProvider === 'google'
                ? 'Google Sign-In'
                : 'Email & Password'}
          </span>
        </div>
        <div className="ah-kv-row">
          <span>Session persistence</span>
          <span>1-year stay signed in</span>
        </div>
      </section>

      <form className="ah-card" onSubmit={handleChangePassword}>
        <h2>{isGoogleOnly ? 'Set a password' : 'Change password'}</h2>

        {!isGoogleOnly && (
          <div className="ah-field">
            <label htmlFor="sec-current">Current password</label>
            <input
              id="sec-current"
              type="password"
              autoComplete="current-password"
              value={currentPassword}
              onChange={(event) => {
                setCurrentPassword(event.target.value);
                setError('');
              }}
              required
            />
          </div>
        )}

        <div className="ah-field">
          <label htmlFor="sec-new">New password</label>
          <input
            id="sec-new"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={newPassword}
            onChange={(event) => {
              setNewPassword(event.target.value);
              setError('');
            }}
            minLength="8"
            required
          />
        </div>

        <div className="ah-field">
          <label htmlFor="sec-confirm">Confirm new password</label>
          <input
            id="sec-confirm"
            type="password"
            autoComplete="new-password"
            placeholder="Re-enter new password"
            value={confirmPassword}
            onChange={(event) => {
              setConfirmPassword(event.target.value);
              setError('');
            }}
            minLength="8"
            required
          />
        </div>

        <FeedbackBanner message={error} />

        <button type="submit" className="ah-btn ah-btn--primary" disabled={saving}>
          {saving ? 'Updating…' : isGoogleOnly ? 'Set password' : 'Update password'}
        </button>
      </form>

      <section className="ah-card">
        <h2>Session</h2>
        <p>You stay signed in across refreshes and restarts until you log out.</p>
        <button type="button" className="ah-btn ah-btn--danger" onClick={onLogout}>
          Log out of this device
        </button>
      </section>
    </div>
  );
}
