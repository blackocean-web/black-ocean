import { useState } from "react";
import { submitContact } from "../services/api";
export default function Contact() {
  const [form, setForm]     = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await submitContact(form);
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section style={{ paddingTop: 120, paddingBottom: 100, padding: "120px 5% 100px" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: 80, alignItems: "start" }}>

        {/* Left info */}
        <div>
          <p className="section-label">Contact</p>
          <h1 className="section-title">Ready to dive <span>deep?</span></h1>
          <div style={{ width: 48, height: 3, background: "#0ea5e9", borderRadius: 2, margin: "20px 0 28px" }} />
          <p style={{ color: "#94a3b8", lineHeight: 1.8, marginBottom: 36 }}>
            Whether you have a half-baked idea or a full spec, we'd love to hear.
            We respond within 24 hours.
          </p>
          {[
            { icon: "📧", label: "Email",        value: "info@theblackoceanslabs.com" },
            { icon: "📍", label: "HQ",           value: "Navi Mumbai, India" },
            { icon: "🌐", label: "Works with",   value: "Clients worldwide" },
          ].map(c => (
            <div key={c.label} style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 20 }}>
              <div style={{ width: 44, height: 44, borderRadius: 10,
                background: "rgba(14,165,233,0.1)", border: "1px solid rgba(14,165,233,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                {c.icon}
              </div>
              <div>
                <p style={{ fontSize: 11, color: "#475569", fontWeight: 700,
                  letterSpacing: 1, textTransform: "uppercase", marginBottom: 2 }}>{c.label}</p>
                <p style={{ color: "#94a3b8", fontSize: 14 }}>{c.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="card" style={{ padding: 36 }}>
          {status === "success" ? (
            <div style={{ textAlign: "center", padding: "48px 0" }}>
              <div style={{ fontSize: 52, marginBottom: 16 }}>🌊</div>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 22,
                color: "#69bfed", marginBottom: 10 }}>Message received!</h3>
              <p style={{ color: "#64748b" }}>We'll reply within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div>
                <label className="form-label">Your name</label>
                <input type="text" placeholder="Arjun Sharma" required
                  value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div>
                <label className="form-label">Email address</label>
                <input type="email" placeholder="arjun@company.com" required
                  value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
              </div>
              <div>
                <label className="form-label">Your project</label>
                <textarea rows={5} placeholder="Tell us what you're building..." required
                  value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} />
              </div>
              {status === "error" && (
                <p style={{ color: "#71bbf8", fontSize: 14 }}>Something went wrong. Please try again.</p>
              )}
              <button type="submit" className="btn btn-primary" disabled={status === "loading"}>
                {status === "loading" ? "Sending..." : "Send message →"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}