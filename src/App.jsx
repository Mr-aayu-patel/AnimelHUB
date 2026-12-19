import { useState } from 'react';
import './App.css';
import BrandLogo from './components/BrandLogo';
import GoogleIcon from './components/GoogleIcon';
import HeroPanel from './components/HeroPanel';
import AuthForm from './components/AuthForm';

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  rememberMe: false,
  agreeToTerms: false,
};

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

  const handleOtpChange = (nextOtp) => {
    setOtp(nextOtp);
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
      <HeroPanel />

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
            <button
              type="button"
              role="tab"
              aria-selected={!isSignup}
              className={`tab-button ${!isSignup ? 'tab-button--active' : ''}`}
              onClick={() => switchTab('login')}
            >
              Log in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isSignup}
              className={`tab-button ${isSignup ? 'tab-button--active' : ''}`}
              onClick={() => switchTab('signup')}
            >
              Create account
            </button>
          </div>

          <AuthForm
            isSignup={isSignup}
            formData={formData}
            otp={otp}
            otpSent={otpSent}
            emailVerified={emailVerified}
            message={message}
            onChange={handleChange}
            onSendOtp={handleSendOtp}
            onOtpChange={handleOtpChange}
            onVerifyOtp={handleVerifyOtp}
            onSubmit={handleSubmit}
          />

          <div className="divider"><span>Or continue with</span></div>
          <button
            className="google-button"
            type="button"
            onClick={() => console.log('Connect Google OAuth here')}
          >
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
