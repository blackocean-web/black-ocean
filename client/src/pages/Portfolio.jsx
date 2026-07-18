import { useState, useEffect, useMemo } from "react";
import { fetchProjects } from "../services/api";

const FALLBACK = [
  { _id: 1, title: "FinPulse",  category: "Fintech",    tech: ["React","Java","AWS"],
    challenge: "A mid-size brokerage was losing traders to competitors over stale data — their legacy dashboard polled prices every few seconds, and quote latency regularly hit 4+ seconds during volatile sessions.",
    approach: "We rebuilt the data layer around WebSockets and replaced the polling architecture entirely, redesigning the dashboard to render incremental updates instead of full refreshes.",
    result: "Quote latency dropped to under 200ms. Traders now see portfolio risk update live as the market moves, and the client reported a measurable drop in support tickets tied to \"frozen\" prices." },
  { _id: 2, title: "MediTrack", category: "Healthtech", tech: ["React Native","Spring"],
    challenge: "A multi-clinic healthcare group needed a single patient management system to replace three disconnected tools, without compromising HIPAA compliance or losing functionality during rural connectivity drops.",
    approach: "We built the app HIPAA-compliant from day one — encrypted at rest and in transit — with an offline-first sync layer so front-desk staff can keep working through spotty connections and reconcile automatically once back online.",
    result: "Now used daily across clinics in three states, with zero compliance incidents since launch and a reported 30% reduction in patient check-in time." },
  { _id: 3, title: "ShopWave",  category: "E-commerce", tech: ["React","Node.js"],
    challenge: "The client's existing checkout and inventory services couldn't survive Black Friday-level traffic spikes — the prior year's sale caused two hours of downtime during peak hours.",
    approach: "We re-architected the checkout flow and inventory service around horizontally scalable, queue-backed workers, and load-tested against 5x the prior year's peak traffic before launch.",
    result: "The platform now processes 10,000+ orders a day with zero downtime through two subsequent peak seasons, plus a new merchant dashboard giving the team real-time sales visibility." },
  { _id: 4, title: "DataLens",  category: "SaaS",       tech: ["React","Python","ML"],
    challenge: "The client's ops team was spending roughly 15 hours a week manually digging through spreadsheets to spot operational anomalies — by the time issues were found, they'd often already caused downstream costs.",
    approach: "We built an AI-powered analytics platform that ingests operational data continuously and surfaces anomalies in plain language, so non-technical staff can act on findings without needing a data analyst.",
    result: "The ops team now gets same-day anomaly alerts instead of weekly retrospective reports, reclaiming an estimated 15 hours a week previously spent on manual review." },
];

const STATS = [
  { v: "40+", l: "Projects delivered" },
  { v: "4",   l: "Industries served" },
  { v: "$0",  l: "Compliance incidents" },
  { v: "6yr", l: "Avg. client relationship" },
];

function CaseStudyBlock({ label, text }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
        color: "#BD151B", marginBottom: 4 }}>{label}</p>
      <p style={{ color: "#5B6B78", fontSize: 14, lineHeight: 1.7 }}>{text}</p>
    </div>
  );
}

export default function Portfolio() {
  const [projects, setProjects] = useState(FALLBACK);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    fetchProjects()
      .then(res => { if (res.data.data.length) setProjects(res.data.data); })
      .catch(() => {});
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(projects.map(p => p.category))],
    [projects]
  );

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section className="section" style={{ paddingTop: 120 }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <p className="section-label">Our work</p>
          <h1 className="section-title">Projects we're <span>proud of</span></h1>
        </div>
        <p style={{ color: "#5B6B78", fontSize: 16, lineHeight: 1.75, maxWidth: 680,
          margin: "0 auto 48px", textAlign: "center" }}>
          Every project on this page started as a business problem, not a feature list.
          We work in small, senior teams — no account-manager layers, no handoffs to
          offshore juniors halfway through the build — so the people who scope the work
          are the same people who ship it. Below are a few we're especially proud of,
          across fintech, healthtech, e-commerce, and SaaS.
        </p>

        {/* Stats strip */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16,
          maxWidth: 780, margin: "0 auto 56px" }}>
          {STATS.map(s => (
            <div key={s.l} style={{ background: "#F5F8FA", border: "1px solid #E5EAF0",
              borderRadius: 12, padding: "18px 12px", textAlign: "center" }}>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 26, fontWeight: 800,
                color: "#12283F" }}>{s.v}</div>
              <div style={{ fontSize: 12, color: "#5B6B78", marginTop: 4 }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Filter bar */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginBottom: 40 }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              style={{
                padding: "8px 18px", borderRadius: 999, fontSize: 13.5, fontWeight: 600,
                cursor: "pointer", transition: "all .2s ease",
                background: activeFilter === cat ? "#BD151B" : "transparent",
                color: activeFilter === cat ? "#ffffff" : "#12283F",
                border: `1px solid ${activeFilter === cat ? "#BD151B" : "#E5EAF0"}`,
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid-2">
          {filtered.map(p => (
            <div key={p._id} className="card">
              <span className="tag" style={{ marginBottom: 12, display: "inline-block" }}>{p.category}</span>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 22,
                fontWeight: 700, color: "#12283F", marginBottom: 14 }}>{p.title}</h3>

              {p.challenge ? (
                <>
                  <CaseStudyBlock label="Challenge" text={p.challenge} />
                  <CaseStudyBlock label="Approach" text={p.approach} />
                  <CaseStudyBlock label="Result" text={p.result} />
                </>
              ) : (
                <p style={{ color: "#5B6B78", fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>{p.desc}</p>
              )}

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
                {p.tech.map(t => (
                  <span key={t} style={{ background: "#F5F8FA", border: "1px solid #E5EAF0",
                    color: "#5B6B78", fontSize: 12, padding: "3px 10px", borderRadius: 6 }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 72, maxWidth: 600, marginLeft: "auto", marginRight: "auto" }}>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 26, fontWeight: 700,
            color: "#12283F", marginBottom: 14 }}>Don't see your industry?</h2>
          <p style={{ color: "#5B6B78", fontSize: 15, lineHeight: 1.7 }}>
            These are a snapshot, not the full list. We've also shipped logistics
            platforms, internal tooling for manufacturing teams, and a handful of
            projects under NDA we can walk you through on a call. If you're evaluating
            us for something outside what's shown here, get in touch and we'll share
            work that's closer to your space.
          </p>
        </div>
      </div>
    </section>
  );
}