import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { OAuth2Client } from 'google-auth-library';
import { env } from '../config/env.js';
import {
  clearSessionCookie,
  requireAuth,
  setSessionCookie,
  signSessionToken,
} from '../middleware/auth.js';
import { EmailOtp } from '../models/EmailOtp.js';
import { Notification } from '../models/Notification.js';
import { User, toPublicUser } from '../models/User.js';
import { sendOtpEmail } from '../utils/mailer.js';

const router = Router();
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const OTP_TTL_MS = 10 * 60 * 1000;
const RESEND_COOLDOWN_MS = 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;

const googleClient = env.googleClientId
  ? new OAuth2Client(env.googleClientId)
  : null;

function normalizeEmail(value) {
  return String(value || '').trim().toLowerCase();
}

function hashOtp(email, purpose, otp) {
  return crypto
    .createHmac('sha256', env.otpSecret)
    .update(`${purpose}:${email}:${otp}`)
    .digest('hex');
}

function compareHexDigest(a, b) {
  const first = Buffer.from(a, 'hex');
  const second = Buffer.from(b, 'hex');
  return first.length === second.length && crypto.timingSafeEqual(first, second);
}

router.get('/config', (_req, res) => {
  return res.json({
    googleEnabled: Boolean(env.googleClientId),
    googleClientId: env.googleClientId || null,
  });
});

// ==================================
// GOOGLE SIGN-IN / SIGN-UP
// ==================================
router.post('/google', async (req, res) => {
  if (!googleClient || !env.googleClientId) {
    return res.status(503).json({
      error:
        'Google Sign-In is not configured yet. Add GOOGLE_CLIENT_ID to .env (with http://localhost:5173 in Authorized JavaScript origins) and restart the server.',
    });
  }

  const credential = String(req.body?.credential || '').trim();
  if (!credential) {
    return res.status(400).json({ error: 'Missing Google sign-in token.' });
  }

  let payload;
  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: env.googleClientId,
    });
    payload = ticket.getPayload();
  } catch {
    return res.status(401).json({ error: 'Google token verification failed. Please try again.' });
  }

  if (!payload?.email || !payload.email_verified || !payload.sub) {
    return res.status(403).json({
      error: 'Please use a verified Google email address to continue.',
    });
  }

  const email = normalizeEmail(payload.email);
  const googleId = String(payload.sub);
  const googleName = String(payload.name || email.split('@')[0]).trim().slice(0, 100);
  const googlePicture = payload.picture ? String(payload.picture) : null;

  let user = await User.findOne({ $or: [{ googleId }, { email }] }).select('+passwordHash');

  if (user) {
    user.googleId = googleId;
    user.verified = true;
    if (googlePicture) user.googlePicture = googlePicture;
    if (!user.fullName) user.fullName = googleName;
    user.authProvider = user.passwordHash ? 'both' : 'google';
    await user.save();
  } else {
    user = await User.create({
      fullName: googleName,
      email,
      googleId,
      googlePicture,
      authProvider: 'google',
      passwordHash: null,
      storeName: `${googleName}'s Farm`,
      verified: true,
    });

    await Notification.create({
      userId: user._id,
      title: 'Welcome to Animal-Hub',
      detail: 'Signed in with Google. Your account is ready in MongoDB.',
      target: 'home',
    });
  }

  const token = signSessionToken(user._id);
  setSessionCookie(res, token);

  return res.json({
    ok: true,
    success: true,
    token,
    user: toPublicUser(user),
    message: 'Signed in with Google successfully.',
  });
});

