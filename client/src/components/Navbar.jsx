
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useContext, useState, useRef, useEffect } from "react";
import { ShoppingCart, Menu, X, LogOut, Package, Heart, ShieldCheck, Search } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import { getProducts } from "../services/productService";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const profileRef = useRef(null);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const q = searchTerm.trim();
    if (!q) {
      setSearchResults([]);
      setSearchOpen(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await getProducts({ search: q });
        setSearchResults((res.data.products || []).slice(0, 6));
        setSearchOpen(true);
      } catch (error) {
        console.error("Navbar search error:", error.message);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const getInitials = (name = "") => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "U";
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    setSearchOpen(false);
    navigate(q ? `/products?search=${encodeURIComponent(q)}` : "/products");
  };

  const navLinkStyle = ({ isActive }) =>
    `font-medium transition ${
      isActive
        ? "text-blue-400"
        : "text-slate-200 hover:text-blue-400"
    }`;

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-blue-950 text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:gap-6 sm:px-6 sm:py-4">

        {/* Logo */}
        <Link to="/" className="text-2xl font-extrabold text-white">
          Shop<span className="text-blue-400">Sphere</span>
        </Link>

        {/* Customer Navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <NavLink to="/" className={navLinkStyle}>Home</NavLink>
          <NavLink to="/products" className={navLinkStyle}>Products</NavLink>
          <NavLink to="/wishlist" className={navLinkStyle}>Wishlist</NavLink>
          {user && (
            <NavLink to="/order-history" className={navLinkStyle}>My Orders</NavLink>
          )}
          <NavLink
            to="/cart"
            aria-label="Cart"
            className={({ isActive }) =>
              `inline-flex items-center font-medium transition ${
                isActive ? "text-blue-400" : "text-slate-200 hover:text-blue-400"
              }`
            }
          >
            <span className="relative inline-flex">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-2.5 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[11px] font-bold text-white shadow-sm">
                  {cartCount}
                </span>
              )}
            </span>
          </NavLink>
        </div>

        {/* Search */}
        <div ref={searchRef} className="relative hidden flex-1 md:block md:max-w-xs">
          <form onSubmit={handleSearchSubmit}>
            <input
              type="text"
              value={searchTerm}
              onFocus={() => {
                if (searchResults.length > 0) setSearchOpen(true);
              }}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="w-full rounded-full border border-slate-700 bg-slate-800/80 py-2 pl-4 pr-10 text-sm text-white placeholder-slate-400 outline-none focus:border-blue-400"
            />
            <button
              type="submit"
              aria-label="Search products"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-blue-400"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          {searchOpen && (
            <div className="absolute left-0 right-0 mt-2 max-h-80 overflow-y-auto rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-xl">
              {searchResults.length === 0 ? (
                <p className="px-4 py-3 text-sm text-slate-500">
                  No products found for "{searchTerm.trim()}"
                </p>
              ) : (
                <>
                  {searchResults.map((item) => (
                    <Link
                      key={item._id}
                      to={`/products/${item._id}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 border-b border-slate-100 px-4 py-2.5 transition hover:bg-slate-50"
                    >
                      <img
                        src={item.image || "/images/default-product.svg"}
                        alt={item.name}
                        className="h-10 w-10 rounded-lg bg-slate-100 object-contain p-0.5"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {item.name}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {item.category} • ₹{Number(item.price).toLocaleString("en-IN")}
                        </p>
                      </div>
                    </Link>
                  ))}
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className="w-full bg-slate-50 px-4 py-2.5 text-center text-xs font-bold text-blue-600 hover:bg-blue-50"
                  >
                    View all results →
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Right Navigation */}
        <div className="flex items-center gap-3">

          {/* Mobile Cart Icon */}
          <NavLink
            to="/cart"
            aria-label="Cart"
            className="inline-flex items-center text-slate-200 hover:text-blue-400 md:hidden"
          >
            <span className="relative inline-flex">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-2.5 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-500 px-1 text-[11px] font-bold text-white shadow-sm">
                  {cartCount}
                </span>
              )}
            </span>
          </NavLink>

          {!user ? (
            <>
              <Link to="/login" className="hidden font-semibold text-slate-200 hover:text-blue-400 sm:block">
                Login
              </Link>

              <Link
                to="/register"
                className="hidden rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-500 sm:block"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              {/* Admin button only for admin */}
              {user.role === "admin" && (
                <Link
                  to="/admin/dashboard"
                  className="hidden rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500 sm:block"
                >
                  Admin
                </Link>
              )}

              {/* Circular Profile Avatar + Dropdown */}
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  aria-label="Profile menu"
                  title={user.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-bold text-white shadow-md ring-2 ring-blue-400/50 transition hover:scale-105 hover:ring-blue-300"
                >
                  {getInitials(user.name)}
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-3 w-60 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-xl">
                    <div className="border-b border-slate-100 bg-slate-50 px-4 py-3">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {user.email}
                      </p>
                    </div>

                    <div className="p-2 text-sm">
                      <Link
                        to="/order-history"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium text-slate-700 transition hover:bg-slate-100"
                      >
                        <Package className="h-4 w-4 text-blue-600" />
                        My Orders
                      </Link>

                      <Link
                        to="/wishlist"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium text-slate-700 transition hover:bg-slate-100"
                      >
                        <Heart className="h-4 w-4 text-rose-500" />
                        Wishlist
                      </Link>

                      {user.role === "admin" && (
                        <Link
                          to="/admin/dashboard"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium text-blue-600 transition hover:bg-blue-50"
                        >
                          <ShieldCheck className="h-4 w-4" />
                          Admin Dashboard
                        </Link>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          handleLogout();
                        }}
                        className="mt-1 flex w-full items-center gap-2.5 rounded-xl border-t border-slate-100 px-3 py-2 pt-2.5 font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="rounded-lg p-2 text-slate-200 hover:bg-slate-800 md:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="border-t border-slate-800 bg-slate-900 px-4 py-4 sm:px-6 md:hidden">
          <form
            onSubmit={(e) => {
              handleSearchSubmit(e);
              setMenuOpen(false);
            }}
            className="relative mb-4"
          >
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="w-full rounded-full border border-slate-700 bg-slate-800/80 py-2.5 pl-4 pr-10 text-sm text-white placeholder-slate-400 outline-none focus:border-blue-400"
            />
            <button
              type="submit"
              aria-label="Search products"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-400"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          <div className="flex flex-col gap-3">
            <NavLink to="/" onClick={() => setMenuOpen(false)} className={navLinkStyle}>
              Home
            </NavLink>
            <NavLink to="/products" onClick={() => setMenuOpen(false)} className={navLinkStyle}>
              Products
            </NavLink>
            <NavLink to="/wishlist" onClick={() => setMenuOpen(false)} className={navLinkStyle}>
              Wishlist
            </NavLink>
            {user && (
              <NavLink to="/order-history" onClick={() => setMenuOpen(false)} className={navLinkStyle}>
                My Orders
              </NavLink>
            )}

            <div className="mt-2 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-3">
              {!user ? (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-200"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
                  >
                    Register
                  </Link>
                </>
              ) : (
                <>
                  {user.role === "admin" && (
                    <Link
                      to="/admin/dashboard"
                      onClick={() => setMenuOpen(false)}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
                    >
                      Admin
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      handleLogout();
                      setMenuOpen(false);
                    }}
                    className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-200"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
