import { imageUrl } from "../assets.js";

export default function Footer() {
  return (
    <footer className="footer">
      <a className="footer-brand" href="#home"><img src={imageUrl("hero-logo.png")} alt="" />Knight Studios</a>
      <p className="footer-tagline">Clear ideas. Good work. Better together.</p>
      <p className="copyright">© 2025 <strong>Knight Studios</strong>. All Rights Reserved.</p>
    </footer>
  );
}
