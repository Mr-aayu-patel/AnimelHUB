import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 160,
    },
    phone: { type: String, trim: true, maxlength: 30, default: '' },
    passwordHash: { type: String, default: null, select: false },
    googleId: { type: String, unique: true, sparse: true, trim: true },
    googlePicture: { type: String, default: null },
    authProvider: {
      type: String,
      enum: ['local', 'google', 'both'],
      default: 'local',
    },
    role: { type: String, enum: ['buyer', 'seller'], default: 'buyer' },
    location: { type: String, trim: true, default: 'Nashik, MH', maxlength: 120 },
    storeName: { type: String, trim: true, default: '', maxlength: 120 },
    verified: { type: Boolean, default: true },
    avatarImageId: { type: mongoose.Schema.Types.ObjectId, default: null },
    savedListingIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Listing' }],
    notificationPrefs: {
      priceAlerts: { type: Boolean, default: true },
      newListingAlerts: { type: Boolean, default: true },
      orderUpdates: { type: Boolean, default: true },
    },
  },
  { timestamps: true },
);

export const User = mongoose.models.User || mongoose.model('User', userSchema);

export function toPublicUser(user) {
  if (!user) return null;
  const avatarImageId = user.avatarImageId ? String(user.avatarImageId) : null;
  return {
    id: String(user._id),
    name: user.fullName,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone || '',
    authProvider: user.authProvider || 'local',
    role: user.role || 'buyer',
    location: user.location || 'Nashik, MH',
    storeName: user.storeName || `${user.fullName}'s Farm`,
    verified: Boolean(user.verified),
    avatarImageId,
    avatarUrl: avatarImageId
      ? `/api/images/${avatarImageId}`
      : user.googlePicture || null,
    savedListingIds: (user.savedListingIds || []).map((id) => String(id)),
    notificationPrefs: {
      priceAlerts: user.notificationPrefs?.priceAlerts ?? true,
      newListingAlerts: user.notificationPrefs?.newListingAlerts ?? true,
      orderUpdates: user.notificationPrefs?.orderUpdates ?? true,
    },
  };
}
