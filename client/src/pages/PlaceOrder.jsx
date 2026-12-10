
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { createOrder } from "../services/orderService";
import { load } from "@cashfreepayments/cashfree-js";
import api from "../services/api";

function PlaceOrder() {
  const navigate = useNavigate();
  const { cartItems, cartTotal: subtotal, clearCart } = useContext(CartContext);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "cod",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const shipping = 0;
  const total = subtotal + shipping;

  // Handle order submission
    // Handle order submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const orderData = {
      orderItems: cartItems.map((item) => ({
        product: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      shippingAddress: {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
      },
      paymentMethod:
        formData.paymentMethod === "cod"
          ? "Cash on Delivery"
          : "Online Payment",
      totalAmount: total,
    };

    try {
      setLoading(true);

      // 1. Cash on Delivery Flow
      if (formData.paymentMethod === "cod") {
        const res = await createOrder(orderData);
        clearCart();
        navigate("/order-success", { state: { order: res.data.order } });
        return;
      }

      // 2. Online Payment (Cashfree) Flow
      const cashfree = await load({
        mode: import.meta.env.VITE_CASHFREE_MODE || "sandbox",
      });

      const { data } = await api.post("/payment/create-order", {
        amount: total,
        customer: formData,
      });

      if (!data.success || !data.payment_session_id) {
        alert("Failed to initialize payment session");
        return;
      }

      const result = await cashfree.checkout({
        paymentSessionId: data.payment_session_id,
        redirectTarget: "_modal",
      });

      if (result.error) {
        alert(result.error.message || "Payment cancelled or failed");
        return;
      }

      if (result.paymentDetails) {
        const verifyRes = await api.post("/payment/verify", {
          cfOrderId: data.order_id,
          orderData,
        });

        if (verifyRes.data.success) {
          clearCart();
          navigate("/order-success", {
            state: { order: verifyRes.data.order },
          });
        }
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8 sm:mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Complete Your Purchase
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Place Your Order
          </h1>

          <p className="mt-3 text-slate-500">
            Enter your delivery information and confirm your order.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-8 lg:grid-cols-3"
        >
          {/* Delivery Information */}
          <div className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2">

            <h2 className="text-xl font-bold text-slate-900">
              Delivery Information
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">

              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />

              <input
                type="text"
                name="pincode"
                placeholder="PIN Code"
                value={formData.pincode}
                onChange={handleChange}
                required
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />

              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                required
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />

              <input
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
                required
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />

              <textarea
                name="address"
                placeholder="Full Delivery Address"
                value={formData.address}
                onChange={handleChange}
                required
                rows="4"
                className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 sm:col-span-2"
              />

            </div>

            {/* Payment Method */}
            <div className="mt-8">

              <h2 className="text-xl font-bold text-slate-900">
                Payment Method
              </h2>

              <div className="mt-5 space-y-4">

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === "cod"}
                    onChange={handleChange}
                    className="accent-blue-600"
                  />

                  <span className="font-medium text-slate-700">
                    Cash on Delivery
                  </span>
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="online"
                    checked={formData.paymentMethod === "online"}
                    onChange={handleChange}
                    className="accent-blue-600"
                  />

                  <span className="font-medium text-slate-700">
                    Online Payment
                  </span>
                </label>

              </div>
            </div>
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
              type="submit"
              disabled={loading}
              className="mt-8 w-full rounded-xl bg-blue-600 py-4 font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              {loading
                ? "Processing..."
                : formData.paymentMethod === "cod"
                  ? "Place Order"
                  : "Pay & Place Order"}
            </button>

            <Link
              to="/cart"
              className="mt-4 block text-center text-sm font-semibold text-slate-600 hover:text-blue-600"
            >
              Back to Cart
            </Link>

          </div>
        </form>
      </div>
    </main>
  );
}

export default PlaceOrder;
