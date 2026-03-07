const express = require("express");
const router = express.Router();
const adminAuth = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

const {
    createBlog,
    getBlogs,
    getBlogById,
    updateBlog,
    deleteBlog,
} = require("../controllers/blogController");

// Public
router.get("/get", getBlogs);
router.get("/get/:id", getBlogById);

// Admin only
router.post(
    "/create",
    adminAuth,
    upload.single("image"),
    createBlog
);
router.put(
    "/update/:id",
    adminAuth,
    upload.single("image"),
    updateBlog
);

router.delete("/delete/:id", adminAuth, deleteBlog);

module.exports = router;