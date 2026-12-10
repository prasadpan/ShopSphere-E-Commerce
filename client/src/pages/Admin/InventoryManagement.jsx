
import { useState, useEffect } from "react";
import { getProducts, updateProduct } from "../../services/productService";

function InventoryManagement() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const res = await getProducts();
        setProducts(res.data.products || []);
      } catch (error) {
        console.error("Failed to fetch inventory:", error.message);
      }
    };

    fetchInventory();
  }, []);

  const [searchTerm, setSearchTerm] = useState("");
  const [stockFilter, setStockFilter] = useState("All");

  const LOW_STOCK_LIMIT = 10;

  // Update product stock
  const handleStockUpdate = async (productId, newStock) => {
    const quantity = Number(newStock);

    if (!Number.isInteger(quantity) || quantity < 0) {
      alert("Please enter a valid stock quantity.");
      return;
    }

    try {
      const res = await updateProduct(productId, { stock: quantity });
      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product._id === productId ? res.data.product : product
        )
      );
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update stock");
    }
  };

  // Calculate stock status
  const getStockStatus = (stock) => {
    if (stock === 0) return "Out of Stock";
    if (stock <= LOW_STOCK_LIMIT) return "Low Stock";
    return "In Stock";
  };

  // Calculate stock status styling
  const getStatusStyle = (stock) => {
    if (stock === 0) {
      return "bg-red-100 text-red-700";
    }

    if (stock <= LOW_STOCK_LIMIT) {
      return "bg-yellow-100 text-yellow-700";
    }

    return "bg-green-100 text-green-700";
  };

  // Search and filter products
  const filteredProducts = products.filter((product) => {
    const search = searchTerm.toLowerCase();
    const skuText = (product.sku || product._id.slice(-6)).toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      skuText.includes(search) ||
      product.category.toLowerCase().includes(search);

    const matchesFilter =
      stockFilter === "All" ||
      (stockFilter === "In Stock" && product.stock > LOW_STOCK_LIMIT) ||
      (stockFilter === "Low Stock" &&
        product.stock > 0 &&
        product.stock <= LOW_STOCK_LIMIT) ||
      (stockFilter === "Out of Stock" && product.stock === 0);

    return matchesSearch && matchesFilter;
  });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const totalProducts = products.length;

  const inStockProducts = products.filter(
    (product) => product.stock > LOW_STOCK_LIMIT
  ).length;

  const lowStockProducts = products.filter(
    (product) => product.stock > 0 && product.stock <= LOW_STOCK_LIMIT
  ).length;

  const outOfStockProducts = products.filter(
    (product) => product.stock === 0
  ).length;

  const totalUnits = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl">

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">
            Inventory Management
          </h1>

          <p className="mt-2 text-slate-500">
            Monitor product stock and manage inventory quantities.
          </p>
        </div>

        {/* Inventory Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Total Products</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {totalProducts}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">In Stock</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {inStockProducts}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Low Stock</p>
            <h2 className="mt-2 text-3xl font-bold text-yellow-600">
              {lowStockProducts}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Out of Stock</p>
            <h2 className="mt-2 text-3xl font-bold text-red-600">
              {outOfStockProducts}
            </h2>
          </div>

        </div>

        {/* Total Available Units */}
        <div className="mb-8 rounded-2xl bg-blue-600 p-6 text-white shadow-sm">
          <p className="text-sm font-medium text-blue-100">
            Total Available Inventory Units
          </p>

          <h2 className="mt-2 text-3xl font-extrabold">
            {totalUnits}
          </h2>

          <p className="mt-2 text-sm text-blue-100">
            Combined quantity across all listed products.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 grid grid-cols-1 gap-4 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-2">

          <input
            type="text"
            placeholder="Search product, SKU or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          >
            <option value="All">All Stock</option>
            <option value="In Stock">In Stock</option>
            <option value="Low Stock">Low Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>

        </div>

        {/* Inventory Table */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

          <div className="border-b border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900">
              Product Inventory ({filteredProducts.length})
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">

              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Product
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    SKU
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Category
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Price
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Available Stock
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Status
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Update Stock
                  </th>
                </tr>
              </thead>

              <tbody>
                {paginatedProducts.map((product) => (
                  <tr key={product._id} className="border-t border-slate-100">

                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-900">
                        {product.name}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {product._id}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {product.sku || product._id.slice(-6).toUpperCase()}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {product.category}
                    </td>

                    <td className="px-6 py-4 font-semibold text-slate-900">
                      ₹{product.price.toLocaleString("en-IN")}
                    </td>

                    <td className="px-6 py-4 font-bold text-slate-800">
                      {product.stock} Units
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          product.stock
                        )}`}
                      >
                        {getStockStatus(product.stock)}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <input
                        key={`${product._id}-${product.stock}`}
                        type="number"
                        min="0"
                        defaultValue={product.stock}
                        onBlur={(e) =>
                          handleStockUpdate(product._id, e.target.value)
                        }
                        className="w-24 rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                        aria-label={`Update stock for ${product.name}`}
                      />
                    </td>

                  </tr>
                ))}

                {filteredProducts.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-6 py-10 text-center text-slate-500"
                    >
                      No products found.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 px-6 py-4 sm:flex-row">
              <p className="text-sm text-slate-500">
                Showing {startIndex + 1}–{Math.min(startIndex + itemsPerPage, filteredProducts.length)} of {filteredProducts.length} products
              </p>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                >
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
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
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}

export default InventoryManagement;
