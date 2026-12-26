import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    orderCode: { type: String, required: true, unique: true, trim: true },
    buyerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    listingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Listing',
      required: true,
    },
    title: { type: String, required: true, trim: true },
    emoji: { type: String, default: '🐄' },
    imageUrl: { type: String, default: null },
    unitPrice: { type: Number, required: true, min: 1 },
    quantity: { type: Number, required: true, min: 1, max: 100 },
    deliveryFee: { type: Number, default: 0, min: 0 },
    total: { type: Number, required: true, min: 1 },
    status: {
      type: String,
      enum: [
        'Confirmed',
        'Awaiting seller',
        'Accepted',
        'Ready for pickup',
        'Completed',
        'Cancelled',
      ],
      default: 'Confirmed',
    },
    group: { type: String, enum: ['active', 'past'], default: 'active', index: true },
    fulfillment: { type: String, enum: ['Pickup', 'Delivery'], default: 'Pickup' },
    address: { type: String, required: true, trim: true, maxlength: 240 },
    contact: { type: String, required: true, trim: true, maxlength: 100 },
    paymentMethod: {
      type: String,
      enum: ['UPI', 'Cash on delivery', 'Card / NetBanking'],
      default: 'UPI',
    },
    sellerName: { type: String, trim: true, default: '' },
    buyerName: { type: String, trim: true, default: '' },
  },
  { timestamps: true },
);

export const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);

export function serializeOrder(doc, currentUserId) {
  const isSeller = currentUserId && String(doc.sellerId) === String(currentUserId);
  return {
    id: doc.orderCode,
    mongoId: String(doc._id),
    listingId: String(doc.listingId),
    buyerId: String(doc.buyerId),
    sellerId: String(doc.sellerId),
    isSellerOrder: Boolean(isSeller),
    title: doc.title,
    emoji: doc.emoji,
    imageUrl: doc.imageUrl || null,
    unitPrice: doc.unitPrice,
    quantity: doc.quantity,
    deliveryFee: doc.deliveryFee,
    total: doc.total,
    status: doc.status,
    group: doc.group,
    fulfillment: doc.fulfillment,
    address: doc.address,
    contact: doc.contact,
    paymentMethod: doc.paymentMethod,
    counterparty: isSeller ? doc.buyerName || 'Buyer' : doc.sellerName || 'Seller',
    date: new Date(doc.createdAt).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
  };
}
