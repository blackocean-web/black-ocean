import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { serviceCategories } from "../data/serviceCategories";

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };

export default function Services() {
  return (
    <section className="pt-32 pb-24 px-5">
      <div className="max-w-6xl mx-auto">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }}
          variants={fadeUp} transition={{ duration: 0.6 }} className="text-center mb-14">
          <p className="text-xs font-bold tracking-widest uppercase text-[#BD151B] mb-3">What we do</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-[#12283F] mb-5">
            Full Range of <span className="text-ocean-500">Services</span>
          </h1>
          <p className="text-[#5B6B78] max-w-xl mx-auto leading-relaxed">
            From custom software to growth marketing — everything you need under one roof.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceCategories.map((c, i) => (
            <motion.div key={c.slug} initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white border border-[#E5EAF0] rounded-xl overflow-hidden shadow-sm
                flex flex-col text-center">
              <img src={c.image} alt={c.title} className="w-full h-48 object-cover" />
              <div className="p-6 flex flex-col items-center flex-1">
                <h3 className="font-display text-lg font-bold text-[#12283F] mb-3">{c.title}</h3>
                <p className="text-[#5B6B78] text-sm leading-relaxed mb-6">{c.desc}</p>
                <Link
                  to={`/services/${c.slug}`}
                  className="mt-auto text-white text-sm font-bold uppercase tracking-wide px-6 py-2.5 rounded-md"
                  style={{ background: "#BD151B" }}
                >
                  Read More
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}