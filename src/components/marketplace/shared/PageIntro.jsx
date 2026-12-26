export default function PageIntro({ title, subtitle }) {
  return (
    <div className="ah-page-intro">
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
