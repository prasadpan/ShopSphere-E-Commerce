
const express = require("express");
const router = express.Router();

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const {
  getAdminDashboard,
  getAllCustomers,
  toggleCustomerStatus,
} = require("../controllers/adminController");

// Protected Admin Dashboard
router.get(
  "/dashboard",
  protect,
  adminOnly,
  getAdminDashboard
);

// Customers Management
router.get("/customers", protect, adminOnly, getAllCustomers);
router.put("/customers/:id/status", protect, adminOnly, toggleCustomerStatus);

module.exports = router;
