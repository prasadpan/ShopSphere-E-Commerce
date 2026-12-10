
import { Link } from "react-router-dom";

function CategoryCard({ title, description, number, color, icon, count }) {
  return (
    <Link
      to={`/products?category=${encodeURIComponent(title)}`}
      className={`group rounded-2xl border border-transparent ${color} p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-4xl font-extrabold opacity-30">
            {number}
          </span>
          {icon && <span className="text-2xl">{icon}</span>}
        </div>

        <span className="text-2xl transition duration-300 group-hover:translate-x-2">
          →
        </span>
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xl font-bold text-slate-900">
            {title}
          </h3>
          {typeof count === "number" && (
            <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700">
              {count} Products
            </span>
          )}
        </div>

        <p className="mt-2 text-sm text-slate-600">
          {description}
        </p>

        <p className="mt-5 text-sm font-semibold text-slate-800">
          Explore Collection
        </p>
      </div>
    </Link>
  );
}

export default CategoryCard;
