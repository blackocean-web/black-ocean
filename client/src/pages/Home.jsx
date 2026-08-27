import { motion } from "framer-motion";
import { Link } from "react-router-dom";

/* ---------- tokens ---------- */
const SURFACE = "#FAFAF9";      // page background
const PANEL = "#FFFFFF";        // card background
const LINE = "#E3E3E0";         // hairline / border, cooler + quieter than a warm "oat"
const INK = "#12141A";          // body text, near-black
const BRAND = "#14529B";        // brand navy, as originally set
const ACCENT = "#ff0000";       // brand red, as originally set
const MUTED = "#6B7280";        // secondary text
const SUCCESS = "#16A34A";      // status-green, deliberately muted (not neon)

/* ---------- spacing scale (single source of truth — this is what was drifting) ---------- */
const SECTION = "py-24 md:py-28";   // every major content section uses this, no exceptions
const STRIP = "py-7";               // thin info strips (status bar, stats, industries)

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

function Reveal({ children, delay = 0, className, y = 18 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const STACK = ["React JS", "Java", "Spring Boot", "Node.js", "AWS", "Docker", "PostgreSQL", "Kubernetes"];
const INDUSTRIES = ["Fintech", "Healthtech", "Logistics", "E-commerce", "Media", "SaaS"];

const STATS = [
  { v: "50+", l: "Projects shipped", icon: "rocket" },
  { v: "12", l: "Countries served", icon: "globe" },
  { v: "98%", l: "Client retention", icon: "heart" },
  { v: "4.9★", l: "Average rating", icon: "star" },
];

const LOOP_ITEMS = [
  { icon: "weekly-demo", title: "Weekly demos", desc: "See working software every Friday, not a status slide." },
  { icon: "async", title: "Async updates", desc: "A short written note lands in your inbox after every sprint." },
  { icon: "slack", title: "Direct access", desc: "Talk straight to the engineers on Slack, no account manager relay." },
];

const PROCESS = [
  { n: "01", title: "Discover", desc: "We map the problem, the users, and the constraints before writing a line of code." },
  { n: "02", title: "Design", desc: "Architecture and interface decisions get made together, on paper first." },
  { n: "03", title: "Build", desc: "Two-week cycles, shipped to staging continuously, reviewed in the open." },
  { n: "04", title: "Launch", desc: "We stay on call through rollout and the first weeks of real traffic." },
];

/* ---------- icons (all inline, no external assets) ---------- */
const IconRocket = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 3c3 1.5 5 5 4.7 9.3-1.8.4-3.6 1.4-4.7 2.7-1.1-1.3-2.9-2.3-4.7-2.7C6.9 8 8.9 4.5 12 3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><circle cx="12" cy="9.5" r="1.4" stroke="currentColor" strokeWidth="1.6" /><path d="M8.5 15.5L6 21l3.8-1.7M15.5 15.5L18 21l-3.8-1.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const IconGlobe = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" /><path d="M3.5 12h17M12 3.5c2.3 2.3 3.5 5.2 3.5 8.5s-1.2 6.2-3.5 8.5c-2.3-2.3-3.5-5.2-3.5-8.5S9.7 5.8 12 3.5z" stroke="currentColor" strokeWidth="1.6" /></svg>
);
const IconHeart = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 20s-7.5-4.6-9.8-9.4C.9 7.2 2.6 4 6 4c2 0 3.4 1 6 3.6C14.6 5 16 4 18 4c3.4 0 5.1 3.2 3.8 6.6C19.5 15.4 12 20 12 20z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
);
const IconStar = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 3.5l2.6 5.5 6 .7-4.4 4.1 1.2 6-5.4-3-5.4 3 1.2-6-4.4-4.1 6-.7L12 3.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
);
const IconWeeklyDemo = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><path d="M8.5 13l2.3-2.6L13 12l3-3.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const IconAsync = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 6v13a1 1 0 001 1h14a1 1 0 001-1V6M4 6l2.2-3h11.6L20 6" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M9 11h6M9 14.5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
);
const IconSlack = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="9" y="3" width="6" height="6" rx="1.6" stroke="currentColor" strokeWidth="1.6" /><rect x="9" y="15" width="6" height="6" rx="1.6" stroke="currentColor" strokeWidth="1.6" /><rect x="3" y="9" width="6" height="6" rx="1.6" stroke="currentColor" strokeWidth="1.6" /><rect x="15" y="9" width="6" height="6" rx="1.6" stroke="currentColor" strokeWidth="1.6" /></svg>
);
const IconCalendar = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M3.5 9.5h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
);
const IconBadge = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.6" /><path d="M8.5 13.5L7 21l5-2.6 5 2.6-1.5-7.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
);
const IconClock = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" /><path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const IconShield = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 3.5l7 2.6v5.4c0 4.6-3 7.9-7 9-4-1.1-7-4.4-7-9V6.1l7-2.6z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M9 12l2 2 4-4.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const IconCheck = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5.5 5.5L20 6.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const STAT_ICONS = { rocket: IconRocket, globe: IconGlobe, heart: IconHeart, star: IconStar };
const LOOP_ICONS = { "weekly-demo": IconWeeklyDemo, async: IconAsync, slack: IconSlack };

