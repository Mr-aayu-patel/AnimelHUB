import { BrandLogo } from '../common';
import AuthTabs from './AuthTabs';
import ForgotPasswordForm from './ForgotPasswordForm';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import SocialAuth from './SocialAuth';

const HEADINGS = {
  login: {
    kicker: 'YOUR ACCOUNT',
    title: 'Welcome back',
    subtitle: 'Log in to continue to your Animal-Hub account.',
  },
  signup: {
    kicker: 'GET STARTED',
    title: 'Create your account',
    subtitle: 'Join Animal-Hub to buy, sell, and care for animals.',
  },
  forgot: {
    kicker: 'RESET ACCESS',
    title: 'Forgot password?',
    subtitle: 'Enter your email to receive a 6-digit OTP and set a new password.',
  },
};

export default function FormPanel({
  mode = 'login',
  prefillEmail = '',
  submitting = false,
  message = '',
  messageType = 'error',
  googleClientId = '',
  onMessage,
  onSubmittingChange,
  onSwitchTab,
  onForgotPassword,
  onResetSuccess,
  onBackToLogin,
  onAuthenticated,
  onGoogleClick,
  onGoogleCredential,
}) {
  const isSignup = mode === 'signup';
  const isForgotPassword = mode === 'forgot';
  const heading = HEADINGS[mode] || HEADINGS.login;

  return (
    <section className="form-panel">
      <div className="form-card">
        <div className="mobile-brand">
          <BrandLogo />
        </div>
        <div className="form-heading">
          <span className="form-kicker">{heading.kicker}</span>
          <h2>{heading.title}</h2>
          <p>{heading.subtitle}</p>
        </div>

        {isForgotPassword ? (
          <ForgotPasswordForm
            initialEmail={prefillEmail}
            message={message}
            messageType={messageType}
            onMessage={onMessage}
            onResetSuccess={onResetSuccess}
            onBackToLogin={onBackToLogin}
          />
        ) : (
          <>
            <AuthTabs isSignup={isSignup} onSwitchTab={onSwitchTab} />

            {isSignup ? (
              <SignupForm
                submitting={submitting}
                message={message}
                messageType={messageType}
                onMessage={onMessage}
                onSubmittingChange={onSubmittingChange}
                onAuthenticated={onAuthenticated}
              />
            ) : (
              <LoginForm
                initialEmail={prefillEmail}
                submitting={submitting}
                message={message}
                messageType={messageType}
                onMessage={onMessage}
                onSubmittingChange={onSubmittingChange}
                onForgotPassword={onForgotPassword}
                onAuthenticated={onAuthenticated}
              />
            )}

            <SocialAuth
              isSignup={isSignup}
              googleClientId={googleClientId}
              onSwitchTab={onSwitchTab}
              onGoogleClick={onGoogleClick}
              onGoogleCredential={onGoogleCredential}
            />
          </>
        )}
      </div>
    </section>
  );
}
