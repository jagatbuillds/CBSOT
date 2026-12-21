import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }
  return (
    <section className="section section-soft" id="contact">
      <div className="section-heading"><h2>Contact</h2><p>Tell us about the project you have in mind.</p></div>
      <div className="contact-grid wrap">
        <div className="contact-info">
          <div><span className="contact-icon">⌖</span><p><strong>Location</strong><br />New York, NY 535022</p></div>
          <div><span className="contact-icon">✉</span><p><strong>Email</strong><br />info@knightstudios.com</p></div>
          <div><span className="contact-icon">☎</span><p><strong>Call</strong><br />+1 5589 55488 55</p></div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Your Name<input name="name" type="text" placeholder="Your name" required /></label>
            <label>Your Email<input name="email" type="email" placeholder="you@example.com" required /></label>
          </div>
          <label>Subject<input name="subject" type="text" placeholder="What would you like to discuss?" required /></label>
          <label>Message<textarea name="message" rows="5" placeholder="Tell us about your project" required /></label>
          <button className="button" type="submit">Send Message</button>
          <p className="form-note" role="status">{sent ? "Thanks for reaching out. Your message is ready to send." : ""}</p>
        </form>
      </div>
    </section>
  );
}
