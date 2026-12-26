export default function AuthMessage({ message, type = 'error' }) {
  if (!message) return null;
  return (
    <p
      className={`form-message ${type === 'success' ? 'form-message--success' : ''}`}
      role="status"
    >
      {message}
    </p>
  );
}
