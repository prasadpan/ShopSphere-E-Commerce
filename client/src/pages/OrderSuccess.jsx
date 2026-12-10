
import { Link, useLocation } from "react-router-dom";

function OrderSuccess() {
  const location = useLocation();
  const savedOrder = location.state?.order;

  const order = {
    orderId: savedOrder?._id || "SS-2026-001",
    totalAmount: savedOrder?.totalAmount ?? 0,
    paymentMethod: savedOrder?.paymentMethod || "Cash on Delivery",
    status: savedOrder?.status || "Processing",
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-8 text-center shadow-sm sm:p-12">

        {/* Success Icon */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl font-bold text-green-600">
          ✓
        </div>

        {/* Success Message */}
        <h1 className="mt-6 text-3xl font-extrabold text-slate-900">
          Order Placed Successfully!
        </h1>

        <p className="mt-4 leading-7 text-slate-500">
          Thank you for shopping with ShopSphere.
          Your order has been received successfully.
        </p>

        {/* Order Details */}
        <div className="mt-8 rounded-2xl bg-slate-50 p-6 text-left">

          <h2 className="mb-5 text-lg font-bold text-slate-900">
            Order Details
          </h2>

          <div className="space-y-4 text-sm">

            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Order ID</span>
              <span className="font-semibold text-slate-900">
                {order.orderId}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Total Amount</span>
              <span className="font-semibold text-slate-900">
                ₹{order.totalAmount.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Payment Method</span>
              <span className="font-semibold text-slate-900">
                {order.paymentMethod}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Order Status</span>
              <span className="font-semibold text-green-600">
                {order.status}
              </span>
            </div>

          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">

          <Link
            to="/products"
            className="rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Continue Shopping
          </Link>

          <Link
            to="/"
            className="rounded-xl border border-slate-300 px-7 py-3 font-semibold text-slate-700 hover:bg-slate-100"
          >
            Back to Home
          </Link>

        </div>

      </div>
    </main>
  );
}

export default OrderSuccess;
