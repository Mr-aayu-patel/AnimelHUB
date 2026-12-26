export default function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="ah-toast" role="status" aria-live="polite">
      {message}
    </div>
  );
}
