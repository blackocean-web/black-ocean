export default function Card({ children, className = "" }) {
  return (
    <div className={`bg-white border border-[#E5EAF0] rounded-2xl p-7 shadow-sm
      hover:border-[#BD151B]/30 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
}