// ==================================
// SIGNUP EMAIL OTP
// ==================================
router.post('/send-otp', async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const existing = await User.findOne({ email }).select('_id');
  if (existing) {
    return res.status(409).json({
      error: 'An account with this email already exists. Please log in instead.',
    });
  }

  const previousOtp = await EmailOtp.findOne({ email, purpose: 'signup' });
  if (previousOtp?.lastSentAt) {
    const elapsedMs = Date.now() - previousOtp.lastSentAt.getTime();
    if (elapsedMs < RESEND_COOLDOWN_MS) {
      const retryAfterSeconds = Math.ceil((RESEND_COOLDOWN_MS - elapsedMs) / 1000);
      return res.status(429).json({
        error: `Please wait ${retryAfterSeconds} seconds before requesting another OTP.`,
        retryAfterSeconds,
      });
    }
  }

  const otp = String(crypto.randomInt(100000, 1000000));
  const expiresAt = new Date(Date.now() + OTP_TTL_MS);

  await EmailOtp.findOneAndUpdate(
    { email, purpose: 'signup' },
    {
      email,
      purpose: 'signup',
      otpHash: hashOtp(email, 'signup', otp),
      expiresAt,
      attempts: 0,
      lastSentAt: new Date(),
      verified: false,
      verifiedAt: null,
    },
    { upsert: true, new: true, runValidators: true },
  );

  const recipientName = String(req.body?.name || req.body?.fullName || '').trim().slice(0, 100);
  try {
    await sendOtpEmail(email, otp, recipientName, 'signup');
  } catch (emailError) {
    await EmailOtp.deleteOne({ email, purpose: 'signup' });
    throw emailError;
  }

  return res.json({
    ok: true,
    success: true,
    deliveredViaSmtp: true,
    cooldownSeconds: 60,
    retryAfterSeconds: 60,
    message: `A 6-digit OTP has been sent to ${email}.`,
  });
});

router.post('/verify-otp', async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const otp = String(req.body?.otp || '').trim();

  if (!EMAIL_PATTERN.test(email) || !/^\d{6}$/.test(otp)) {
    return res.status(400).json({ error: 'Enter a valid email and 6-digit OTP.' });
  }

  const record = await EmailOtp.findOne({ email, purpose: 'signup' }).select('+otpHash');
  if (!record) {
    return res.status(400).json({ error: 'OTP not found. Please request a new OTP.' });
  }

  if (record.expiresAt.getTime() <= Date.now()) {
    await EmailOtp.deleteOne({ _id: record._id });
    return res.status(400).json({ error: 'OTP expired. Please request a new OTP.' });
  }

  if (record.attempts >= MAX_OTP_ATTEMPTS) {
    return res.status(429).json({ error: 'Too many invalid attempts. Request a new OTP.' });
  }

  const expected = hashOtp(email, 'signup', otp);
  if (!compareHexDigest(record.otpHash, expected)) {
    record.attempts += 1;
    await record.save();
    const remainingAttempts = Math.max(0, MAX_OTP_ATTEMPTS - record.attempts);
    return res.status(400).json({
      error: `Incorrect OTP. ${remainingAttempts} attempt${remainingAttempts === 1 ? '' : 's'} remaining.`,
      remainingAttempts,
    });
  }

  record.verified = true;
  record.verifiedAt = new Date();
  record.expiresAt = new Date(Date.now() + 20 * 60 * 1000);
  await record.save();

  return res.json({
    ok: true,
    success: true,
    emailVerified: true,
    message: 'Email verified successfully.',
  });
});

