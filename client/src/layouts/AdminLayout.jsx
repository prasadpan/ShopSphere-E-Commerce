
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: "📊" },
    { name: "Products", path: "/admin/products", icon: "📦" },
    { name: "Categories", path: "/admin/categories", icon: "🏷️" },
    { name: "Orders", path: "/admin/orders", icon: "🛒" },
    { name: "Customers", path: "/admin/customers", icon: "👥" },
    { name: "Inventory", path: "/admin/inventory", icon: "🏬" },
  ];

  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 h-screen w-64 shrink-0 overflow-y-auto bg-slate-950 text-white transition-transform duration-300 lg:sticky lg:top-0 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        {/* Logo */}
        <div className="flex items-center justify-between border-b border-slate-800 p-6">
          <Link to="/" className="text-2xl font-extrabold">
            Shop<span className="text-blue-500">Sphere</span>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            aria-label="Close Sidebar"
            className="rounded-lg p-1 text-slate-400 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Sidebar Menu */}
        <nav className="p-4">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-wider text-slate-500">
            Main Menu
          </p>

          <div className="space-y-2">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <span>{item.icon}</span>
                {item.name}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Back to Store */}
        <div className="mt-6 border-t border-slate-800 p-4">
          <Link
            to="/"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            ← Back to Store
          </Link>
        </div>

      </aside>

      {/* Main Content */}
      <div className="min-w-0 flex-1">

        {/* Admin Header */}
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4 sm:px-6 sm:py-5">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Open Sidebar"
              className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div>
              <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                Admin Dashboard
              </h2>
              <p className="hidden text-sm text-slate-500 sm:block">
                Manage your ShopSphere store
              </p>
            </div>
          </div>

          <div className="rounded-full bg-blue-100 px-3 py-1.5 text-xs font-semibold text-blue-700 sm:px-4 sm:py-2 sm:text-sm">
            Admin
          </div>
        </header>

        {/* Page Content */}
        <main className="min-w-0">
          {children}
        </main>

      </div>
    </div>
  );
}

export default AdminLayout;
