const express = require("express");
const router = express.Router();
const adminAuth = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

const {
  createService,
  getServices,
  getServiceById,
  updateService,
  deleteService,
} = require("../controllers/serviceController");

// Public route
router.get("/get", getServices);
router.get("/get/:id", getServiceById);


// Protected routes (admin only)
router.post("/create", adminAuth, upload.single("image"), createService);
router.put("/update/:id", adminAuth, upload.single("image"), updateService);
router.delete("/delete/:id", adminAuth, deleteService);

module.exports = router;