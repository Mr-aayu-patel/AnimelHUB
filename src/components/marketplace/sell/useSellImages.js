import { useEffect, useRef, useState } from 'react';
import { MAX_SELL_IMAGES, MAX_SELL_IMAGE_BYTES } from './sellHelpers';

export function useSellImages(editingListing, onError) {
  const [existingImages, setExistingImages] = useState(() =>
    (editingListing?.imageIds || []).map((id, idx) => ({
      id,
      url: editingListing.imageUrls?.[idx] || `/api/images/${id}`,
    })),
  );
  const [newFiles, setNewFiles] = useState([]);
  const previewUrlsRef = useRef([]);

  useEffect(() => {
    const urls = previewUrlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const handleFilePick = (event) => {
    const picked = Array.from(event.target.files || []);
    event.target.value = '';
    if (picked.length === 0) return;

    const remaining = MAX_SELL_IMAGES - existingImages.length - newFiles.length;
    if (remaining <= 0) {
      onError?.(`You can upload up to ${MAX_SELL_IMAGES} images per listing.`);
      return;
    }

    const accepted = [];
    for (const file of picked.slice(0, remaining)) {
      if (!file.type.startsWith('image/')) {
        onError?.('Only image files (JPG, PNG, WebP, GIF) are supported.');
        continue;
      }
      if (file.size > MAX_SELL_IMAGE_BYTES) {
        onError?.(`${file.name} is larger than 5 MB.`);
        continue;
      }
      const previewUrl = URL.createObjectURL(file);
      previewUrlsRef.current.push(previewUrl);
      accepted.push({ file, previewUrl });
    }

    if (accepted.length > 0) {
      setNewFiles((prev) => [...prev, ...accepted]);
      onError?.('');
    }
  };

  const removeExistingImage = (id) => {
    setExistingImages((prev) => prev.filter((item) => item.id !== id));
  };

  const removeNewFile = (previewUrl) => {
    URL.revokeObjectURL(previewUrl);
    previewUrlsRef.current = previewUrlsRef.current.filter((u) => u !== previewUrl);
    setNewFiles((prev) => prev.filter((item) => item.previewUrl !== previewUrl));
  };

  const firstPreviewUrl = existingImages[0]?.url || newFiles[0]?.previewUrl || null;

  return {
    existingImages,
    newFiles,
    firstPreviewUrl,
    handleFilePick,
    removeExistingImage,
    removeNewFile,
  };
}
