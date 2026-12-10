
const User = require("../models/User");
const Order = require("../models/Order");
const Product = require("../models/Product");

// GET ADMIN DASHBOARD
const getAdminDashboard = async (req, res) => {
  try {
    const [totalCustomers, totalProducts, orders] = await Promise.all([
      User.countDocuments({ role: "customer" }),
      Product.countDocuments(),
      Order.find().populate("user", "name").sort({ createdAt: -1 }),
    ]);

    const totalOrders = orders.length;
    const totalSales = orders.reduce(
      (sum, order) => sum + (order.totalAmount || 0),
      0
    );

    const recentOrders = orders.slice(0, 5).map((order) => ({
      id: order._id,
      customer: order.user?.name || order.shippingAddress?.fullName || "Customer",
      amount: order.totalAmount || 0,
      status: order.status,
    }));

    return res.status(200).json({
      success: true,
      message: "Welcome to ShopSphere Admin Dashboard",
      statistics: {
        totalSales,
        totalOrders,
        totalProducts,
        totalCustomers,
      },
      recentOrders,
    });

  } catch (error) {
    console.error("Admin Dashboard Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// GET ALL CUSTOMERS (Admin)
const getAllCustomers = async (req, res) => {
  try {
    const users = await User.find({ role: "customer" })
      .select("-password")
      .sort({ createdAt: -1 });

    const orders = await Order.find();

    const customers = users.map((user) => {
      const userOrders = orders.filter(
        (order) => order.user.toString() === user._id.toString()
      );
      const totalSpent = userOrders.reduce(
        (sum, order) => sum + (order.totalAmount || 0),
        0
      );

      return {
        _id: user._id,
        name: user.name,
        email: user.email,
        totalOrders: userOrders.length,
        totalSpent,
        status: user.isActive ? "Active" : "Blocked",
        joinedDate: new Date(user.createdAt).toLocaleDateString("en-IN"),
      };
    });

    return res.status(200).json({
      success: true,
      customers,
    });
  } catch (error) {
    console.error("Get Customers Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// TOGGLE CUSTOMER ACTIVE/BLOCKED STATUS (Admin)
const toggleCustomerStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    user.isActive = !user.isActive;
    await user.save();

    return res.status(200).json({
      success: true,
      status: user.isActive ? "Active" : "Blocked",
    });
  } catch (error) {
    console.error("Toggle Customer Status Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  getAdminDashboard,
  getAllCustomers,
  toggleCustomerStatus,
};
