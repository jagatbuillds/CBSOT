import { imageUrl } from "../assets.js";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="section-heading"><h2>About Us</h2><p>We build thoughtful digital experiences together.</p></div>
      <div className="about-grid wrap">
        <img className="feature-image" src={imageUrl("about.jpg")} alt="The Knight Studios team working together" />
        <div className="about-copy">
          <h3>Voluptatem dignissimos provident quasi corporis</h3>
          <p>We bring design, technology, and clear thinking together to help ambitious brands grow online.</p>
          <p>Our team works closely with every client, shaping useful experiences from the first idea through launch.</p>
          <a className="text-link" href="#services">Discover our services <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}
