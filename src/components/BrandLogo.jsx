export default function BrandLogo({ light = false }) {
  return (
    <div className={`brand ${light ? 'brand--light' : ''}`}>
      <div className="brand__mark" aria-hidden="true">A</div>
      <div>
        <div className="brand__name">Animal-Hub</div>
        <div className="brand__tagline">ANIMAL MARKETPLACE</div>
      </div>
    </div>
  );
}
