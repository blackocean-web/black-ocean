
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { services } from "../data/services";

export default function ServicesGrid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((s, i) => (
        <motion.div key={s.slug} initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          className="bg-white border border-[#E5EAF0] rounded-xl overflow-hidden shadow-sm
            flex flex-col text-center">
          <img src={s.image} alt={s.title} className="w-full h-48 object-cover" />
          <div className="p-6 flex flex-col items-center flex-1">
            <h3 className="font-display text-lg font-bold text-[#12283F] mb-3">{s.title}</h3>
            <p className="text-[#5B6B78] text-sm leading-relaxed mb-6">{s.desc}</p>
            <Link
              to={`/services/${s.slug}`}
              className="mt-auto text-white text-sm font-bold uppercase tracking-wide px-6 py-2.5 rounded-md"
              style={{ background: "#BD151B" }}
            >
              Read More
            </Link>
          </div>
        </motion.div>
      ))}
    </div>
  );
}