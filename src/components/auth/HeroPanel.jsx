import { BrandLogo } from '../common';

export default function HeroPanel() {
  return (
    <section className="hero-panel">
      <BrandLogo light />
      <div className="hero-copy">
        <span className="hero-eyebrow">WELCOME TO ANIMAL-HUB</span>
        <h1>A better way to care, connect <span>&amp; trade.</span></h1>
        <p>Discover a trusted marketplace for pets, livestock and animal essentials — all in one place.</p>
      </div>
      <div className="hero-art" aria-label="Illustration of farm animals">
        <div className="hero-art__sun" />
        <div className="animal animal--cow" role="img" aria-label="Cow">🐄</div>
        <div className="animal animal--dog" role="img" aria-label="Dog">🐕</div>
        <div className="hero-art__caption">A happier world for every animal.</div>
      </div>
      <div className="hero-footer"><span>♥</span> Built for animal lovers, by animal lovers.</div>
    </section>
  );
}
