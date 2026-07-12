import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
        <div style={{ width: 34, height: 34, borderRadius: 8,
          background: "linear-gradient(135deg,#0284c7,#0ea5e9)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🌊</div>
        <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700,
          fontSize: 19, color: "#f1f5f9" }}>
          Black<span style={{ color: "#0ea5e9" }}>Ocean</span>
        </span>
      </Link>
      
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/team">Team</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/blog">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            <li><Link to="/services">Web Development</Link></li>
            <li><Link to="/services">Mobile Development</Link></li>
            <li><Link to="/services">Cloud &amp; DevOps</Link></li>
            <li><Link to="/services">AI &amp; Machine Learning</Link></li>
          </ul>
        </div>
        <div>
          <h4>Get in touch</h4>
          <ul>
            <li><Link to="/pricing">Pricing</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><a href="mailto:info@theblackoceanslabs.com">info@theblackoceanslabs.com</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">© 2026 BlackOcean. All rights reserved.</div>
    </footer>
  );
}