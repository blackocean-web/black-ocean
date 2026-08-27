import { useParams, Link, Navigate } from "react-router-dom";
import { FaCheck } from "react-icons/fa";
import { serviceCategories } from "../data/serviceCategories";

export default function ServiceDetail() {
  const { slug } = useParams();
  const category = serviceCategories.find((c) => c.slug === slug);
  if (!category) return <Navigate to="/services" replace />;

  return (
    <section className="pt-32 pb-24 px-5">
      <div className="max-w-3xl mx-auto">
        <Link to="/services" className="text-[#5B6B78] text-sm hover:text-[#BD151B] transition-colors">
          ← All services
        </Link>

        <img src={category.image} alt={category.title}
          className="w-full h-64 object-cover rounded-xl my-6" />

        <span
          className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full inline-block mb-3"
          style={{ color: category.color, background: `${category.color}1A`, border: `1px solid ${category.color}40` }}
        >
          {category.badge}
        </span>

        <h1 className="font-display text-3xl md:text-5xl font-bold text-[#12283F] mb-5">{category.title}</h1>
        <p className="text-[#5B6B78] text-lg leading-relaxed mb-10">{category.desc}</p>

        <h2 className="font-display text-xl font-bold text-[#12283F] mb-5">What's included</h2>
        <div className="grid sm:grid-cols-2 gap-3 mb-10">
          {category.items.map((item) => (
            <div key={item} className="flex items-start gap-2.5">
              <FaCheck className="text-ocean-500 text-xs mt-1 shrink-0" />
              <span className="text-[#5B6B78] text-sm leading-snug">{item}</span>
            </div>
          ))}
        </div>

        <Link
          to="/contact"
          className="inline-block text-white text-sm font-bold uppercase tracking-wide px-6 py-3 rounded-md"
          style={{ background: "#BD151B" }}
        >
          Talk to our team →
        </Link>
      </div>
    </section>
  );
}