import { imageUrl } from "../assets.js";

const testimonials = [
  ["Saul Goodman", "Ceo & Founder", "The team made a complex project feel clear and manageable from day one."],
  ["Sara Wilsson", "Designer", "Thoughtful collaboration and a result our customers love using."],
  ["Jena Karlis", "Store Owner", "They listened carefully and delivered a website that feels like us."],
  ["Matt Brandon", "Freelancer", "A reliable creative partner with excellent attention to detail."],
  ["John Larson", "Entrepreneur", "The whole experience was smooth, open, and genuinely collaborative."],
];

export default function Testimonials() {
  return (
    <section className="section section-soft" id="testimonials">
      <div className="section-heading"><h2>What Clients Say</h2><p>Good partnerships make good work possible.</p></div>
      <div className="testimonial-grid wrap">
        {testimonials.map(([name, role, quote], index) => <article className="testimonial-card" key={name}>
          <img src={imageUrl(`testimonials/testimonials-${index + 1}.jpg`)} alt={name} loading="lazy" />
          <div><h3>{name}</h3><p className="role">{role}</p><blockquote>“{quote}”</blockquote></div>
        </article>)}
      </div>
    </section>
  );
}
