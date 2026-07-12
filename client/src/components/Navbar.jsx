import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";

const LINKS = [
  { label: "Home",      to: "/" },
  { label: "Services",  to: "/services" },
  { label: "About",     to: "/about" },
  { label: "Team",      to: "/team" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Pricing",   to: "/pricing" },
  { label: "Blog",      to: "/blog" },
];

const navStyle = {
  position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
  display: "flex", alignItems: "center", justifyContent: "space-between",
  padding: "0 5%", height: 68, transition: "all 0.3s",
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header style={{
      ...navStyle,
      background:  scrolled ? "rgba(4,8,15,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(30,58,95,0.4)" : "none",
    }}>
      {/* Logo */}
      <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
        <div style={{ width: 34, height: 34, borderRadius: 8,
          background: "linear-gradient(135deg,#0284c7,#0ea5e9)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🌊</div>
        <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700,
          fontSize: 19, color: "#f1f5f9" }}>
          Black<span style={{ color: "#0ea5e9" }}>Ocean</span>
        </span>
      </Link>

      {/* Desktop nav */}
      <nav style={{ display: "flex", gap: 4, alignItems: "center" }}>
        {LINKS.map(({ label, to }) => (
          <NavLink key={label} to={to} style={({ isActive }) => ({
            padding: "8px 12px", borderRadius: 7, fontSize: 14, fontWeight: 500,
            textDecoration: "none", color: isActive ? "#0ea5e9" : "#94a3b8",
            transition: "color 0.2s",
          })}>
            {label}
          </NavLink>
        ))}
        <Link to="/contact" className="btn btn-primary" style={{ marginLeft: 8, padding: "9px 20px", fontSize: 14 }}>
          Get a quote
        </Link>
      </nav>
    </header>
  );
}