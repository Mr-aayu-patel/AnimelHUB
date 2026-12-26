import { useState } from 'react';
import { api } from '../../lib/api';
import { FormField } from '../common';
import AuthMessage from './AuthMessage';
import { useCooldown } from './useCooldown';
import { isValidEmail, isValidOtp } from './validation';

export default function ForgotPasswordForm({
  initialEmail = '',
  message = '',
  messageType = 'error',
  onMessage,
  onResetSuccess,
  onBackToLogin,
}) {
  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState('');
  const [resetOtpSent, setResetOtpSent] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useCooldown(0);

  const handleSendResetOtp = async () => {
    if (!isValidEmail(email)) {
      onMessage('Please enter a valid email address before requesting a reset OTP.', 'error');
      return;
    }

    setLoading(true);
    try {
      const data = await api.sendForgotPasswordOtp(email);
      setResetOtpSent(true);
      setCooldown(Number(data.cooldownSeconds) || 60);
      onMessage(data.message, 'success');
    } catch (error) {
      if (error.status === 429 && Number(error.data?.retryAfterSeconds) > 0) {
        setCooldown(Number(error.data.retryAfterSeconds));
      }
      onMessage(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isValidOtp(otp)) {
      onMessage('Please enter the 6-digit OTP sent to your email.', 'error');
      return;
    }
    if (newPassword.length < 8) {
      onMessage('New password must be at least 8 characters.', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      onMessage('Passwords do not match. Please check and try again.', 'error');
      return;
    }

    setLoading(true);
    try {
      const data = await api.resetPassword({
        email,
        otp: otp.trim(),
        newPassword,
        confirmPassword,
      });
      onResetSuccess(email, data.message);
    } catch (error) {
      onMessage(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="resetEmail">Email address</label>
        <div className="email-entry email-entry--signup">
          <button
            className="otp-action-button"
            type="button"
            onClick={handleSendResetOtp}
            disabled={loading || cooldown > 0}
          >
            {loading && !resetOtpSent
              ? 'Sending…'
              : cooldown > 0
                ? `Resend in ${cooldown}s`
                : resetOtpSent
                  ? 'Resend OTP'
                  : 'Send OTP'}
          </button>
          <input
            id="resetEmail"
            name="resetEmail"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setResetOtpSent(false);
              setOtp('');
              setCooldown(0);
              onMessage('');
            }}
            required
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="resetOtp">6-digit email OTP</label>
        <input
          id="resetOtp"
          name="resetOtp"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength="6"
          placeholder={resetOtpSent ? 'Enter 6-digit OTP from email' : 'Request OTP first'}
          value={otp}
          onChange={(event) => {
            setOtp(event.target.value.replace(/\D/g, '').slice(0, 6));
            onMessage('');
          }}
          disabled={!resetOtpSent}
          required
        />
      </div>

      <FormField
        id="resetNewPassword"
        name="resetNewPassword"
        label="New password"
        type="password"
        autoComplete="new-password"
        placeholder="At least 8 characters"
        value={newPassword}
        onChange={(event) => {
          setNewPassword(event.target.value);
          onMessage('');
        }}
        minLength="8"
        required
      />

      <FormField
        id="resetConfirmPassword"
        name="resetConfirmPassword"
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
        placeholder="Re-enter your new password"
        value={confirmPassword}
        onChange={(event) => {
          setConfirmPassword(event.target.value);
          onMessage('');
        }}
        minLength="8"
        required
      />

      <AuthMessage message={message} type={messageType} />

      <button
        className="submit-button"
        type="submit"
        disabled={loading || !resetOtpSent}
      >
        {loading ? 'Resetting password…' : 'Reset password'}{' '}
        <span aria-hidden="true">→</span>
      </button>

      <p className="switch-prompt">
        Remembered your password?{' '}
        <button type="button" onClick={onBackToLogin}>
          Back to Log in
        </button>
      </p>
    </form>
  );
}
