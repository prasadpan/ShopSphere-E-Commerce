import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Headphones,
  Shirt,
  ShoppingBag,
  Lamp,
  Trophy,
  Sparkles,
  Tag,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { getProducts } from "../services/productService";
import { getCategories } from "../services/categoryService";

const CATEGORY_THEMES = {
  Electronics: {
    icon: Headphones,
    softBg: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
    hoverBorder: "hover:border-blue-300",
  },
  Fashion: {
    icon: Shirt,
    softBg: "bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white",
    hoverBorder: "hover:border-rose-300",
  },
  Accessories: {
    icon: ShoppingBag,
    softBg: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
    hoverBorder: "hover:border-emerald-300",
  },
  "Home & Living": {
    icon: Lamp,
    softBg: "bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white",
    hoverBorder: "hover:border-amber-300",
  },
  Sports: {
    icon: Trophy,
    softBg: "bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white",
    hoverBorder: "hover:border-cyan-300",
  },
  "Washing Machines": {
    icon: Sparkles,
    softBg: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
    hoverBorder: "hover:border-indigo-300",
  },
};

const DEFAULT_THEME = {
  icon: Tag,
  softBg: "bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white",
  hoverBorder: "hover:border-violet-300",
};

function CategorySection() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [catStart, setCatStart] = useState(0);
  const [visibleRows, setVisibleRows] = useState({});
  const rowRefs = useRef([]);
  const visibleCount = 6;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = entry.target.getAttribute("data-index");
            setVisibleRows((prev) => ({ ...prev, [idx]: true }));
          }
        });
      },
      { threshold: 0.15 }
    );

    rowRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [products]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          getCategories(),
          getProducts(),
        ]);
        setCategories(catRes.data.categories || []);
        setProducts(prodRes.data.products || []);
      } catch (error) {
        console.error("Category fetch error:", error.message);
      }
    };

    fetchData();
  }, []);

  // Change these 3 product names anytime to choose which products appear in the showcase
  const SHOWCASE_NAMES = [
    "Stainless Steel Water Bottle",
    "Casual Fleece Hoodie",
    "Running Sneakers",
  ];

  const customPicked = SHOWCASE_NAMES.map((name) =>
    products.find((p) => p.name.toLowerCase() === name.toLowerCase())
  ).filter(Boolean);

  const featuredList = [];
  const seenCats = new Set();
  for (const p of products) {
    if (!seenCats.has(p.category)) {
      seenCats.add(p.category);
      featuredList.push(p);
    }
    if (featuredList.length === 3) break;
  }
  const showcaseProducts =
    customPicked.length > 0
      ? customPicked
      : featuredList.length > 0
        ? featuredList
        : products.slice(0, 3);

  const visibleCategories = categories.slice(catStart, catStart + visibleCount);

  const handlePrev = () => {
    setCatStart((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCatStart((prev) =>
      prev + visibleCount < categories.length ? prev + 1 : prev
    );
  };

  return (
    <>
      {/* Categories Icon Tiles */}
      <section className="bg-gradient-to-b from-blue-100/70 via-indigo-50/60 to-blue-50/40 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-blue-100 px-4 py-1 text-xs font-bold uppercase tracking-widest text-blue-700">
              Explore Collections
            </span>
            <h2 className="mt-3 text-3xl font-light text-slate-800 sm:text-4xl">
              The Best Choice for{" "}
              <span className="font-extrabold text-slate-900">
                Smart Shopping
              </span>
            </h2>
          </div>

          <div className="mt-12 flex items-center gap-4">
            <button
              onClick={handlePrev}
              disabled={catStart === 0}
              aria-label="Previous category"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-600 hover:bg-blue-600 hover:text-white disabled:opacity-30 sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="grid w-full flex-1 grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
              {visibleCategories.map((cat) => {
                const theme = CATEGORY_THEMES[cat.name] || DEFAULT_THEME;
                const IconComponent = theme.icon;

                return (
                  <Link
                    key={cat._id}
                    to={`/products?category=${encodeURIComponent(cat.name)}`}
                    className={`group flex h-44 flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${theme.hoverBorder}`}
                  >
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110 ${theme.softBg}`}
                    >
                      <IconComponent strokeWidth={1.6} className="h-8 w-8" />
                    </div>

                    <span className="mt-4 text-sm font-bold text-slate-800">
                      {cat.name}
                    </span>
                  </Link>
                );
              })}
            </div>

            <button
              onClick={handleNext}
              disabled={catStart + visibleCount >= categories.length}
              aria-label="Next category"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-600 hover:bg-blue-600 hover:text-white disabled:opacity-30 sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Alternating Zig-Zag Product Showcase */}
      {showcaseProducts.length > 0 && (
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/40 to-indigo-50/50 py-14">
          <div className="mx-auto max-w-7xl space-y-16 px-6">
            {showcaseProducts.map((product, index) => {
              const isReversed = index % 2 === 1;
              const isVisible = visibleRows[index];

              return (
                <div
                  key={product._id}
                  ref={(el) => (rowRefs.current[index] = el)}
                  data-index={index}
                  className={`grid grid-cols-1 items-center gap-10 transition-all duration-700 ease-out md:grid-cols-12 ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-10 opacity-0"
                  }`}
                >
                  {/* Product Image */}
                  <div
                    className={`group h-72 overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-100 shadow-sm md:col-span-6 md:h-80 ${
                      isReversed ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    <img
                      src={product.image || "/images/default-product.svg"}
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.src = "/images/default-product.svg";
                      }}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Product Info */}
                  <div
                    className={`md:col-span-6 md:px-10 ${
                      isReversed ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-600">
                      {product.category}
                    </span>

                    <h3 className="mt-3 text-2xl font-light leading-snug text-slate-800 sm:text-3xl">
                      Experience top quality with our{" "}
                      <span className="block font-extrabold text-blue-600">
                        {product.name}
                      </span>
                    </h3>

                    <p className="mt-4 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
                      {product.description ||
                        "Discover the ideal choice for everyday quality, comfort, and style at ShopSphere."}
                    </p>

                    <p className="mt-4 text-2xl font-extrabold text-slate-900">
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>

                    <div className="mt-6">
                      <Link
                        to={`/products/${product._id}`}
                        className="inline-block rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:from-blue-700 hover:to-indigo-700"
                      >
                        View Product →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </>
  );
}

export default CategorySection;
