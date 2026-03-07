const express = require("express");
const router = express.Router();
const adminAuth = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

const {
  createImage,
  getGallery,
  updateGallery,
  deleteImage,
} = require("../controllers/galleryController");

// Public routes
router.get("/get", getGallery);

// Protected routes
router.post("/create", adminAuth, upload.single("image"), createImage);
router.put("/update/:id", adminAuth, upload.single("image"), updateGallery);
router.delete("/delete/:id", adminAuth, deleteImage);

module.exports = router;