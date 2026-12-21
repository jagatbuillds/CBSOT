import { imageUrl } from "../assets.js";

export default function Clients() {
  return (
    <section className="clients section-soft" aria-label="Our clients">
      <div className="client-logos wrap">
        {Array.from({ length: 6 }, (_, i) => <img key={i} src={imageUrl(`clients/client-${i + 1}.png`)} alt={`Client ${i + 1}`} loading="lazy" />)}
      </div>
    </section>
  );
}
