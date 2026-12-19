export default function OtpVerification({
  otp,
  otpSent,
  emailVerified,
  onOtpChange,
  onVerifyOtp,
}) {
  return (
    <>
      <div className="otp-verification">
        <div className="otp-field-wrap">
          <input
            id="emailOtp"
            name="emailOtp"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength="6"
            placeholder={otpSent ? 'Enter 6-digit email OTP' : 'Request OTP to verify email'}
            value={otp}
            onChange={(event) => onOtpChange(event.target.value.replace(/\D/g, '').slice(0, 6))}
            disabled={!otpSent}
            aria-label="Email verification OTP"
          />
        </div>
        <button
          className="verify-otp-button"
          type="button"
          onClick={onVerifyOtp}
          disabled={!otpSent}
        >
          Verify OTP
        </button>
      </div>
      <span className={`otp-status ${emailVerified ? 'otp-status--verified' : ''}`}>
        {emailVerified ? 'Email verified' : 'Verify your email address to continue.'}
      </span>
    </>
  );
}
