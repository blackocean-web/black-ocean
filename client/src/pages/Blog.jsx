import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaRegClock } from "react-icons/fa";
import { Link } from "react-router-dom";
import SectionLabel from "../components/ui/SectionLabel";

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };

// Placeholder posts — wire this up to your CMS/API and swap this array out.
// Images are from LoremFlickr (loremflickr.com), which serves real Creative
// Commons-licensed photos by keyword for free — good for placeholders, but
// swap in your own graphics/screenshots before this goes live.
const POSTS = [
  {
    slug: "websockets-vs-polling-trading-dashboards",
    title: "WebSockets vs. Polling: What We Learned Building a Real-Time Trading Dashboard",
    excerpt: "How we cut quote latency from 4 seconds to under 200ms for a fintech client, and the tradeoffs we hit along the way.",
    category: "Engineering",
    color: "#00b3ea",
    image: "https://loremflickr.com/1200/800/finance,trading,stockmarket",
    author: "Engineering Team",
    date: "Jul 8, 2026",
    readTime: "7 min read",
    featured: true,
  },
  {
    slug: "hipaa-compliant-offline-first-sync",
    title: "Building Offline-First Sync for a HIPAA-Compliant Healthcare App",
    excerpt: "Patchy clinic wifi meets strict compliance requirements — here's the sync architecture that kept both happy.",
    category: "Engineering",
    color: "#00b3ea",
    image: "https://loremflickr.com/800/500/healthcare,medical,clinic",
    author: "Engineering Team",
    date: "Jun 22, 2026",
    readTime: "6 min read",
  },
  {
    slug: "scaling-checkout-for-black-friday",
    title: "Scaling an E-Commerce Checkout for Black Friday: A Postmortem",
    excerpt: "Last year's sale caused two hours of downtime. This year it didn't. Here's what changed under the hood.",
    category: "Case Studies",
    color: "#BD151B",
    image: "https://loremflickr.com/800/500/ecommerce,shopping,warehouse",
    author: "ShopWave Project Team",
    date: "Jun 10, 2026",
    readTime: "9 min read",
  },
  {
    slug: "why-we-chose-react-and-java",
    title: "Why We Standardized on React and Java (and Ignored the Framework of the Month)",
    excerpt: "Our stack decisions are boring on purpose. Here's the reasoning behind picking longevity over hype.",
    category: "Engineering",
    color: "#00b3ea",
    image: "https://loremflickr.com/800/500/programming,code,developer",
    author: "Engineering Team",
    date: "May 29, 2026",
    readTime: "5 min read",
  },
  {
    slug: "anomaly-detection-for-non-technical-teams",
    title: "Designing an Analytics Tool Non-Technical Teams Actually Use",
    excerpt: "Dashboards nobody opens are worse than no dashboard. How we designed DataLens around plain-language alerts instead.",
    category: "Product",
    color: "#F7B500",
    image: "https://loremflickr.com/800/500/analytics,dashboard,data",
    author: "Product Team",
    date: "May 14, 2026",
    readTime: "6 min read",
  },
  {
    slug: "black-ocean-hits-18-engineers",
    title: "Black Ocean Is Now 18 Engineers — Here's What's Changing",
    excerpt: "Growing a studio without losing the thing that made clients pick us in the first place.",
    category: "Company",
    color: "#8B5CF6",
    image: "https://loremflickr.com/800/500/office,team,startup",
    author: "Founders",
    date: "Apr 30, 2026",
    readTime: "4 min read",
  },
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...new Set(POSTS.map(p => p.category))],
    []
  );

  const featured = POSTS.find(p => p.featured);
  const rest = POSTS.filter(p => !p.featured);
  const filtered = activeCategory === "All" ? rest : rest.filter(p => p.category === activeCategory);

  return (
    <>
      <section className="pt-32 pb-16 px-5">
        <div className="max-w-3xl mx-auto text-center">
          <SectionLabel>Blog</SectionLabel>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-[#12283F] mb-5">
            Notes from the <span className="text-[#BD151B]">studio</span>
          </h1>
          <p className="text-[#5B6B78] leading-relaxed">
            Engineering deep-dives, project postmortems, and the occasional update on
            what we're building here. No fluff, no sponsored content.
          </p>
        </div>
      </section>

      {/* Featured post */}
      {featured && (
        <section className="px-5 pb-16">
          <div className="max-w-5xl mx-auto">
            <Link to={`/blog/${featured.slug}`}>
              <div className="bg-white border border-[#E5EAF0] rounded-2xl overflow-hidden shadow-sm
                hover:border-[#BD151B]/30 hover:shadow-lg transition-all duration-300 grid md:grid-cols-2">
                <div className="h-56 md:h-full overflow-hidden">
                  <img src={featured.image} alt={featured.title}
                    className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <span className="tag" style={{ alignSelf: "flex-start" }}>{featured.category}</span>
                  <h2 className="font-display text-2xl font-bold text-[#12283F] mt-3 mb-3 leading-snug">
                    {featured.title}
                  </h2>
                  <p className="text-[#5B6B78] text-sm leading-relaxed mb-5">{featured.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-[#5B6B78]">
                    <span>{featured.author}</span>
                    <span>·</span>
                    <span>{featured.date}</span>
                    <span className="flex items-center gap-1"><FaRegClock className="text-[10px]" /> {featured.readTime}</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Category filter */}
      <section className="px-5">
        <div className="max-w-5xl mx-auto flex gap-3 flex-wrap justify-center mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                background: activeCategory === cat ? "#12283F" : "transparent",
                color: activeCategory === cat ? "#ffffff" : "#5B6B78",
                border: `1px solid ${activeCategory === cat ? "#12283F" : "#E5EAF0"}`,
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Post grid */}
      <section className="px-5 pb-24">
        <div className="grid-3 max-w-5xl mx-auto">
          {filtered.map((p, i) => (
            <motion.div key={p.slug} initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ delay: i * 0.08, duration: 0.5 }}>
              <Link to={`/blog/${p.slug}`}>
                <div className="card" style={{ height: "100%" }}>
                  <img src={p.image} alt={p.title} className="thumb" loading="lazy" />
                  <span className="tag">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <div className="flex items-center gap-3 text-xs text-[#5B6B78] mb-4">
                    <span>{p.date}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><FaRegClock className="text-[10px]" /> {p.readTime}</span>
                  </div>
                  <span className="learn">Read more <FaArrowRight /></span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-[#5B6B78] mt-8">No posts in this category yet.</p>
        )}
      </section>

      {/* Newsletter */}
      <section className="py-20 px-5 text-center" style={{ background: "#073245" }}>
        <div className="max-w-md mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
            Get new posts by email
          </h2>
          <p className="text-white/60 text-sm mb-7">
            One email a month, max. Engineering notes only — no marketing spam.
          </p>
          <form className="flex gap-2 flex-wrap justify-center" onSubmit={e => e.preventDefault()}>
            <input
              type="email"
              placeholder="you@company.com"
              required
              className="flex-1 min-w-[220px] px-4 py-3 rounded-lg text-sm bg-white/10 border border-white/20
                text-white placeholder-white/40 focus:outline-none focus:border-[#BD151B]"
            />
            <button type="submit"
              className="px-6 py-3 rounded-lg text-sm font-semibold bg-[#BD151B] text-white
                hover:bg-[#a51218] transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}