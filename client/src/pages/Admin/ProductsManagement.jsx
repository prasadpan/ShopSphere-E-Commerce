
import { useState, useEffect } from "react";
import api from "../../services/api";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../../services/productService";
import { getCategories } from "../../services/categoryService";

function ProductsManagement() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = products.slice(startIndex, startIndex + itemsPerPage);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const res = await getProducts();
      setProducts(res.data.products || []);
    } catch (error) {
      console.error("Load Products Error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
    const loadCategories = async () => {
      try {
        const res = await getCategories();
        setCategories(res.data.categories || []);
      } catch (error) {
        console.error("Load Categories Error:", error.message);
      }
    };
    loadCategories();
  }, []);

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    subCategory: "",
    price: "",
    stock: "",
    image: "",
    description: "",
  });

  const [editId, setEditId] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Upload image file to backend
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const data = new FormData();
    data.append("image", file);

    try {
      setUploading(true);
      const res = await api.post("/upload", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setFormData((prev) => ({
        ...prev,
        image: res.data.imageUrl,
      }));
    } catch (error) {
      alert(error.response?.data?.message || "Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "category" ? { subCategory: "" } : {}),
    }));
  };

  // Open add product form
  const handleAdd = () => {
    setFormData({
      name: "",
      category: "",
      subCategory: "",
      price: "",
      stock: "",
      image: "",
      description: "",
    });

    setEditId(null);
    setShowForm(true);
  };

  // Add or update product
  const handleSubmit = async (e) => {
    e.preventDefault();

    const productData = {
      name: formData.name,
      category: formData.category,
      subCategory: formData.subCategory,
      price: Number(formData.price),
      stock: Number(formData.stock),
      image: formData.image.trim(),
      description: formData.description.trim(),
    };

    try {
      if (editId) {
        const res = await updateProduct(editId, productData);
        setProducts((prev) =>
          prev.map((product) =>
            product._id === editId ? res.data.product : product
          )
        );
      } else {
        const res = await createProduct(productData);
        setProducts((prev) => [res.data.product, ...prev]);
      }

      setShowForm(false);
      setEditId(null);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save product");
    }
  };

  // Edit product
  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      category: product.category,
      subCategory: product.subCategory || "",
      price: String(product.price),
      stock: String(product.stock),
      image: product.image || "",
      description: product.description || "",
    });

    setEditId(product._id);
    setShowForm(true);
  };

  // Delete product
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((product) => product._id !== id));
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete product");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">
              Products Management
            </h1>

            <p className="mt-2 text-slate-500">
              Manage your store products.
            </p>
          </div>

          <button
            onClick={handleAdd}
            className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            + Add Product
          </button>
        </div>

        {/* Add / Edit Product Form */}
        {showForm && (
          <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-xl font-bold text-slate-900">
              {editId ? "Edit Product" : "Add New Product"}
            </h2>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2"
            >
              <input
                type="text"
                name="name"
                placeholder="Product Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <select
                name="subCategory"
                value={formData.subCategory}
                onChange={handleChange}
                disabled={!formData.category}
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 disabled:bg-slate-100 disabled:text-slate-400"
              >
                <option value="">Select Subcategory (optional)</option>
                {(
                  categories.find((c) => c.name === formData.category)
                    ?.subcategories || []
                ).map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>

              <input
                type="number"
                name="price"
                placeholder="Price"
                min="0"
                value={formData.price}
                onChange={handleChange}
                required
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />

              <input
                type="number"
                name="stock"
                placeholder="Stock Quantity"
                min="0"
                value={formData.stock}
                onChange={handleChange}
                required
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />

              <input
                type="text"
                name="image"
                placeholder="Image URL (e.g. /images/watch.jpg or https://...)"
                value={formData.image}
                onChange={handleChange}
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 sm:col-span-2"
              />

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Or Upload Image from Computer:
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:font-semibold file:text-blue-600 hover:file:bg-blue-100"
                />
                {uploading && (
                  <p className="mt-2 text-sm text-blue-600">Uploading image...</p>
                )}
              </div>

              {formData.image && (
                <div className="flex items-center gap-4 sm:col-span-2">
                  <img
                    src={formData.image}
                    alt="Preview"
                    className="h-20 w-20 rounded-xl border border-slate-200 object-cover"
                  />
                  <span className="text-sm text-slate-500">Image Preview</span>
                </div>
              )}

              <textarea
                name="description"
                placeholder="Product Description (optional)"
                rows="3"
                value={formData.description}
                onChange={handleChange}
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 sm:col-span-2"
              />

              <div className="flex gap-3 sm:col-span-2">
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  {editId ? "Update Product" : "Save Product"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Products Table */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

          <div className="border-b border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900">
              All Products ({products.length})
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">

              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Product Name
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Category
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Price
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Stock
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {paginatedProducts.map((product) => (
                  <tr
                    key={product._id}
                    className="border-t border-slate-100"
                  >
                    <td className="px-6 py-4 font-semibold text-slate-900">
                      {product.name}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {product.category}
                    </td>

                    <td className="px-6 py-4 font-semibold">
                      ₹{product.price.toLocaleString("en-IN")}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {product.stock}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleEdit(product)}
                          className="font-semibold text-blue-600 hover:text-blue-800"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(product._id)}
                          className="font-semibold text-red-500 hover:text-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {products.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-10 text-center text-slate-500"
                    >
                      No products found.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 px-6 py-4 sm:flex-row">
              <p className="text-sm text-slate-500">
                Showing {startIndex + 1}–{Math.min(startIndex + itemsPerPage, products.length)} of {products.length} products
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

export default ProductsManagement;
