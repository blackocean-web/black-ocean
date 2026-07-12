import { useState, useEffect } from "react";
import API from "../services/api";
import { fetchBlogs } from "../services/api";
const FALLBACK = [
  { _id: 1, title: "Why we chose Java 21 for our backend", tag: "Engineering", readTime: "5 min", createdAt: new Date() },
  { _id: 2, title: "React 19 features you should use now",  tag: "Frontend",   readTime: "4 min", createdAt: new Date() },
  { _id: 3, title: "Building a startup with zero tech debt", tag: "Culture",    readTime: "6 min", createdAt: new Date() },
];

export default function Blog() {
  const [posts, setPosts] = useState(FALLBACK);
  useEffect(() => {
  const loadBlogs = async () => {
    try {
      const res = await fetchBlogs();
      console.log(res.data);
    } catch (err) {
      console.error(err);
    }
  };



  return (
    <section className="section" style={{ paddingTop: 120 }}>
      <div className="container" style={{ maxWidth: 760 }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p className="section-label">Insights</p>
          <h1 className="section-title">From the <span>deep</span></h1>
        </div>
        {posts.map(p => (
          <div key={p._id} className="card" style={{ display: "flex", justifyContent: "space-between",
            alignItems: "center", gap: 20, marginBottom: 16, cursor: "pointer" }}>
            <div>
              <span className="tag" style={{ marginBottom: 10, display: "inline-block" }}>{p.tag}</span>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 17,
                fontWeight: 700, color: "#f1f5f9", marginBottom: 6 }}>{p.title}</h3>
              <p style={{ color: "#475569", fontSize: 13 }}>
                {new Date(p.createdAt).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}
                {" · "}{p.readTime} read
              </p>
            </div>
            <span style={{ color: "#0ea5e9", fontSize: 22, flexShrink: 0 }}>→</span>
          </div>
        ))}
      </div>
    </section>
  );
    loadBlogs();
}, []);
}
