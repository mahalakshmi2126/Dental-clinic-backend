const express = require("express");
const router = express.Router();
const { loginAdmin, registerAdmin } = require("../controllers/adminController");
const adminAuth = require("../middleware/authMiddleware");

router.post("/login", loginAdmin);
router.post("/register", registerAdmin);

router.get("/profile", adminAuth, (req, res) => {
  res.json({
    message: "Admin authenticated",
    admin: req.admin,
  });
});

module.exports = router;