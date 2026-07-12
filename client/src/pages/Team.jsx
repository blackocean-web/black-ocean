import { motion } from "framer-motion";
import SectionLabel from "../components/ui/SectionLabel";
import { team } from "../data/team";

export default function Team() {
  return (
    <section className="pt-32 pb-24 px-5">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel>The crew</SectionLabel>
          <h1 className="font-display text-5xl font-bold text-slate-100">
            The people behind the <span className="text-ocean-500">ocean</span>
          </h1>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m, i) => (
            <motion.div key={m.name} initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#0a1628] border border-[#1e3a5f]/40 rounded-2xl p-7 text-center
                hover:border-ocean-500/40 hover:-translate-y-1 transition-all duration-300">
              <div style={{ background: m.color + "20", border: `2px solid ${m.color}40`, color: m.color }}
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 
                  text-xl font-display font-bold">
                {m.initials}
              </div>
              <h3 className="font-display font-bold text-slate-100 mb-1">{m.name}</h3>
              <p className="text-ocean-500 text-xs font-bold tracking-wider uppercase">{m.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}