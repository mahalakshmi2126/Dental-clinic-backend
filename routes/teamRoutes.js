const express = require("express");
const router = express.Router();
const adminAuth = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

const {
    createTeamMember,
    getTeam,
    updateTeamMember,
    deleteTeamMember,
} = require("../controllers/teamController");

// Public route
router.get("/get", getTeam);

// Protected routes (admin only)
router.post("/create", adminAuth, upload.single("image"), createTeamMember);
router.put("/update/:id", adminAuth, upload.single("image"), updateTeamMember);
router.delete("/delete/:id", adminAuth, deleteTeamMember);

module.exports = router;
