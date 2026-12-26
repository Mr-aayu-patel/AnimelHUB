import mongoose from 'mongoose';

const supportMessageSchema = new mongoose.Schema(
  {
    sender: {
      type: String,
      enum: ['user', 'bot', 'agent'],
      required: true,
    },
    text: { type: String, required: true, trim: true, maxlength: 1500 },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

const supportConversationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    userName: { type: String, trim: true, default: 'User' },
    userEmail: { type: String, trim: true, lowercase: true, default: '' },
    channel: { type: String, default: 'support-bot' },
    status: { type: String, enum: ['open', 'resolved'], default: 'open' },
    messages: [supportMessageSchema],
    lastMessageAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
    collection: 'supportconversations',
  },
);

export const SupportConversation =
  mongoose.models.SupportConversation ||
  mongoose.model('SupportConversation', supportConversationSchema);

export function serializeSupportConversation(doc) {
  return {
    id: String(doc._id),
    channel: doc.channel || 'support-bot',
    status: doc.status || 'open',
    userName: doc.userName,
    userEmail: doc.userEmail,
    lastMessageAt: doc.lastMessageAt,
    messages: (doc.messages || []).map((msg) => ({
      id: String(msg._id),
      sender: msg.sender,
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
