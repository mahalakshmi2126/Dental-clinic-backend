const express = require("express");
const router = express.Router();
const adminAuth = require("../middleware/authMiddleware");
const { getSettings, updateSettings } = require("../controllers/settingsController");

// Public route to get settings
router.get("/get", getSettings);

// Protected route to update settings
router.put("/update", adminAuth, updateSettings);

module.exports = router;
