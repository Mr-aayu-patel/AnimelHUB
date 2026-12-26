const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const OTP_REGEX = /^\d{6}$/;

export function isValidEmail(email) {
  return Boolean(email && EMAIL_REGEX.test(email));
}

export function isValidOtp(otp) {
  return OTP_REGEX.test(String(otp || '').trim());
}
