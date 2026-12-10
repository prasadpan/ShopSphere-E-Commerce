
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";
import { getCategories } from "../services/categoryService";

function Products() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const initialSearch = searchParams.get("search") || "";

  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);

  useEffect(() => {
    const paramCategory = searchParams.get("category");
    const paramSearch = searchParams.get("search");
    setCategory(paramCategory || "All");
    setSearch(paramSearch || "");
  }, [searchParams]);
  const [sort, setSort] = useState("latest");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await getCategories();
        const names = (res.data.categories || []).map((c) => c.name);
        setCategories(["All", ...names]);
      } catch (error) {
        console.error("Failed to fetch categories:", error.message);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await getProducts({ search, category });
        setProducts(res.data.products || []);
        setCurrentPage(1);
      } catch (error) {
        console.error("Failed to fetch products:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search, category]);

  const sortedProducts = [...products].sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = sortedProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50/60 via-slate-100 to-indigo-50/40 px-4 py-8 sm:px-6 sm:py-12">

      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8 sm:mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Our Collection
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            All Products
          </h1>

          <p className="mt-3 text-slate-500">
            Explore our collection and find your favorite products.
          </p>
        </div>

        {/* Search and Sorting */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-5 py-3 outline-none focus:border-blue-500 md:max-w-md"
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Mobile / Tablet Category Dropdown */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by category"
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 outline-none focus:border-blue-500 lg:hidden"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  Category: {item}
                </option>
              ))}
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 outline-none"
            >
              <option value="latest">Latest Products</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>

        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">

          {/* Category Filter (Desktop Sidebar) */}
          <aside className="hidden h-fit rounded-2xl border border-slate-200 bg-white p-6 lg:block">
            <h2 className="text-lg font-bold text-slate-900">
              Categories
            </h2>

            <div className="mt-5 space-y-4">

              {categories.map((item) => (
                <label
                  key={item}
                  className="flex cursor-pointer items-center gap-3 text-slate-600"
                >
                  <input
                    type="radio"
                    name="category"
                    value={item}
                    checked={category === item}
                    onChange={(e) => setCategory(e.target.value)}
                    className="accent-blue-600"
                  />

                  {item}
                </label>
              ))}

            </div>
          </aside>

          {/* Products Area */}
          <div className="lg:col-span-3">

            <div className="mb-6 flex items-center justify-between">
              <p className="font-medium text-slate-600">
                Browse our collection
              </p>
            </div>

            {/* Products Grid */}
            {loading ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-slate-500">
                Loading products...
              </div>
            ) : sortedProducts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <h3 className="text-xl font-bold text-slate-800">
                  No products found
                </h3>

                <p className="mt-3 text-sm text-slate-500">
                  Try another search or add products from the Admin Dashboard.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-4 sm:flex-row">
                    <p className="text-sm text-slate-500">
                      Showing {startIndex + 1}–{Math.min(startIndex + itemsPerPage, sortedProducts.length)} of {sortedProducts.length} products
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <button
                        onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                      >
                        Previous
                      </button>

                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${
                            currentPage === page
                              ? "bg-blue-600 text-white"
                              : "border border-slate-300 text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          {page}
                        </button>
                      ))}

                      <button
                        onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

          </div>

        </div>

      </div>
    </main>
  );
}

export default Products;
