import { useState, useEffect } from "react";
import { fetchProjects } from "../services/api";
const FALLBACK = [
  { _id: 1, title: "FinPulse",  category: "Fintech",    tech: ["React","Java","AWS"],   desc: "Real-time trading dashboard." },
  { _id: 2, title: "MediTrack", category: "Healthtech", tech: ["React Native","Spring"], desc: "Patient management app." },
  { _id: 3, title: "ShopWave",  category: "E-commerce", tech: ["React","Node.js"],       desc: "10k+ orders/day platform." },
  { _id: 4, title: "DataLens",  category: "SaaS",       tech: ["React","Python","ML"],   desc: "AI-powered analytics." },
];

export default function Portfolio() {
  const [projects, setProjects] = useState(FALLBACK);

  useEffect(() => {
    fetchProjects()
      .then(res => { if (res.data.data.length) setProjects(res.data.data); })
      .catch(() => {});
  }, []);

  return (
    <section className="section" style={{ paddingTop: 120 }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p className="section-label">Our work</p>
          <h1 className="section-title">Projects we're <span>proud of</span></h1>
        </div>
        <div className="grid-2">
          {projects.map(p => (
            <div key={p._id} className="card">
              <span className="tag" style={{ marginBottom: 12, display: "inline-block" }}>{p.category}</span>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 22,
                fontWeight: 700, color: "#f1f5f9", marginBottom: 10 }}>{p.title}</h3>
              <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>{p.desc}</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {p.tech.map(t => (
                  <span key={t} style={{ background: "#060d1a", border: "1px solid rgba(30,58,95,0.6)",
                    color: "#64748b", fontSize: 12, padding: "3px 10px", borderRadius: 6 }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}