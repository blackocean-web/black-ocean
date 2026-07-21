import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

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

  // Close the mobile menu automatically if the viewport is resized back to desktop width
  useEffect(() => {
    const fn = () => { if (window.innerWidth > 860) setOpen(false); };
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  return (
    <>
      <header style={{
        ...navStyle,
        background:  (scrolled || open) ? "rgb(250, 252, 255)" : "transparent",
        backdropFilter: (scrolled || open) ? "blur(20px)" : "none",
        borderBottom: (scrolled || open) ? "1px solid rgba(212, 214, 217, 0.93)" : "none",
      }}>
         {/* Logo */}
        <Link to="/" onClick={() => setOpen(false)}
          style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <img
            src="/logo.png"
            alt="Black Ocean"
            style={{ height: 70, width: "auto", display: "block" }}
          />
        </Link>

        {/* Desktop nav */}
        <nav className="navbar-links-desktop" style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {LINKS.map(({ label, to }) => (
            <NavLink key={label} to={to} style={({ isActive }) => ({
              padding: "8px 12px", borderRadius: 7, fontSize: 14, fontWeight: 500,
              textDecoration: "none", color: isActive ? "#164D8C" : "#94a3b8",
              transition: "color 0.2s",
            })}>
              {label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-primary" style={{ marginLeft: 8, padding: "9px 20px", fontSize: 14 }}>
            Get a quote
          </Link>
        </nav>

        {/* Mobile hamburger toggle */}
        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setOpen(o => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </header>

      {/* Mobile dropdown menu */}
      {open && (
        <div className="navbar-mobile-menu">
          {LINKS.map(({ label, to }) => (
            <NavLink key={label} to={to} onClick={() => setOpen(false)}
              style={({ isActive }) => ({
                color: isActive ? "#164D8C" : "#5B6B78",
                fontWeight: isActive ? 700 : 500,
              })}>
              {label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-primary" onClick={() => setOpen(false)}
            style={{ marginTop: 10, textAlign: "center" }}>
            Get a quote
          </Link>
        </div>
      )}
    </>
  );
}