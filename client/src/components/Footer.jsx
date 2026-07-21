import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaXTwitter, FaLinkedinIn } from "react-icons/fa6";

const socials = [
  { icon: FaFacebookF, label: "Facebook",  href: "#" },
  { icon: FaInstagram, label: "Instagram", href: "#" },
  { icon: FaXTwitter,  label: "Twitter",   href: "#" },
  { icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
];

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
          fontSize: 19, color: "#d60909d5" }}>
          the Black<span style={{ color: "#0ea5e9" }}>Ocean labs</span>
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
          <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                style={{
                  width: 34, height: 34, borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#93AEB4",
                  fontSize: 14,
                  transition: "all .2s ease",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = "#ffffff";
                  e.currentTarget.style.background = "#00b3ea";
                  e.currentTarget.style.borderColor = "#00b3ea";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = "#93AEB4";
                  e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                }}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom">© 2026 BlackOcean. All rights reserved.</div>
    </footer>
  );
}