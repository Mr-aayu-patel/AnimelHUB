import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    senderName: { type: String, trim: true, default: '' },
    text: { type: String, required: true, trim: true, maxlength: 1000 },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

const conversationSchema = new mongoose.Schema(
  {
    listingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Listing',
      required: true,
    },
    listingLabel: { type: String, required: true, trim: true },
    emoji: { type: String, default: '🐄' },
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
    buyerName: { type: String, trim: true, default: 'Buyer' },
    sellerName: { type: String, trim: true, default: 'Seller' },
    sellerRole: { type: String, enum: ['Seller', 'Product seller'], default: 'Seller' },
    reportedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    messages: [messageSchema],
    lastMessageAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

conversationSchema.index({ listingId: 1, buyerId: 1, sellerId: 1 }, { unique: true });

export const Conversation =
  mongoose.models.Conversation || mongoose.model('Conversation', conversationSchema);

export function serializeConversation(doc, currentUserId) {
  const uid = String(currentUserId);
  const isSeller = String(doc.sellerId) === uid;
  const lastTime = doc.lastMessageAt || doc.updatedAt || doc.createdAt;
  return {
    id: String(doc._id),
    listingId: String(doc.listingId),
    listingLabel: doc.listingLabel,
    emoji: doc.emoji,
    role: isSeller ? 'Buyer' : doc.sellerRole || 'Seller',
    participant: isSeller ? doc.buyerName || 'Buyer' : doc.sellerName || 'Seller',
    timeLabel: lastTime
      ? new Date(lastTime).toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
        })
      : 'Today',
    reported: (doc.reportedBy || []).some((id) => String(id) === uid),
    messages: (doc.messages || []).map((msg) => ({
      id: String(msg._id),
      sender: String(msg.senderId) === uid ? 'me' : 'other',
      text: msg.text,
      time: msg.createdAt
        ? new Date(msg.createdAt).toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
          })
        : 'Now',
    })),
  };
}