const NOISE_BG = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
};

export default function Home() {
  return (
    <div className="relative" style={{ background: SURFACE }}>
      <style>{`
        .bo-marquee-track{ animation: bo-marquee 34s linear infinite; }
        @keyframes bo-marquee{ from{ transform: translateX(0); } to{ transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce){ .bo-marquee-track{ animation: none; } }
        .bo-dotgrid{ background-image: radial-gradient(#ffffff22 1px, transparent 1px); background-size: 22px 22px; }
        .bo-pulse{ animation: bo-pulse 2.4s ease-in-out infinite; }
        @keyframes bo-pulse{ 0%,100%{ opacity:1; } 50%{ opacity:.35; } }
      `}</style>

      {/* grain texture, whole page */}
      <div className="pointer-events-none fixed inset-0 opacity-[0.035] mix-blend-multiply z-0" style={NOISE_BG} />

      <div className="relative z-10">
        {/* ============ HERO ============ */}
        <section className="max-w-7xl mx-auto px-6 md:px-10 pt-36 pb-16 grid md:grid-cols-2 gap-14 items-center">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase mb-6"
              style={{ color: ACCENT }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: ACCENT }} />
              For software teams
            </motion.div>

            <motion.h1 variants={fadeUp} transition={{ duration: 0.5 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-black leading-[1.02] mb-6"
              style={{ color: BRAND, letterSpacing: "-0.02em" }}>
              We build software<br />
              <span style={{ color: INK, fontWeight: 500 }}>that runs the</span><br />
              <span className="relative inline-block">
                <span style={{ color: ACCENT }}>deep web.</span>
                <svg className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 220 10" preserveAspectRatio="none">
                  <path d="M2 7 C 40 2, 90 9, 130 5 S 200 2, 218 6" stroke={ACCENT} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.4" />
                </svg>
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} transition={{ duration: 0.5 }}
              className="text-lg max-w-md mb-9 leading-relaxed" style={{ color: MUTED }}>
              Black Ocean is a software studio specialising in React frontends
              and Java backends — built for scale, built to last.
            </motion.p>

            <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="flex gap-4 flex-wrap mb-12">
              <Link to="/services" className="px-7 py-3.5 rounded-lg font-semibold text-sm text-white transition-transform duration-200 hover:-translate-y-0.5"
                style={{ background: BRAND, boxShadow: `0 10px 24px -8px ${BRAND}55` }}>
                Explore services
              </Link>
              <Link to="/contact" className="px-7 py-3.5 rounded-lg font-semibold text-sm border transition-colors duration-200"
                style={{ borderColor: LINE, color: BRAND }}>
                Let's talk
              </Link>
            </motion.div>

            {/* infinite tech marquee */}
            <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
              className="overflow-hidden relative max-w-md"
              style={{ WebkitMaskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)", maskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)" }}>
              <div className="flex gap-3 bo-marquee-track w-max">
                {[...STACK, ...STACK].map((t, i) => (
                  <span key={i} className="bg-white border rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap"
                    style={{ borderColor: LINE, color: INK }}>{t}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Product mockup */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }} className="relative">
            <div className="absolute -inset-8 rounded-[32px] -z-10" style={{ background: `${ACCENT}0F` }} />

            <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-4 md:-right-8 z-20 bg-white rounded-xl border px-3.5 py-2.5 shadow-lg flex items-center gap-2"
              style={{ borderColor: LINE }}>
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-white" style={{ background: SUCCESS }}>
                <IconCheck />
              </span>
              <span className="text-xs font-semibold" style={{ color: BRAND }}>Build passing</span>
            </motion.div>

            <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="absolute -bottom-5 -left-4 md:-left-8 z-20 bg-white rounded-xl border px-3.5 py-2.5 shadow-lg"
              style={{ borderColor: LINE }}>
              <div className="text-[10px] font-semibold uppercase tracking-wide" style={{ color: MUTED }}>Monitoring</div>
              <div className="text-xs font-bold" style={{ color: BRAND }}>24/7 · on-call rotation</div>
            </motion.div>

            <div className="bg-white rounded-2xl border overflow-hidden" style={{ borderColor: LINE, boxShadow: `0 30px 60px -15px ${BRAND}22` }}>
              <div className="flex items-center gap-4 px-4 py-3 border-b" style={{ borderColor: LINE }}>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: LINE }} />
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: LINE }} />
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: LINE }} />
                </div>
                <div className="flex gap-4 text-[11px] font-semibold" style={{ color: MUTED }}>
                  <span style={{ color: BRAND }}>Deploys</span>
                  <span>Metrics</span>
                  <span>Logs</span>
                </div>
              </div>
              <div className="p-5 grid grid-cols-5 gap-4">
                <div className="col-span-2 rounded-xl p-4 font-mono text-[11px] leading-relaxed" style={{ background: BRAND }}>
                  <div style={{ color: "#8FA3D6" }}>$ git push origin main</div>
                  <div style={{ color: "#C9D2E8" }} className="mt-1">Building…</div>
                  <div style={{ color: "#C9D2E8" }}>Running tests · 128/128</div>
                  <div style={{ color: "#4ADE80" }} className="mt-1">✓ Deployed to prod</div>
                </div>
                <div className="col-span-3 flex flex-col gap-3">
                  <div className="flex gap-3">
                    <div className="flex-1 rounded-lg p-3" style={{ background: SURFACE }}>
                      <div className="text-[10px] font-semibold mb-1" style={{ color: MUTED }}>UPTIME</div>
                      <div className="text-lg font-bold" style={{ color: BRAND }}>99.98%</div>
                    </div>
                    <div className="flex-1 rounded-lg p-3" style={{ background: SURFACE }}>
                      <div className="text-[10px] font-semibold mb-1" style={{ color: MUTED }}>LATENCY</div>
                      <div className="text-lg font-bold" style={{ color: BRAND }}>42ms</div>
                    </div>
                  </div>
                  <svg viewBox="0 0 200 70" className="w-full h-16">
                    <polyline points="0,50 25,42 50,48 75,25 100,30 125,12 150,20 175,8 200,15"
                      fill="none" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ============ SIGNATURE: STATUS BAR ============
            The one element built for this brief specifically. Big software vendors
            (Stripe, Datadog, GitHub) surface a live status strip because reliability
            is the actual product claim — this page's copy is all about deploys and
            uptime, so this makes that claim visible before the reader is told it. */}
        <section className="border-y" style={{ borderColor: LINE, background: BRAND }}>
          <div className={`max-w-7xl mx-auto px-6 md:px-10 ${STRIP} flex flex-wrap items-center justify-between gap-3`}>
            <div className="flex items-center gap-2.5 font-mono text-xs">
              <span className="relative flex h-2 w-2">
                <span className="bo-pulse absolute inline-flex h-full w-full rounded-full" style={{ background: SUCCESS }} />
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: SUCCESS }} />
              </span>
              <span className="text-white font-medium">All systems operational</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px]" style={{ color: "#A9B8DC" }}>
              <span>99.98% uptime, 90d</span>
              <span className="hidden sm:inline">·</span>
              <span>42ms p95 latency</span>
              <span className="hidden sm:inline">·</span>
              <span>Last deploy 11 min ago</span>
            </div>
          </div>
        </section>

        {/* ============ STATS + INDUSTRIES (merged into one bordered block — no orphan strip between them) ============ */}
        <section className="border-b bg-white" style={{ borderColor: LINE }}>
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 grid grid-cols-2 md:grid-cols-4">
            {STATS.map((s, i) => {
              const Icon = STAT_ICONS[s.icon];
              return (
                <Reveal key={s.l} delay={i * 0.06}
                  className={`flex items-center gap-3 px-2 py-3 ${i !== 0 ? "md:border-l" : ""}`}
                  y={10}>
                  <div style={{ borderColor: LINE }}>
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-0" style={{ background: SURFACE, color: ACCENT }}>
                      <Icon />
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-2xl font-extrabold" style={{ color: BRAND }}>{s.v}</div>
                    <div className="text-xs font-medium" style={{ color: MUTED }}>{s.l}</div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 border-t flex flex-wrap items-center gap-x-8 gap-y-3" style={{ borderColor: LINE }}>
            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: MUTED }}>Industries we've shipped in</span>
            <div className="flex flex-wrap gap-2.5">
              {INDUSTRIES.map(ind => (
                <span key={ind} className="text-xs font-semibold px-3 py-1.5 rounded-full border"
                  style={{ borderColor: LINE, color: INK, background: SURFACE }}>{ind}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ============ BENTO: WHY TEAMS WORK WITH US ============ */}
        <section className={`max-w-7xl mx-auto px-6 md:px-10 ${SECTION}`}>
          <Reveal className="mb-10">
            <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: ACCENT }}>Why teams work with us</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold" style={{ color: BRAND }}>Built for how software actually ships</h2>
          </Reveal>

          <div className="grid md:grid-cols-3 md:grid-rows-2 gap-5">
            <Reveal className="md:col-span-2 md:row-span-2 bg-white border rounded-3xl p-8 flex flex-col justify-between"
              style={{ borderColor: LINE }}>
              <div>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: SURFACE, color: ACCENT }}>
                  <IconCalendar />
                </div>
                <h3 className="font-display text-2xl font-bold mb-3" style={{ color: BRAND }}>Two-week delivery cycles</h3>
                <p className="text-sm leading-relaxed max-w-md" style={{ color: MUTED }}>
                  Every engagement runs on a visible board. You always know
                  what's in progress, what's next, and what shipped since the
                  last time you looked.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-8">
                {[
                  { label: "To do", items: ["Payments API", "Auth refactor"], tone: MUTED },
                  { label: "In progress", items: ["Search reindex"], tone: ACCENT },
                  { label: "Shipped", items: ["Dashboard v2", "Onboarding"], tone: SUCCESS },
                ].map(col => (
                  <div key={col.label} className="rounded-xl border p-3" style={{ background: SURFACE, borderColor: LINE }}>
                    <div className="flex items-center gap-1.5 mb-2.5">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: col.tone }} />
                      <span className="text-[10px] font-bold uppercase tracking-wide" style={{ color: MUTED }}>{col.label}</span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {col.items.map(it => (
                        <div key={it} className="text-[11px] font-medium rounded-md px-2 py-1.5 bg-white" style={{ color: BRAND }}>{it}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="bg-white border rounded-3xl p-7" style={{ borderColor: LINE }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: SURFACE, color: ACCENT }}>
                <IconBadge />
              </div>
              <h3 className="font-display text-lg font-bold mb-2" style={{ color: BRAND }}>Senior engineers only</h3>
              <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
                No bench, no rotating juniors — the person scoping your project is the one shipping it.
              </p>
            </Reveal>

            <Reveal delay={0.16} className="bg-white border rounded-3xl p-7" style={{ borderColor: LINE }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: SURFACE, color: ACCENT }}>
                <IconClock />
              </div>
              <h3 className="font-display text-lg font-bold mb-2" style={{ color: BRAND }}>Weekly check-ins</h3>
              <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
                A standing call, every week, for the life of the engagement — no chasing a project manager for status.
              </p>
            </Reveal>

            <Reveal delay={0.22} className="md:col-span-3 bg-white border rounded-3xl p-7 flex items-center gap-5 flex-wrap"
              style={{ borderColor: LINE }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: SURFACE, color: ACCENT }}>
                <IconShield />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold mb-1" style={{ color: BRAND }}>Security-first practices</h3>
                <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
                  Dependency scanning, least-privilege access, and a documented incident process on every build.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ DARK BAND: STAY IN THE LOOP ============ */}
        <section className={`relative overflow-hidden ${SECTION} px-6 md:px-10`} style={{ background: BRAND }}>
          <div className="absolute inset-0 bo-dotgrid opacity-[0.1]" />
          <div className="relative max-w-4xl mx-auto text-center">
            <Reveal>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">Stay in the loop</h2>
              <p className="max-w-lg mx-auto mb-14 leading-relaxed" style={{ color: "#A9B8DC" }}>
                No black-box vendor relationship. You see the work as it happens,
                through channels your team already uses.
              </p>
            </Reveal>

            <div className="grid sm:grid-cols-3 gap-8 mb-14">
              {LOOP_ITEMS.map((item, i) => {
                const Icon = LOOP_ICONS[item.icon];
                return (
                  <Reveal key={item.title} delay={i * 0.08} className="text-center">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center
                      justify-center mx-auto mb-4" style={{ color: "#8FA3D6" }}>
                      <Icon />
                    </div>
                    <div className="text-white font-semibold mb-2">{item.title}</div>
                    <div className="text-sm leading-relaxed" style={{ color: "#A9B8DC" }}>{item.desc}</div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.18}>
              <Link to="/contact" className="inline-block px-8 py-3.5 rounded-lg font-semibold text-sm text-white transition-transform duration-200 hover:-translate-y-0.5"
                style={{ background: ACCENT }}>
                Book an intro call
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ============ METRICS SECTION ============ */}
        <section className={`max-w-7xl mx-auto px-6 md:px-10 ${SECTION}`}>
          <Reveal className="mb-12 max-w-xl">
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: ACCENT }}>How we measure delivery</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-5" style={{ color: BRAND }}>
              We treat delivery like a product
            </h2>
            <p className="leading-relaxed" style={{ color: MUTED }}>
              Deploy frequency, lead time, and defect rate are tracked on every
              engagement — the same numbers we'd want to see if we were the client.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-5">
            <Reveal className="md:col-span-2 bg-white border rounded-2xl p-7" style={{ borderColor: LINE }}>
              <div className="text-[11px] font-bold uppercase tracking-wide mb-6" style={{ color: MUTED }}>
                Deploys per week, last 6 months
              </div>
              <svg viewBox="0 0 340 140" className="w-full h-36">
                <polyline points="0,110 40,95 80,100 120,60 160,70 200,35 240,50 280,20 340,28"
                  fill="none" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <polygon points="0,110 40,95 80,100 120,60 160,70 200,35 240,50 280,20 340,28 340,140 0,140"
                  fill="url(#homeChartGrad)" opacity="0.5" />
                <defs>
                  <linearGradient id="homeChartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={ACCENT} stopOpacity="0.3" />
                    <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="flex justify-between text-[10px] font-medium mt-2" style={{ color: MUTED }}>
                <span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span><span>JUL</span><span>AUG</span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="bg-white border rounded-2xl p-7 flex flex-col items-center justify-center text-center" style={{ borderColor: LINE }}>
              <div className="text-[11px] font-bold uppercase tracking-wide mb-5" style={{ color: MUTED }}>Defect escape rate</div>
              <svg viewBox="0 0 120 120" width="120" height="120">
                <circle cx="60" cy="60" r="50" stroke={LINE} strokeWidth="14" fill="none" />
                <circle cx="60" cy="60" r="50" stroke={ACCENT} strokeWidth="14" fill="none"
                  strokeDasharray={`${2 * Math.PI * 50 * 0.94} ${2 * Math.PI * 50}`}
                  strokeLinecap="round" transform="rotate(-90 60 60)" />
                <text x="60" y="66" textAnchor="middle" fontSize="22" fontWeight="800" fill={BRAND} fontFamily="'Space Grotesk',sans-serif">
                  6%
                </text>
              </svg>
              <div className="text-xs mt-4" style={{ color: MUTED }}>Bugs caught before release</div>
            </Reveal>
          </div>
        </section>

        {/* ============ PROCESS ============ */}
        <section className={`bg-white border-t ${SECTION} px-6 md:px-10`} style={{ borderColor: LINE }}>
          <div className="max-w-7xl mx-auto">
            <Reveal className="text-center mb-16">
              <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: ACCENT }}>How an engagement runs</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold" style={{ color: BRAND }}>Four steps, start to finish</h2>
            </Reveal>

            <div className="relative">
              <div className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] border-t-2 border-dashed" style={{ borderColor: LINE }} />
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 relative">
                {PROCESS.map((step, i) => (
                  <Reveal key={step.n} delay={i * 0.08}>
                    <div className="w-12 h-12 rounded-full bg-white border-2 flex items-center justify-center font-display
                      font-bold mb-5 relative z-10" style={{ borderColor: BRAND, color: BRAND }}>
                      {step.n}
                    </div>
                    <div className="font-bold text-lg mb-2" style={{ color: BRAND }}>{step.title}</div>
                    <div className="text-sm leading-relaxed" style={{ color: MUTED }}>{step.desc}</div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============ TESTIMONIAL ============ */}
        <section className={`max-w-6xl mx-auto px-6 md:px-10 ${SECTION} grid md:grid-cols-3 gap-10 items-center`}>
          <Reveal className="md:col-span-2">
            <div className="text-5xl font-display leading-none mb-4" style={{ color: `${ACCENT}44` }}>"</div>
            <p className="font-display text-xl md:text-2xl font-medium leading-snug mb-8" style={{ color: BRAND }}>
              Black Ocean plugged in like an internal team. The weekly demos
              meant we never had to ask "where are we" — we just watched it ship.
            </p>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full border flex items-center justify-center font-bold text-sm"
                style={{ background: SURFACE, borderColor: LINE, color: ACCENT }}>
                RK
              </div>
              <div>
                <div className="font-semibold text-sm" style={{ color: BRAND }}>Ritika Kapoor</div>
                <div className="text-sm" style={{ color: MUTED }}>Head of Product, placeholder client</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="rounded-2xl border p-7 text-center" style={{ background: BRAND, borderColor: BRAND }}>
            <div className="font-display text-4xl font-extrabold mb-2" style={{ color: "#8FA3D6" }}>40%</div>
            <div className="text-sm leading-relaxed" style={{ color: "#C9D2E8" }}>faster release cadence within the first quarter</div>
          </Reveal>
        </section>

        {/* ============ FINAL CTA ============ */}
        <section className={`relative overflow-hidden ${SECTION} px-6 md:px-10 text-center border-t`} style={{ borderColor: LINE }}>
          <div className="absolute inset-0 bo-dotgrid opacity-[0.15]" />
          <Reveal className="relative">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-5" style={{ color: BRAND }}>
              Ready to build something <span style={{ color: ACCENT }}>great?</span>
            </h2>
            <p className="mb-8 max-w-md mx-auto" style={{ color: MUTED }}>
              Tell us about your project and we'll get back within 24 hours.
            </p>
            <Link to="/contact" className="inline-block px-8 py-3.5 rounded-lg font-semibold text-sm text-white transition-transform duration-200 hover:-translate-y-0.5"
              style={{ background: BRAND }}>
              Start a project →
            </Link>
          </Reveal>
        </section>
      </div>
    </div>
  );
}