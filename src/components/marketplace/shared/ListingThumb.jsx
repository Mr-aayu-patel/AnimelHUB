export default function ListingThumb({
  imageUrl,
  alt = '',
  emoji = '🐾',
  size,
  fontSize,
  round = false,
  ariaHidden = false,
}) {
  const style = {};
  if (size) {
    style.width = size;
    style.height = size;
  }
  if (fontSize) {
    style.fontSize = fontSize;
  }
  if (round) {
    style.borderRadius = '50%';
  }

  return (
    <div
      className="ah-listing-card__thumb"
      style={Object.keys(style).length > 0 ? style : undefined}
      aria-hidden={ariaHidden && !imageUrl ? true : undefined}
    >
      {imageUrl ? (
        <img className="ah-thumb-img" src={imageUrl} alt={alt} />
      ) : (
        emoji
      )}
    </div>
  );
}
