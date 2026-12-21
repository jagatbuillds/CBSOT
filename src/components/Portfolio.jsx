import { imageUrl } from "../assets.js";

const projects = Array.from({ length: 9 }, (_, i) => ({
  image: `portfolio/portfolio-${i + 1}.jpg`,
  name: `Creative Project ${String(i + 1).padStart(2, "0")}`,
  type: i < 3 ? "Web Design" : i < 6 ? "Branding" : "Digital",
}));

export default function Portfolio() {
  return (
    <section className="section" id="portfolio">
      <div className="section-heading"><h2>Portfolio</h2><p>A selection of work from our team.</p></div>
      <div className="portfolio-grid wrap">
        {projects.map((project) => <article className="portfolio-card" key={project.image}>
          <img src={imageUrl(project.image)} alt={project.name} loading="lazy" />
          <div className="portfolio-caption"><h3>{project.name}</h3><p>{project.type}</p></div>
        </article>)}
      </div>
    </section>
  );
}
