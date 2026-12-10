
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {
  const navigate = useNavigate();
  const {
    cartItems,
    cartTotal: subtotal,
    updateQuantity,
    removeFromCart,
  } = useContext(CartContext);

  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8 sm:mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Your Shopping
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Shopping Cart
          </h1>

          <p className="mt-3 text-slate-500">
            Review your selected products before checkout.
          </p>
        </div>

        {cartItems.length === 0 ? (
          /* Empty Cart */
          <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">

            <div className="text-6xl">🛒</div>

            <h2 className="mt-6 text-2xl font-bold text-slate-900">
              Your Cart is Empty
            </h2>

            <p className="mt-3 text-slate-500">
              You haven't added any products to your cart yet.
            </p>

            <Link
              to="/products"
              className="mt-8 inline-block rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Continue Shopping
            </Link>

          </div>
        ) : (
          /* Cart Content */
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

            {/* Cart Items */}
            <div className="space-y-5 lg:col-span-2">

              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col gap-5 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >

                  {/* Product Image */}
                  <img
                    src={item.image || "/images/default-product.svg"}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.src = "/images/default-product.svg";
                    }}
                    className="h-28 w-full rounded-xl bg-slate-100 object-cover sm:w-28"
                  />

                  {/* Product Information */}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.name}
                    </h3>

                    <p className="mt-2 font-semibold text-blue-600">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>

                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="mt-3 text-sm font-semibold text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="h-9 w-9 rounded-lg border border-slate-300"
                    >
                      -
                    </button>

                    <span className="font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      className="h-9 w-9 rounded-lg border border-slate-300"
                    >
                      +
                    </button>
                  </div>

                </div>
              ))}

            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-2xl bg-white p-6 shadow-sm">

              <h2 className="text-xl font-bold text-slate-900">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4 text-sm">

                <div className="flex justify-between">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="font-semibold">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Shipping</span>
                  <span className="font-semibold">
                    ₹{shipping.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-blue-600">
                      ₹{total.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

              </div>

              <button
                onClick={() => navigate("/place-order")}
                className="mt-8 w-full rounded-xl bg-blue-600 py-4 font-bold text-white transition hover:bg-blue-700"
              >
                Proceed to Checkout
              </button>

              <Link
                to="/products"
                className="mt-4 block text-center text-sm font-semibold text-slate-600 hover:text-blue-600"
              >
                Continue Shopping
              </Link>

            </div>

          </div>
        )}

      </div>
    </main>
  );
}

export default Cart;
