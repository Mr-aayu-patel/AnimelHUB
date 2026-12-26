import { useRef, useState } from 'react';
import ListingThumb from './ListingThumb';

export function AvatarDisplay({ avatarUrl, name, fallbackEmoji = '🐾' }) {
  return (
    <div className="ah-avatar-wrap">
      {avatarUrl ? (
        <img src={avatarUrl} alt={name} className="ah-avatar-img" />
      ) : (
        <ListingThumb
          emoji={fallbackEmoji}
          size={52}
          fontSize={24}
          round
          ariaHidden
        />
      )}
    </div>
  );
}

export function AvatarUploadButton({
  hasAvatar = false,
  onUpload,
  onInvalidFile,
  uploadLabel = 'Upload photo',
  changeLabel = 'Change photo',
  uploadingLabel = 'Uploading…',
  style,
}) {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !onUpload) return;

    if (!file.type.startsWith('image/')) {
      onInvalidFile?.('Please select an image file (JPG, PNG, WebP, or GIF).');
      return;
    }

    setUploading(true);
    try {
      await onUpload(file);
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
      <button
        type="button"
        className="ah-btn ah-btn--outline ah-btn--sm"
        style={style}
        disabled={uploading}
        onClick={() => fileInputRef.current?.click()}
      >
        {uploading ? uploadingLabel : hasAvatar ? changeLabel : uploadLabel}
      </button>
    </>
  );
}
