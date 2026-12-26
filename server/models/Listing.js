import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    kind: { type: String, enum: ['animal', 'product'], default: 'animal' },
    category: {
      type: String,
      enum: ['livestock', 'pets', 'products'],
      required: true,
      index: true,
    },
    subcategory: { type: String, trim: true, default: '', maxlength: 80 },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    subtitle: { type: String, trim: true, default: 'Local seller', maxlength: 120 },
    emoji: { type: String, default: '🐄', maxlength: 12 },
    imageIds: [{ type: mongoose.Schema.Types.ObjectId }],
    price: { type: Number, required: true, min: 1 },
    location: { type: String, required: true, trim: true, maxlength: 120 },
    distanceKm: { type: Number, default: 1.5, min: 0 },
    verified: { type: Boolean, default: true },
    availability: { type: String, trim: true, default: 'Available now', maxlength: 80 },
    status: {
      type: String,
      enum: ['active', 'paused', 'sold'],
      default: 'active',
      index: true,
    },
    breed: { type: String, trim: true, maxlength: 80 },
    age: { type: String, trim: true, maxlength: 60 },
    gender: { type: String, trim: true, maxlength: 40 },
    quantity: { type: String, trim: true, maxlength: 60 },
    condition: { type: String, trim: true, default: 'Healthy', maxlength: 100 },
    delivery: { type: String, trim: true, default: 'Pickup & local delivery', maxlength: 100 },
    healthInfo: { type: String, trim: true, default: '', maxlength: 400 },
    description: { type: String, trim: true, default: '', maxlength: 1200 },
    sellerName: { type: String, trim: true, required: true, maxlength: 120 },
    sellerSince: { type: String, trim: true, default: '2026', maxlength: 12 },
  },
  { timestamps: true },
);

listingSchema.index({ title: 'text', subtitle: 'text', breed: 'text', location: 'text' });

export const Listing =
  mongoose.models.Listing || mongoose.model('Listing', listingSchema);

export function serializeListing(doc, currentUserId = null) {
  const imageIds = (doc.imageIds || []).map((id) => String(id));
  return {
    id: String(doc._id),
    ownerId: String(doc.ownerId),
    kind: doc.kind,
    category: doc.category,
    subcategory: doc.subcategory || '',
    title: doc.title,
    subtitle: doc.subtitle,
    emoji: doc.emoji || '🐄',
    imageIds,
    imageUrls: imageIds.map((id) => `/api/images/${id}`),
    price: doc.price,
    location: doc.location,
    distanceKm: doc.distanceKm ?? 1.5,
    verified: Boolean(doc.verified),
    availability: doc.availability,
    status: doc.status,
    breed: doc.breed,
    age: doc.age,
    gender: doc.gender,
    quantity: doc.quantity,
    condition: doc.condition,
    delivery: doc.delivery,
    healthInfo: doc.healthInfo,
    description: doc.description,
    sellerName: doc.sellerName,
    sellerSince: doc.sellerSince,
    isMine: Boolean(currentUserId && String(doc.ownerId) === String(currentUserId)),
    createdAt: doc.createdAt,
  };
}
