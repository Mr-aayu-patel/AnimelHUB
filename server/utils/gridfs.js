import mongoose from 'mongoose';
import { Readable } from 'node:stream';
import { getImageBucket } from '../config/db.js';

export const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export function safeObjectId(value) {
  if (!value || !mongoose.Types.ObjectId.isValid(value)) {
    return null;
  }
  return new mongoose.Types.ObjectId(value);
}

export function uploadBufferToGridFS({
  buffer,
  filename,
  contentType,
  ownerId,
  purpose = 'listing',
}) {
  return new Promise((resolve, reject) => {
    const bucket = getImageBucket();
    const uploadStream = bucket.openUploadStream(filename, {
      contentType,
      metadata: {
        ownerId: ownerId ? String(ownerId) : null,
        purpose,
        contentType,
      },
    });

    uploadStream.on('error', reject);
    uploadStream.on('finish', () => {
      resolve({
        id: String(uploadStream.id),
        url: `/api/images/${uploadStream.id}`,
        filename,
        contentType,
      });
    });

    Readable.from(buffer).pipe(uploadStream);
  });
}

export async function deleteGridFSFile(id) {
  const objectId = safeObjectId(id);
  if (!objectId) return false;
  try {
    await getImageBucket().delete(objectId);
    return true;
  } catch {
    return false;
  }
}
