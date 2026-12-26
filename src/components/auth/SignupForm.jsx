import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../lib/api';
import { FormField } from '../common';
import AuthMessage from './AuthMessage';
import OtpVerification from './OtpVerification';
import { useCooldown } from './useCooldown';
import { isValidEmail, isValidOtp } from './validation';

const initialFields = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  agreeToTerms: false,
};

export default function SignupForm({
  submitting = false,
  message = '',
  messageType = 'error',
  onMessage,
  onSubmittingChange,
  onAuthenticated,
}) {
  const [fields, setFields] = useState(initialFields);
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useCooldown(0);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFields((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (name === 'email') {
      setOtpSent(false);
      setEmailVerified(false);
      setOtp('');
      setResendCooldown(0);
    }
    onMessage('');
  };

  const handleSendOtp = async () => {
    if (!isValidEmail(fields.email)) {
      onMessage('Please enter a valid email address before requesting an OTP.', 'error');
      return;
    }

    setOtpLoading(true);
    try {
      const data = await api.sendOtp(fields.email, fields.fullName);
      setOtpSent(true);
      setEmailVerified(false);
      setResendCooldown(Number(data.cooldownSeconds) || 60);
      onMessage(data.message, 'success');
    } catch (error) {
      if (error.status === 429 && Number(error.data?.retryAfterSeconds) > 0) {
        setResendCooldown(Number(error.data.retryAfterSeconds));
      }
      onMessage(error.message, 'error');
    } finally {
      setOtpLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!isValidOtp(otp)) {
      onMessage('Please enter the 6-digit OTP sent to your email.', 'error');
      return;
    }

    setOtpLoading(true);
    try {
      const data = await api.verifyOtp(fields.email, otp.trim());
      setEmailVerified(Boolean(data.emailVerified));
      onMessage(data.message, 'success');
    } catch (error) {
      onMessage(error.message, 'error');
    } finally {
      setOtpLoading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (fields.password.length < 8) {
      onMessage('Password must be at least 8 characters.', 'error');
      return;
    }
    if (fields.password !== fields.confirmPassword) {
      onMessage('Passwords do not match. Please check and try again.', 'error');
      return;
    }
    if (!emailVerified) {
      onMessage('Please verify your email address with OTP before creating your account.', 'error');
      return;
    }
    if (!fields.agreeToTerms) {
      onMessage('Please accept the Terms & Conditions to continue.', 'error');
      return;
    }

    onSubmittingChange(true);
    try {
      const data = await api.signup({
        fullName: fields.fullName,
        email: fields.email,
        phone: fields.phone,
        password: fields.password,
        confirmPassword: fields.confirmPassword,
        agreeToTerms: fields.agreeToTerms,
      });
      onMessage('', 'error');
      onAuthenticated(data.user);
    } catch (error) {
      onMessage(error.message, 'error');
    } finally {
      onSubmittingChange(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <FormField
        id="fullName"
        name="fullName"
        label="Full name"
        type="text"
        autoComplete="name"
        placeholder="Enter your full name"
        value={fields.fullName}
        onChange={handleChange}
        required
      />

      <div className="field">
        <label htmlFor="email">Email address</label>
        <div className="email-entry email-entry--signup">
          <button
            className="otp-action-button"
            type="button"
            onClick={handleSendOtp}
            disabled={otpLoading || emailVerified || resendCooldown > 0}
          >
            {emailVerified
              ? 'Verified ✓'
              : otpLoading
                ? 'Sending…'
                : resendCooldown > 0
                  ? `Resend in ${resendCooldown}s`
                  : otpSent
                    ? 'Resend OTP'
                    : 'Send OTP'}
          </button>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={fields.email}
            onChange={handleChange}
            required
          />
        </div>
        <OtpVerification
          otp={otp}
          otpSent={otpSent}
          emailVerified={emailVerified}
          otpLoading={otpLoading}
          onOtpChange={(nextOtp) => {
            setOtp(nextOtp);
            onMessage('');
          }}
          onVerifyOtp={handleVerifyOtp}
        />
      </div>

      <FormField
        id="phone"
        name="phone"
        label="Phone number"
        type="tel"
        autoComplete="tel"
        placeholder="Enter your phone number"
        value={fields.phone}
        onChange={handleChange}
        required
      />

      <FormField
        id="password"
        name="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        placeholder="Enter your password"
        value={fields.password}
        onChange={handleChange}
        minLength="8"
        required
      />

      <FormField
        id="confirmPassword"
        name="confirmPassword"
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        placeholder="Re-enter your password"
        value={fields.confirmPassword}
        onChange={handleChange}
        minLength="8"
        required
      />

      <label className="check-label terms-check">
        <input
          type="checkbox"
          name="agreeToTerms"
          checked={fields.agreeToTerms}
          onChange={handleChange}
        />
        <span>
          I agree to the <Link to="/terms">Terms &amp; Conditions</Link>
        </span>
      </label>

      <AuthMessage message={message} type={messageType} />

      <button className="submit-button" type="submit" disabled={submitting}>
        {submitting ? 'Creating account…' : 'Create account'}{' '}
        <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
