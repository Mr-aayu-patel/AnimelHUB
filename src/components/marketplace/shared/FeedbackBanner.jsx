export default function FeedbackBanner({ message, variant = 'danger' }) {
  if (!message) return null;
  return (
    <p
      className={`ah-badge ah-badge--${variant}`}
      style={{ borderRadius: 10, padding: '8px 12px', whiteSpace: 'normal' }}
      role={variant === 'danger' ? 'alert' : 'status'}
    >
      {message}
    </p>
  );
}
