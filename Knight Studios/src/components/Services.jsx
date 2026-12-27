import { imageUrl } from "../assets.js";

const services = [
  ["◈", "Web Design", "Beautiful, easy-to-use websites shaped around your audience."],
  ["▣", "Mobile Apps", "Useful mobile experiences designed for everyday moments."],
  ["◎", "Digital Strategy", "A clear plan to turn your goals into the right product."],
  ["✦", "Brand Identity", "A consistent visual language that makes your brand memorable."],
];

export default function Services() {
  return (
    <section className="section section-soft" id="services">
      <div className="section-heading"><h2>Services</h2><p>Good thinking, clear design, dependable delivery.</p></div>
      <div className="services-grid wrap">
        <ul className="service-list">
          {services.map(([icon, name, description]) => <li key={name}><span className="service-icon">{icon}</span><div><h3>{name}</h3><p>{description}</p></div></li>)}
        </ul>
        <img className="feature-image" src={imageUrl("services.jpg")} alt="Creative workspace for digital design" />
      </div>
    </section>
  );
}
