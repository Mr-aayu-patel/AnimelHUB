import { useState } from 'react';
import './App.css';
import AuthPage from './components/AuthPage';
import { AnimalHubApp } from './components/marketplace';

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
  const [view, setView] = useState('marketplace');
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

  const openAuthView = () => {
    setView('auth');
    window.scrollTo({ top: 0 });
  };

  const closeAuthView = () => {
    setView('marketplace');
    window.scrollTo({ top: 0 });
  };

  if (view === 'auth') {
    return (
      <>
        <div className="ah-auth-return-bar">
          <span>Animal-Hub Account</span>
          <button
            type="button"
            className="ah-auth-return-btn"
            onClick={closeAuthView}
          >
            ← Back to marketplace
          </button>
        </div>
        <AuthPage
          isSignup={isSignup}
          formData={formData}
          otp={otp}
          otpSent={otpSent}
          emailVerified={emailVerified}
          message={message}
          onSwitchTab={switchTab}
          onChange={handleChange}
          onSendOtp={handleSendOtp}
          onOtpChange={handleOtpChange}
          onVerifyOtp={handleVerifyOtp}
          onSubmit={handleSubmit}
          onGoogleClick={() => console.log('Connect Google OAuth here')}
        />
      </>
    );
  }

  return (
    <AnimalHubApp
      userProfile={{
        name: formData.fullName || 'Animal-Hub Member',
        location: 'Nashik, MH',
        storeName: 'Patel Dairy Farm',
      }}
      onOpenAuth={openAuthView}
    />
  );
}
