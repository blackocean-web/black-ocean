import { motion } from "framer-motion";
import SectionLabel from "../components/ui/SectionLabel";

export default function About() {
  return (
    <section className="pt-32 pb-24 px-5">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <SectionLabel>About us</SectionLabel>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-100 mb-6">
            Born in the deep,<br /><span className="text-ocean-500">built to surface.</span>
          </h1>
          <div className="w-12 h-1 bg-gradient-to-r from-ocean-500 to-cyan-400 rounded-full mb-7" />
          <p className="text-slate-400 leading-relaxed mb-5">
            Black Ocean was founded on a single belief: great software is invisible. 
            It just works — fast, reliable, and secure.
          </p>
          <p className="text-slate-500 leading-relaxed mb-8">
            We are engineers, designers, and architects who've built systems at scale 
            for fintech, healthtech, e-commerce, and SaaS. Our core stack is React and 
            Java — chosen for performance and longevity, not trends.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {["Startup-speed delivery", "Enterprise-grade quality", 
              "Transparent communication", "Long-term partnership"].map(v => (
              <div key={v} className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-ocean-500/20 border border-ocean-500/40 
                  flex items-center justify-center text-ocean-500 text-xs mt-0.5 shrink-0">✓</div>
                <span className="text-slate-400 text-sm font-medium">{v}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Code block */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
          <div className="bg-[#0a1628] rounded-2xl border border-[#1e3a5f]/40 p-8 font-mono">
            <div className="flex gap-2 mb-5">
              {["#ff5f57","#febc2e","#28c840"].map(c =>
                <div key={c} style={{ background: c }} className="w-3 h-3 rounded-full" />)}
            </div>
            {[
              ["// Black Ocean stack",   "text-slate-600"],
              ["const stack = {",        "text-slate-300"],
              ['  frontend: "React 19",',"text-sky-400"],
              ['  backend: "Java 21",',  "text-emerald-400"],
              ['  infra: "AWS + K8s",',  "text-violet-400"],
              ['  quality: "10/10",',    "text-orange-400"],
              ["};",                     "text-slate-300"],
              ["",                       ""],
              ["blackOcean.ship();",     "text-ocean-500"],
              ["// ✅ Deployed",         "text-slate-600"],
            ].map(([line, cls], i) => (
              <div key={i} className={`text-sm leading-7 ${cls}`}>{line}</div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}