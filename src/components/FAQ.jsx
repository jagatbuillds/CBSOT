import { imageUrl } from "../assets.js";

const questions = [
  ["Non consectetur nam at lectus urna duis?", "We begin by learning about your audience, goals, and the challenge the project needs to solve."],
  ["Feugiat scelerisque varius morbi enim nunc?", "Our team shares progress at each stage so you can review the work and give feedback."],
  ["Dolor sit amet consectetur adipiscing elit?", "We can support design, development, launch, and ongoing improvements after launch."],
];

export default function FAQ() {
  return (
    <section className="section section-soft" id="faq">
      <div className="faq-grid wrap">
        <div className="faq-intro"><h3>Questions about working with us?</h3><p>Here are a few details about how our team works with clients.</p><img className="feature-image" src={imageUrl("why-us.jpg")} alt="Our team planning a project" loading="lazy" /></div>
        <div className="faq-list">
          {questions.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{String(index + 1).padStart(2, "0")} &nbsp; {question}</summary><p>{answer}</p></details>)}
        </div>
      </div>
    </section>
  );
}
