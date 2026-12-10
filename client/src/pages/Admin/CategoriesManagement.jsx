
import { useState, useEffect } from "react";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../../services/categoryService";

function CategoriesManagement() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await getCategories();
        setCategories(res.data.categories || []);
      } catch (error) {
        console.error("Failed to load categories:", error.message);
      }
    };

    loadCategories();
  }, []);

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Open add category form
  const handleAdd = () => {
    setFormData({
      name: "",
      description: "",
    });

    setEditId(null);
    setShowForm(true);
  };

  // Add or update category
  const handleSubmit = async (e) => {
    e.preventDefault();

    const categoryData = {
      name: formData.name.trim(),
      description: formData.description.trim(),
    };

    try {
      if (editId) {
        const res = await updateCategory(editId, categoryData);
        setCategories((prev) =>
          prev.map((category) =>
            category._id === editId ? res.data.category : category
          )
        );
      } else {
        const res = await createCategory(categoryData);
        setCategories((prev) => [...prev, res.data.category]);
      }

      setShowForm(false);
      setEditId(null);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save category");
    }
  };

  // Edit category
  const handleEdit = (category) => {
    setFormData({
      name: category.name,
      description: category.description || "",
    });

    setEditId(category._id);
    setShowForm(true);
  };

  // Delete category
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) return;

    try {
      await deleteCategory(id);
      setCategories((prev) => prev.filter((category) => category._id !== id));
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete category");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">
              Categories Management
            </h1>

            <p className="mt-2 text-slate-500">
              Create and manage your product categories.
            </p>
          </div>

          <button
            onClick={handleAdd}
            className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            + Add Category
          </button>
        </div>

        {/* Add / Edit Form */}
        {showForm && (
          <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-xl font-bold text-slate-900">
              {editId ? "Edit Category" : "Add New Category"}
            </h2>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-5"
            >
              <input
                type="text"
                name="name"
                placeholder="Category Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />

              <textarea
                name="description"
                placeholder="Category Description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  {editId ? "Update Category" : "Save Category"}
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

        {/* Categories Table */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

          <div className="border-b border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900">
              All Categories ({categories.length})
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">

              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Category Name
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Description
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {categories.map((category) => (
                  <tr
                    key={category._id}
                    className="border-t border-slate-100"
                  >
                    <td className="px-6 py-4 font-semibold text-slate-900">
                      {category.name}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {category.description || "No description"}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex gap-3">

                        <button
                          onClick={() => handleEdit(category)}
                          className="font-semibold text-blue-600 hover:text-blue-800"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(category._id)}
                          className="font-semibold text-red-500 hover:text-red-700"
                        >
                          Delete
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}

                {categories.length === 0 && (
                  <tr>
                    <td
                      colSpan="3"
                      className="px-6 py-10 text-center text-slate-500"
                    >
                      No categories found.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
        </div>

      </div>
    </main>
  );
}

export default CategoriesManagement;
