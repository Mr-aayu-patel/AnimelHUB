import BrandLogo from './BrandLogo';
import AuthTabs from './AuthTabs';
import AuthForm from './AuthForm';
import SocialAuth from './SocialAuth';

export default function FormPanel({
  isSignup,
  formData,
  otp,
  otpSent,
  emailVerified,
  message,
  onSwitchTab,
  onChange,
  onSendOtp,
  onOtpChange,
  onVerifyOtp,
  onSubmit,
  onGoogleClick,
}) {
  return (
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

        <AuthTabs isSignup={isSignup} onSwitchTab={onSwitchTab} />

        <AuthForm
          isSignup={isSignup}
          formData={formData}
          otp={otp}
          otpSent={otpSent}
          emailVerified={emailVerified}
          message={message}
          onChange={onChange}
          onSendOtp={onSendOtp}
          onOtpChange={onOtpChange}
          onVerifyOtp={onVerifyOtp}
          onSubmit={onSubmit}
        />

        <SocialAuth
          isSignup={isSignup}
          onSwitchTab={onSwitchTab}
          onGoogleClick={onGoogleClick}
        />
      </div>
    </section>
  );
}
