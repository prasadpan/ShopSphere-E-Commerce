
import { useContext } from "react";
import { Link } from "react-router-dom";
import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";
import { ToastContext } from "../context/ToastContext";

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);
  const { showToast } = useContext(ToastContext);

  const handleMoveToCart = (product) => {
    addToCart(product, 1);
    removeFromWishlist(product._id);
    showToast(`${product.name} moved to cart!`);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Your Favorites
          </p>

          <h1 className="mt-3 text-4xl font-extrabold text-slate-900">
            My Wishlist
          </h1>

          <p className="mt-3 text-slate-500">
            Save your favorite products and explore them anytime.
          </p>
        </div>

        {/* Empty Wishlist */}
        {wishlistItems.length === 0 ? (
          <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
            <div className="text-6xl">♡</div>

            <h2 className="mt-6 text-2xl font-bold text-slate-900">
              Your Wishlist is Empty
            </h2>

            <p className="mt-3 text-slate-500">
              You haven't saved any products yet.
            </p>

            <Link
              to="/products"
              className="mt-8 inline-block rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          /* Wishlist Products */
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wishlistItems.map((product) => (
              <div
                key={product._id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="h-48 bg-slate-100/70 p-3">
                  <img
                    src={product.image || "/images/default-product.svg"}
                    alt={product.name}
                    onError={(e) => {
                      e.currentTarget.src = "/images/default-product.svg";
                    }}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-semibold text-blue-600">
                      {product.category}
                    </p>
                    <h3 className="mt-1 font-bold text-slate-900">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-lg font-extrabold text-slate-900">
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2">
                    <button
                      onClick={() => handleMoveToCart(product)}
                      className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Move to Cart
                    </button>

                    <div className="flex gap-2">
                      <Link
                        to={`/products/${product._id}`}
                        className="flex-1 rounded-lg bg-slate-900 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-slate-800"
                      >
                        View
                      </Link>
                      <button
                        onClick={() => removeFromWishlist(product._id)}
                        className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}

export default Wishlist;
