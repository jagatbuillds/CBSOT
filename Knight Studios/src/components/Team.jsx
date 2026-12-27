import { imageUrl } from "../assets.js";

const members = [
  ["Walter White", "Chief Executive Officer", "Leads the studio with a focus on clear ideas and lasting partnerships."],
  ["Sarah Jhonson", "Product Designer", "Creates friendly, useful experiences for people and the teams behind them."],
  ["William Anderson", "Lead Developer", "Builds dependable digital products with care and attention to detail."],
];

export default function Team() {
  return (
    <section className="section" id="team">
      <div className="section-heading"><h2>Team Members</h2><p>A small team with big ideas and a shared love of good work.</p></div>
      <div className="team-grid wrap">
        {members.map(([name, role, bio], i) => <article className="team-card" key={name}>
          <img src={imageUrl(`team/team-${i + 1}.jpg`)} alt={name} loading="lazy" />
          <h3>{name}</h3><p className="role">{role}</p><p>{bio}</p>
        </article>)}
      </div>
    </section>
  );
}
