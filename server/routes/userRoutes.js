
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { getUserProfile } = require("../controllers/userController");

// Protected Profile API
router.get("/profile", protect, getUserProfile);

module.exports = router;
