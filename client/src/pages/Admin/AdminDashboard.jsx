
import { useState, useEffect } from "react";
import api from "../../services/api";

function AdminDashboard() {
  const [statistics, setStatistics] = useState({
    totalSales: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalCustomers: 0,
  });

  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get("/admin/dashboard");
        if (res.data.statistics) {
          setStatistics(res.data.statistics);
        }
        setRecentOrders(res.data.recentOrders || []);
      } catch (error) {
        console.error("Failed to fetch dashboard:", error.message);
      }
    };

    fetchDashboard();
  }, []);

  const stats = [
    {
      title: "Total Sales",
      value: `₹${statistics.totalSales.toLocaleString("en-IN")}`,
      description: "Total revenue",
    },
    {
      title: "Total Orders",
      value: String(statistics.totalOrders),
      description: "Orders received",
    },
    {
      title: "Total Products",
      value: String(statistics.totalProducts),
      description: "Products available",
    },
    {
      title: "Total Customers",
      value: String(statistics.totalCustomers),
      description: "Registered customers",
    },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";
      case "Processing":
        return "bg-yellow-100 text-yellow-700";
      case "Shipped":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">

      <div className="mx-auto max-w-7xl">

        {/* Dashboard Heading */}
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900">
            Admin Dashboard
          </h1>

          <p className="mt-2 text-slate-500">
            Welcome back! Here's what's happening with your store.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-500">
                {item.title}
              </p>

              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                {item.value}
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                {item.description}
              </p>
            </div>
          ))}

        </div>

        {/* Recent Orders */}
        <div className="mt-10 overflow-hidden rounded-2xl bg-white shadow-sm">

          <div className="border-b border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900">
              Recent Orders
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Latest customer orders
            </p>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Order ID
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Customer
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Amount
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t border-slate-100"
                  >
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {order.id}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {order.customer}
                    </td>

                    <td className="px-6 py-4 font-semibold text-slate-900">
                      ₹{order.amount.toLocaleString("en-IN")}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        </div>

      </div>
    </main>
  );
}

export default AdminDashboard;
