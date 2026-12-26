export default function BootScreen({
  message,
  role = 'status',
  ariaLive,
  actions = null,
}) {
  return (
    <main className="ah-boot-screen" role={role} aria-live={ariaLive}>
      <div className="ah-boot-card">
        <div className="ah-boot-mark" aria-hidden="true">🐾</div>
        <h1>Animal-Hub</h1>
        <p>{message}</p>
        {actions && <div className="ah-boot-actions">{actions}</div>}
      </div>
    </main>
  );
}