router.post('/signup', async (req, res) => {
  const fullName = String(req.body?.fullName || '').trim();
  const email = normalizeEmail(req.body?.email);
  const phone = String(req.body?.phone || '').trim();
  const password = String(req.body?.password || '');
  const confirmPassword = String(req.body?.confirmPassword || password);
  const agreeToTerms = Boolean(req.body?.agreeToTerms);

  if (!fullName || fullName.length < 2) {
    return res.status(400).json({ error: 'Please enter your full name.' });
  }
  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!phone || phone.length < 7) {
    return res.status(400).json({ error: 'Please enter a valid phone number.' });
  }
  if (password.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters.' });
  }
  if (password !== confirmPassword) {
    return res.status(400).json({ error: 'Passwords do not match.' });
  }
  if (!agreeToTerms) {
    return res.status(400).json({ error: 'Please accept the Terms & Conditions.' });
  }

  const otpRecord = await EmailOtp.findOne({ email, purpose: 'signup' });
  if (!otpRecord || !otpRecord.verified || otpRecord.expiresAt.getTime() <= Date.now()) {
    return res.status(403).json({
      error: 'Please verify your email address with OTP before creating your account.',
    });
  }

  const existing = await User.findOne({ email }).select('_id');
  if (existing) {
    await EmailOtp.deleteOne({ _id: otpRecord._id });
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({
    fullName,
    email,
    phone,
    passwordHash,
    authProvider: 'local',
    storeName: `${fullName}'s Farm`,
    verified: true,
  });

  await EmailOtp.deleteOne({ _id: otpRecord._id });
  await Notification.create({
    userId: user._id,
    title: 'Welcome to Animal-Hub',
    detail: 'Your email is verified. Explore nearby animals, pets, and products.',
    target: 'home',
  });

  const token = signSessionToken(user._id);
  setSessionCookie(res, token);

  return res.status(201).json({
    ok: true,
    success: true,
    token,
    user: toPublicUser(user),
    message: 'Account created successfully.',
  });
});

// ==================================
// LOGIN
// ==================================
router.post('/login', async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const password = String(req.body?.password || '');

  if (!EMAIL_PATTERN.test(email) || !password) {
    return res.status(400).json({ error: 'Enter your email and password.' });
  }

  const user = await User.findOne({ email }).select('+passwordHash');
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  if (!user.passwordHash) {
    return res.status(400).json({
      error: 'This account uses Google Sign-In. Click Continue with Google, or use Forgot password? to set a password.',
    });
  }

  const passwordOk = await bcrypt.compare(password, user.passwordHash);
  if (!passwordOk) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const token = signSessionToken(user._id);
  setSessionCookie(res, token);

  return res.json({
    ok: true,
    success: true,
    token,
    user: toPublicUser(user),
    message: 'Logged in successfully.',
  });
});

// ==================================
// FORGOT PASSWORD (EMAIL OTP RESET)
// ==================================
router.post('/forgot-password/send-otp', async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const user = await User.findOne({ email }).select('_id fullName');
  const genericResponse = {
    ok: true,
    success: true,
    cooldownSeconds: 60,
    retryAfterSeconds: 60,
    message: `If an account exists for ${email}, a 6-digit password reset OTP has been sent.`,
  };

  if (!user) {
    return res.json(genericResponse);
  }

  const previousOtp = await EmailOtp.findOne({ email, purpose: 'reset' });
  if (previousOtp?.lastSentAt) {
    const elapsedMs = Date.now() - previousOtp.lastSentAt.getTime();
    if (elapsedMs < RESEND_COOLDOWN_MS) {
      const retryAfterSeconds = Math.ceil((RESEND_COOLDOWN_MS - elapsedMs) / 1000);
      return res.status(429).json({
        error: `Please wait ${retryAfterSeconds} seconds before requesting another OTP.`,
        retryAfterSeconds,
      });
    }
  }

  const otp = String(crypto.randomInt(100000, 1000000));
  const expiresAt = new Date(Date.now() + OTP_TTL_MS);

  await EmailOtp.findOneAndUpdate(
    { email, purpose: 'reset' },
    {
      email,
      purpose: 'reset',
      otpHash: hashOtp(email, 'reset', otp),
      expiresAt,
      attempts: 0,
      lastSentAt: new Date(),
      verified: false,
      verifiedAt: null,
    },
    { upsert: true, new: true, runValidators: true },
  );

  try {
    await sendOtpEmail(email, otp, user.fullName, 'reset');
  } catch (emailError) {
    await EmailOtp.deleteOne({ email, purpose: 'reset' });
    throw emailError;
  }

  return res.json(genericResponse);
});

