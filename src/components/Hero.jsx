import { imageUrl, heroBackground } from "../assets.js";

export default function Hero() {
  return (
    <section className="hero" id="home" style={{ backgroundImage: `linear-gradient(#080a0ca8,#080a0cd9), url("${heroBackground}")` }}>
      <div className="hero-content">
        <img className="hero-logo" src={imageUrl("hero-logo.png")} alt="Knight Studios emblem" />
        <h1>Welcome To Knight Studios</h1>
        <p>We are a team of talented designers making websites with care.</p>
        <a className="button" href="#about">Get Started</a>
      </div>
    </section>
  );
}
