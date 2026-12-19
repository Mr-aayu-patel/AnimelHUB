import OtpVerification from './OtpVerification';

export default function AuthForm({
  isSignup,
  formData,
  otp,
  otpSent,
  emailVerified,
  message,
  onChange,
  onSendOtp,
  onOtpChange,
  onVerifyOtp,
  onSubmit,
}) {
  return (
    <form className="auth-form" onSubmit={onSubmit}>
      {isSignup && (
        <div className="field">
          <label htmlFor="fullName">Full name</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={onChange}
            required
          />
        </div>
      )}

      <div className="field">
        <label htmlFor="email">Email address</label>
        <div className={`email-entry ${isSignup ? 'email-entry--signup' : ''}`}>
          {isSignup && (
            <button className="otp-action-button" type="button" onClick={onSendOtp}>
              Send OTP
            </button>
          )}
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={onChange}
            required
          />
        </div>
        {isSignup && (
          <OtpVerification
            otp={otp}
            otpSent={otpSent}
            emailVerified={emailVerified}
            onOtpChange={onOtpChange}
            onVerifyOtp={onVerifyOtp}
          />
        )}
      </div>

      {isSignup && (
        <div className="field">
          <label htmlFor="phone">Phone number</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={onChange}
            required
          />
        </div>
      )}

      <div className="field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete={isSignup ? 'new-password' : 'current-password'}
          placeholder="Enter your password"
          value={formData.password}
          onChange={onChange}
          minLength="6"
          required
        />
      </div>

      {isSignup && (
        <div className="field">
          <label htmlFor="confirmPassword">Confirm password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="Re-enter your password"
            value={formData.confirmPassword}
            onChange={onChange}
            minLength="6"
            required
          />
        </div>
      )}

      {!isSignup ? (
        <div className="form-options">
          <label className="check-label">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={onChange}
            />
            <span>Remember me</span>
          </label>
          <a href="#forgot-password" onClick={(e) => e.preventDefault()}>Forgot password?</a>
        </div>
      ) : (
        <label className="check-label terms-check">
          <input
            type="checkbox"
            name="agreeToTerms"
            checked={formData.agreeToTerms}
            onChange={onChange}
          />
          <span>
            I agree to the <a href="#terms" onClick={(e) => e.preventDefault()}>Terms &amp; Conditions</a>
          </span>
        </label>
      )}

      {message && <p className="form-message" role="status">{message}</p>}

      <button className="submit-button" type="submit">
        {isSignup ? 'Create account' : 'Log in'} <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
