import dns from 'node:dns';
import mongoose from 'mongoose';
import { env } from './env.js';

let imageBucket = null;

function ensureSrvDns() {
  if (!env.mongodbUri.startsWith('mongodb+srv://')) return;
  const custom = process.env.DNS_SERVERS;
  if (custom) {
    dns.setServers(custom.split(',').map((s) => s.trim()).filter(Boolean));
    return;
  }
  const current = dns.getServers();
  const onlyLoopback = current.every((s) => s === '127.0.0.1' || s === '::1');
  if (onlyLoopback) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  }
}

export async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (env.mongodbUri.includes('<db_password>')) {
    throw new Error(
      'Replace <db_password> in .env with your MongoDB Atlas database user password before starting the server.',
    );
  }

  ensureSrvDns();
  mongoose.set('strictQuery', true);
  await mongoose.connect(env.mongodbUri, {
    serverSelectionTimeoutMS: 8000,
  });

  imageBucket = new mongoose.mongo.GridFSBucket(mongoose.connection.db, {
    bucketName: 'images',
  });

  // Migrate legacy single-field email_1 unique index on emailotps to { email, purpose }.
  try {
    const otpCollection = mongoose.connection.db.collection('emailotps');
    const indexes = await otpCollection.indexes();
    if (indexes.some((idx) => idx.name === 'email_1')) {
      await otpCollection.dropIndex('email_1');
    }
    await otpCollection.createIndex({ email: 1, purpose: 1 }, { unique: true });
  } catch {
    // Collection may not exist yet; Mongoose creates the compound index on first write.
  }

  console.log(
    `[db] You successfully connected to MongoDB! Database: "${mongoose.connection.name}"`,
  );
  return mongoose.connection;
}

export async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    imageBucket = null;
    console.log('[db] Disconnected from MongoDB.');
  }
}

export function isDbConnected() {
  return mongoose.connection.readyState === 1;
}

export function getImageBucket() {
  if (!imageBucket) {
    if (!mongoose.connection.db) {
      throw new Error('MongoDB connection is not initialized.');
    }
    imageBucket = new mongoose.mongo.GridFSBucket(mongoose.connection.db, {
      bucketName: 'images',
    });
  }
  return imageBucket;
}
