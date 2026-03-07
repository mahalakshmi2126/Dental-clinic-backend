const express = require("express");
const router = express.Router();
const adminAuth = require("../middleware/authMiddleware");

const {
    createAppointment,
    getAppointments,
    updateAppointmentStatus,
    deleteAppointment,
} = require("../controllers/appointmentController");

// Public route to book appointment
router.post("/book", createAppointment);

// Protected routes for admin
router.get("/all", adminAuth, getAppointments);
router.put("/status/:id", adminAuth, updateAppointmentStatus);
router.delete("/delete/:id", adminAuth, deleteAppointment);

module.exports = router;
