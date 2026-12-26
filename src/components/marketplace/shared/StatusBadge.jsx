export default function StatusBadge({ variant = 'muted', children }) {
  return <span className={`ah-badge ah-badge--${variant}`}>{children}</span>;
}
