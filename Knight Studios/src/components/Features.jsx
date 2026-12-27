import { imageUrl } from "../assets.js";

const features = [
  ["Modi sit es", "Careful planning and creative thinking for every project."],
  ["Undepraetendum sed", "Flexible experiences designed to work across devices."],
  ["Pariatur explicabo vel", "A clear, consistent direction from first idea to launch."],
  ["Norstrum qui quasi", "Reliable support and thoughtful details throughout."],
];

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="feature-tabs wrap">
        <img src={imageUrl("featured-1.png")} alt="Knight Studios featured project" loading="lazy" />
        <div className="feature-list">
          {features.map(([title, text]) => <article className="feature-item" key={title}><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </div>
    </section>
  );
}
