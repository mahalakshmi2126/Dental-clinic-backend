const express = require("express");
const router = express.Router();
const adminAuth = require("../middleware/authMiddleware");

const {
    createAppointment,
    getAppointments,
    updateAppointmentStatus,
    deleteAppointment,
    getBookedSlots,
} = require("../controllers/appointmentController");

// Public routes
router.post("/book", createAppointment);
router.get("/booked-slots", getBookedSlots);

// Protected routes for admin
router.get("/all", adminAuth, getAppointments);
router.put("/status/:id", adminAuth, updateAppointmentStatus);
router.delete("/delete/:id", adminAuth, deleteAppointment);

module.exports = router;
