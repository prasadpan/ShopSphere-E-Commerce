import { useContext } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { ToastContext } from "../context/ToastContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const { isInWishlist, toggleWishlist } = useContext(WishlistContext);
  const { showToast } = useContext(ToastContext);
  const saved = isInWishlist(product._id);

  const handleQuickAdd = () => {
    addToCart(product, 1);
    showToast(`${product.name} added to cart!`);
  };

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-xl">
      {/* Product Image */}
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100/70 p-4">
        <Link
          to={`/products/${product._id}`}
          className="flex h-full w-full items-center justify-center"
        >
          <img
            src={product.image || "/images/default-product.svg"}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.src = "/images/default-product.svg";
            }}
            className="max-h-full max-w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {product.stock === 0 ? (
          <span className="absolute left-3 top-3 rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
            Out of Stock
          </span>
        ) : product.stock <= 10 ? (
          <span className="absolute left-3 top-3 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
            Only {product.stock} left
          </span>
        ) : null}

        <button
          onClick={() => toggleWishlist(product)}
          aria-label="Toggle Wishlist"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm ring-1 ring-slate-200/60 transition hover:scale-110"
        >
          <Heart
            className={`h-5 w-5 ${
              saved ? "fill-rose-500 text-rose-500" : "text-slate-500"
            }`}
          />
        </button>
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
          <span>{product.category?.name || product.category || "Category"}</span>
          {product.subCategory && (
            <>
              <span className="text-slate-300">•</span>
              <span className="text-slate-500">{product.subCategory}</span>
            </>
          )}
        </div>

        <Link to={`/products/${product._id}`} className="mt-2 block">
          <h3 className="line-clamp-1 text-lg font-bold text-slate-900 transition group-hover:text-blue-600">
            {product.name}
          </h3>
        </Link>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-extrabold text-slate-900">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </span>

          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-600">
            ★ {product.rating ?? "New"}
          </span>
        </div>

        <div className="mt-auto flex gap-2 pt-5">
          <Link
            to={`/products/${product._id}`}
            className="flex-1 rounded-xl bg-slate-900 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            View Product
          </Link>

          <button
            onClick={handleQuickAdd}
            disabled={product.stock === 0}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-blue-600 px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-50 disabled:opacity-40"
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
