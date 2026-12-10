
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMyOrders } from "../services/orderService";

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await getMyOrders();
        setOrders(res.data.orders || []);
      } catch (error) {
        console.error("Failed to fetch orders:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";

      case "Shipped":
        return "bg-blue-100 text-blue-700";

      case "Processing":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8 sm:mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Your Purchases
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            My Orders
          </h1>

          <p className="mt-3 text-slate-500">
            View and track all your previous orders.
          </p>
        </div>

        {/* Order List */}
        {loading ? (
          <div className="rounded-3xl bg-white px-6 py-16 text-center text-slate-500 shadow-sm">
            Loading orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">

            <div className="text-6xl">📦</div>

            <h2 className="mt-6 text-2xl font-bold text-slate-900">
              No Orders Found
            </h2>

            <p className="mt-3 text-slate-500">
              You haven't placed any orders yet.
            </p>

            <Link
              to="/products"
              className="mt-8 inline-block rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Start Shopping
            </Link>

          </div>
        ) : (
          <div className="space-y-6">

            {orders.map((order) => (
              <div
                key={order._id}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >

                {/* Order Header */}
                <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">

                  <div>
                    <p className="text-sm text-slate-500">
                      Order ID
                    </p>

                    <h2 className="mt-1 font-bold text-slate-900">
                      {order._id}
                    </h2>
                  </div>

                  <span
                    className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(order.status)}`}
                  >
                    {order.status}
                  </span>

                </div>

                {/* Order Information */}
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">

                  <div>
                    <p className="text-sm text-slate-500">
                      Order Date
                    </p>

                    <p className="mt-1 font-semibold text-slate-900">
                      {new Date(order.createdAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">
                      Payment Method
                    </p>

                    <p className="mt-1 font-semibold text-slate-900">
                      {order.paymentMethod}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">
                      Total Amount
                    </p>

                    <p className="mt-1 font-bold text-blue-600">
                      ₹{(order.totalAmount ?? 0).toLocaleString("en-IN")}
                    </p>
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

export default OrderHistory;
