import { Link } from "react-router-dom";

export default function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <Link to={`/services/${service.slug}`}>
      <div className="bg-white border border-[#1e3a5f]/20 rounded-2xl p-7 h-full
        hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-5"
          style={{ background: service.iconBg, color: service.iconColor }}
        >
          <Icon />
        </div>
        <h3 className="font-display text-lg font-bold text-[#12283F] mb-3">{service.title}</h3>
        <p className="text-[#5B6B78] text-sm leading-relaxed mb-4">{service.desc}</p>
        <div className="flex gap-2 flex-wrap mb-4">
          {service.tags.map((t) => (
            <span key={t} className="bg-sky-50 text-sky-700 text-xs font-semibold px-3 py-1 rounded-full">
              {t}
            </span>
          ))}
        </div>
        <span className="text-ocean-500 text-sm font-semibold">Learn more →</span>
      </div>
    </Link>
  );
}