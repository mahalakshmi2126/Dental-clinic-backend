const Appointment = require("../models/Appointment");

/**
 * Create Appointment (Public)
 */
exports.createAppointment = async (req, res) => {
    try {
        const { patientName, email, phone, service, date, time, message } = req.body;

        if (!patientName || !email || !phone || !service || !date || !time) {
            return res.status(400).json({ success: false, message: "Missing required fields" });
        }

        const appointment = await Appointment.create({
            patientName,
            email,
            phone,
            service,
            date,
            time,
            message,
        });

        res.status(201).json({
            success: true,
            message: "Appointment booked successfully",
            data: appointment,
        });
    } catch (error) {
        console.error("Create appointment error:", error);
        res.status(500).json({ success: false, message: "Server error", error: error.message });
    }
};

/**
 * Get All Appointments (Admin)
 */
exports.getAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: appointments.length,
            data: appointments,
        });
    } catch (error) {
        console.error("Get appointments error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

/**
 * Update Appointment Status (Admin)
 */
exports.updateAppointmentStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!["Pending", "Confirmed", "Rejected", "Completed"].includes(status)) {
            return res.status(400).json({ success: false, message: "Invalid status" });
        }

        const appointment = await Appointment.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        if (!appointment) {
            return res.status(404).json({ success: false, message: "Appointment not found" });
        }

        res.status(200).json({
            success: true,
            message: `Appointment ${status}`,
            data: appointment,
        });
    } catch (error) {
        console.error("Update appointment status error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

/**
 * Delete Appointment (Admin)
 */
exports.deleteAppointment = async (req, res) => {
    try {
        const { id } = req.params;
        const appointment = await Appointment.findByIdAndDelete(id);

        if (!appointment) {
            return res.status(404).json({ success: false, message: "Appointment not found" });
        }

        res.status(200).json({
            success: true,
            message: "Appointment deleted successfully",
        });
    } catch (error) {
        console.error("Delete appointment error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};
