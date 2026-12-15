import { useState } from 'react';
import './App.css';

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  rememberMe: false,
  agreeToTerms: false,
};

function BrandLogo({ light = false }) {
  return (
    <div className={`brand ${light ? 'brand--light' : ''}`}>
      <div className="brand__mark" aria-hidden="true">A</div>
      <div>
        <div className="brand__name">Animal-Hub</div>
        <div className="brand__tagline">ANIMAL MARKETPLACE</div>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="google-icon" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"/>
      <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2A20 20 0 0 0 24 44Z"/>
      <path fill="#FBBC05" d="M12.6 27.5a12 12 0 0 1 0-7v-5.2H5.8a20 20 0 0 0 0 17.4l6.8-5.2Z"/>
      <path fill="#EA4335" d="M24 12.1c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.1 29.5 4 24 4A20 20 0 0 0 5.8 15.3l6.8 5.2c1.6-4.8 6.1-8.4 11.4-8.4Z"/>
    </svg>
  );
}

export default function AnimalHubAuth() {
  const [activeTab, setActiveTab] = useState('login');
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);

  const isSignup = activeTab === 'signup';

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (name === 'email') {
      setOtpSent(false);
      setEmailVerified(false);
      setOtp('');
    }
    setMessage('');
  };

  const handleSendOtp = () => {
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setMessage('Please enter a valid email address before requesting an OTP.');
      return;
    }
    setOtpSent(true);
    setEmailVerified(false);
    setMessage('OTP sending interface is ready. Connect your backend/email service to send a real OTP.');
  };

  const handleVerifyOtp = () => {
    if (!otp.trim()) {
      setMessage('Please enter the OTP sent to your email.');
      return;
    }
    setMessage('OTP verification needs to be connected to your backend.');
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setMessage('');
    setOtp('');
    setOtpSent(false);
    setEmailVerified(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isSignup && formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match. Please check and try again.');
      return;
    }
    if (isSignup && !emailVerified) {
      setMessage('Please verify your email address with OTP before creating your account.');
      return;
    }
    if (isSignup && !formData.agreeToTerms) {
      setMessage('Please accept the Terms & Conditions to continue.');
      return;
    }

    // Connect this handler to your backend/Firebase authentication.
    console.log(`${activeTab.toUpperCase()} submitted:`, formData);
    setMessage(isSignup
      ? 'Your details are ready. Connect your signup API to create the account.'
      : 'Your details are ready. Connect your login API to continue.');
  };

  return (
    <main className="auth-page">
      <section className="hero-panel">
        <BrandLogo light />
        <div className="hero-copy">
          <span className="hero-eyebrow">WELCOME TO ANIMAL-HUB</span>
          <h1>A better way to care, connect <span>&amp; trade.</span></h1>
          <p>Discover a trusted marketplace for pets, livestock and animal essentials — all in one place.</p>
        </div>
        <div className="hero-art" aria-label="Illustration of farm animals">
          <div className="hero-art__sun" />
          <div className="animal animal--cow" role="img" aria-label="Cow">🐄</div>
          <div className="animal animal--dog" role="img" aria-label="Dog">🐕</div>
          <div className="hero-art__caption">A happier world for every animal.</div>
        </div>
        <div className="hero-footer"><span>♥</span> Built for animal lovers, by animal lovers.</div>
      </section>

      <section className="form-panel">
        <div className="form-card">
          <div className="mobile-brand"><BrandLogo /></div>
          <div className="form-heading">
            <span className="form-kicker">{isSignup ? 'GET STARTED' : 'YOUR ACCOUNT'}</span>
            <h2>{isSignup ? 'Create your account' : 'Welcome back'}</h2>
            <p>{isSignup
              ? 'Join Animal-Hub to buy, sell, and care for animals.'
              : 'Log in to continue to your Animal-Hub account.'}</p>
          </div>

          <div className="tab-group" role="tablist" aria-label="Authentication mode">
            <button type="button" role="tab" aria-selected={!isSignup}
              className={`tab-button ${!isSignup ? 'tab-button--active' : ''}`}
              onClick={() => switchTab('login')}>Log in</button>
            <button type="button" role="tab" aria-selected={isSignup}
              className={`tab-button ${isSignup ? 'tab-button--active' : ''}`}
              onClick={() => switchTab('signup')}>Create account</button>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {isSignup && (
              <div className="field">
                <label htmlFor="fullName">Full name</label>
                <input id="fullName" name="fullName" type="text" autoComplete="name"
                  placeholder="Enter your full name" value={formData.fullName}
                  onChange={handleChange} required />
              </div>
            )}

            <div className="field">
              <label htmlFor="email">Email address</label>
              <div className={`email-entry ${isSignup ? 'email-entry--signup' : ''}`}>
                {isSignup && (
                  <button className="otp-action-button" type="button" onClick={handleSendOtp}>
                    Send OTP
                  </button>
                )}
                <input id="email" name="email" type="email" autoComplete="email"
                  placeholder="you@example.com" value={formData.email}
                  onChange={handleChange} required />
              </div>
              {isSignup && (
                <div className="otp-verification">
                  <div className="otp-field-wrap">
                    <input id="emailOtp" name="emailOtp" type="text" inputMode="numeric"
                      autoComplete="one-time-code" maxLength="6" placeholder={otpSent ? 'Enter 6-digit email OTP' : 'Request OTP to verify email'}
                      value={otp} onChange={(event) => { setOtp(event.target.value.replace(/\D/g, '').slice(0, 6)); setMessage(''); }}
                      disabled={!otpSent} aria-label="Email verification OTP" />
                  </div>
                  <button className="verify-otp-button" type="button" onClick={handleVerifyOtp} disabled={!otpSent}>
                    Verify OTP
                  </button>
                </div>
              )}
              {isSignup && <span className={`otp-status ${emailVerified ? 'otp-status--verified' : ''}`}>{emailVerified ? 'Email verified' : 'Verify your email address to continue.'}</span>}
            </div>

            {isSignup && (
              <div className="field">
                <label htmlFor="phone">Phone number</label>
                <input id="phone" name="phone" type="tel" autoComplete="tel"
                  placeholder="Enter your phone number" value={formData.phone}
                  onChange={handleChange} required />
              </div>
            )}

            <div className="field">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password"
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                placeholder="Enter your password" value={formData.password}
                onChange={handleChange} minLength="6" required />
            </div>

            {isSignup && (
              <div className="field">
                <label htmlFor="confirmPassword">Confirm password</label>
                <input id="confirmPassword" name="confirmPassword" type="password"
                  autoComplete="new-password" placeholder="Re-enter your password"
                  value={formData.confirmPassword} onChange={handleChange}
                  minLength="6" required />
              </div>
            )}

            {!isSignup ? (
              <div className="form-options">
                <label className="check-label">
                  <input type="checkbox" name="rememberMe" checked={formData.rememberMe}
                    onChange={handleChange} />
                  <span>Remember me</span>
                </label>
                <a href="#forgot-password" onClick={(e) => e.preventDefault()}>Forgot password?</a>
              </div>
            ) : (
              <label className="check-label terms-check">
                <input type="checkbox" name="agreeToTerms" checked={formData.agreeToTerms}
                  onChange={handleChange} />
                <span>I agree to the <a href="#terms" onClick={(e) => e.preventDefault()}>Terms &amp; Conditions</a></span>
              </label>
            )}

            {message && <p className="form-message" role="status">{message}</p>}

            <button className="submit-button" type="submit">
              {isSignup ? 'Create account' : 'Log in'} <span aria-hidden="true">→</span>
            </button>
          </form>

          <div className="divider"><span>Or continue with</span></div>
          <button className="google-button" type="button"
            onClick={() => console.log('Connect Google OAuth here')}>
            <GoogleIcon /> Continue with Google
          </button>
          <p className="switch-prompt">
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button type="button" onClick={() => switchTab(isSignup ? 'login' : 'signup')}>
              {isSignup ? 'Log in' : 'Sign up'}
            </button>
          </p>
          <p className="copyright">© {new Date().getFullYear()} Animal-Hub. All rights reserved.</p>
        </div>
      </section>
    </main>
  );
}
