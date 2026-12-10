
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../services/productService";
import ProductCard from "./ProductCard";

function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getProducts();
        const all = res.data.products || [];

        // Pick 1 product from each category first for a diverse showcase
        const seenCategories = new Set();
        const diverse = [];
        for (const p of all) {
          if (!seenCategories.has(p.category)) {
            seenCategories.add(p.category);
            diverse.push(p);
          }
          if (diverse.length === 4) break;
        }

        setProducts(diverse.length > 0 ? diverse : all.slice(0, 4));
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load featured products."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="bg-gradient-to-br from-indigo-50 via-blue-50/70 to-slate-100 px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-10 flex flex-col items-start gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Our Selection
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              Featured Products
            </h2>

            <p className="mt-3 text-slate-500">
              Explore our handpicked products.
            </p>
          </div>

          <Link
            to="/products"
            className="font-semibold text-blue-600 hover:text-blue-800"
          >
            View All →
          </Link>
        </div>

        {/* Loading State */}
        {loading && (
          <p className="py-10 text-center text-slate-500">
            Loading products...
          </p>
        )}

        {/* Error State */}
        {!loading && error && (
          <p className="py-10 text-center text-red-500">
            {error}
          </p>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <p className="py-10 text-center text-slate-500">
            No featured products available.
          </p>
        )}

        {/* Products */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}

export default FeaturedProducts;
