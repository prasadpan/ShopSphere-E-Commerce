
import { useState, useEffect } from "react";
import api from "../../services/api";

function CustomersManagement() {
  const [customers, setCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await api.get("/admin/customers");
        setCustomers(res.data.customers || []);
      } catch (error) {
        console.error("Failed to fetch customers:", error.message);
      }
    };

    fetchCustomers();
  }, []);

  // Update customer account status
  const handleStatusChange = async (customerId) => {
    try {
      const res = await api.put(`/admin/customers/${customerId}/status`);
      setCustomers((prevCustomers) =>
        prevCustomers.map((customer) =>
          customer._id === customerId
            ? { ...customer, status: res.data.status }
            : customer
        )
      );
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update status");
    }
  };

  // Filter customers
  const filteredCustomers = customers.filter((customer) => {
    const search = searchTerm.toLowerCase();

    return (
      customer.name.toLowerCase().includes(search) ||
      customer.email.toLowerCase().includes(search) ||
      customer._id.toLowerCase().includes(search)
    );
  });

  const activeCustomers = customers.filter(
    (customer) => customer.status === "Active"
  ).length;

  const blockedCustomers = customers.filter(
    (customer) => customer.status === "Blocked"
  ).length;

  const totalRevenue = customers.reduce(
    (total, customer) => total + customer.totalSpent,
    0
  );

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl">

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">
            Customers Management
          </h1>
          <p className="mt-2 text-slate-500">
            View registered customers and manage their accounts.
          </p>
        </div>

        {/* Customer Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Total Customers</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {customers.length}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Active Customers</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {activeCustomers}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Blocked Customers</p>
            <h2 className="mt-2 text-3xl font-bold text-red-600">
              {blockedCustomers}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Total Customer Spending</p>
            <h2 className="mt-2 text-3xl font-bold text-blue-600">
              ₹{totalRevenue.toLocaleString("en-IN")}
            </h2>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">
          <input
            type="text"
            placeholder="Search by customer name, email or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />
        </div>

        {/* Customers Table */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900">
              All Customers ({filteredCustomers.length})
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Customer
                  </th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Contact
                  </th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Orders
                  </th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Total Spent
                  </th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Joined Date
                  </th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Status
                  </th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer._id} className="border-t border-slate-100">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-900">
                        {customer.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {customer._id}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-700">
                        {customer.email}
                      </p>
                    </td>

                    <td className="px-6 py-4 font-semibold text-slate-700">
                      {customer.totalOrders}
                    </td>

                    <td className="px-6 py-4 font-semibold text-slate-900">
                      ₹{customer.totalSpent.toLocaleString("en-IN")}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {customer.joinedDate}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          customer.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {customer.status}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleStatusChange(customer._id)}
                        className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                          customer.status === "Active"
                            ? "bg-red-50 text-red-600 hover:bg-red-100"
                            : "bg-green-50 text-green-600 hover:bg-green-100"
                        }`}
                      >
                        {customer.status === "Active" ? "Block" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredCustomers.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-6 py-10 text-center text-slate-500"
                    >
                      No customers found.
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

export default CustomersManagement;