router.post('/forgot-password/reset', async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const otp = String(req.body?.otp || '').trim();
  const newPassword = String(req.body?.newPassword || '');
  const confirmPassword = String(req.body?.confirmPassword || newPassword);

  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!/^\d{6}$/.test(otp)) {
    return res.status(400).json({ error: 'Please enter the 6-digit OTP sent to your email.' });
  }
  if (newPassword.length < 8) {
    return res.status(400).json({ error: 'New password must be at least 8 characters.' });
  }
  if (newPassword !== confirmPassword) {
    return res.status(400).json({ error: 'Passwords do not match.' });
  }

  const record = await EmailOtp.findOne({ email, purpose: 'reset' }).select('+otpHash');
  if (!record) {
    return res.status(400).json({ error: 'Reset OTP not found. Please request a new code.' });
  }
  if (record.expiresAt.getTime() <= Date.now()) {
    await EmailOtp.deleteOne({ _id: record._id });
    return res.status(400).json({ error: 'Reset OTP expired. Please request a new code.' });
  }
  if (record.attempts >= MAX_OTP_ATTEMPTS) {
    return res.status(429).json({ error: 'Too many invalid attempts. Request a new OTP.' });
  }

  const expected = hashOtp(email, 'reset', otp);
  if (!compareHexDigest(record.otpHash, expected)) {
    record.attempts += 1;
    await record.save();
    const remainingAttempts = Math.max(0, MAX_OTP_ATTEMPTS - record.attempts);
    return res.status(400).json({
      error: `Incorrect OTP. ${remainingAttempts} attempt${remainingAttempts === 1 ? '' : 's'} remaining.`,
      remainingAttempts,
    });
  }

  const user = await User.findOne({ email });
  if (!user) {
    await EmailOtp.deleteOne({ _id: record._id });
    return res.status(404).json({ error: 'Account not found.' });
  }

  user.passwordHash = await bcrypt.hash(newPassword, 12);
  user.authProvider = user.googleId ? 'both' : 'local';
  await user.save();

  await EmailOtp.deleteOne({ _id: record._id });
  await Notification.create({
    userId: user._id,
    title: 'Password updated',
    detail: 'Your Animal-Hub password was reset via email OTP verification.',
    target: 'profile',
  });

  return res.json({
    ok: true,
    success: true,
    message: 'Password reset successfully. You can now log in with your new password.',
  });
});

router.post('/change-password', requireAuth, async (req, res) => {
  const currentPassword = String(req.body?.currentPassword || '');
  const newPassword = String(req.body?.newPassword || '');
  const confirmPassword = String(req.body?.confirmPassword || newPassword);

  if (newPassword.length < 8) {
    return res.status(400).json({ error: 'New password must be at least 8 characters.' });
  }
  if (newPassword !== confirmPassword) {
    return res.status(400).json({ error: 'New passwords do not match.' });
  }

  const user = await User.findById(req.user._id).select('+passwordHash');
  if (!user) {
    return res.status(404).json({ error: 'Account not found.' });
  }

  if (user.passwordHash) {
    if (!currentPassword) {
      return res.status(400).json({ error: 'Enter your current password.' });
    }
    const matches = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!matches) {
      return res.status(401).json({ error: 'Current password is incorrect.' });
    }
  }

  user.passwordHash = await bcrypt.hash(newPassword, 12);
  user.authProvider = user.googleId ? 'both' : 'local';
  await user.save();

  await Notification.create({
    userId: user._id,
    title: 'Password updated',
    detail: 'Your Animal-Hub password was changed from Privacy & Security.',
    target: 'privacy',
  });

  return res.json({
    ok: true,
    user: toPublicUser(user),
    message: 'Password updated successfully.',
  });
});

router.post('/logout', (_req, res) => {
  clearSessionCookie(res);
  return res.json({ ok: true });
});

router.get('/me', requireAuth, (req, res) => {
  return res.json({ user: toPublicUser(req.user) });
});

export default router;
