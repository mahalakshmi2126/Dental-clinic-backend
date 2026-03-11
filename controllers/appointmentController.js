const Appointment = require("../models/Appointment");

/**
 * Create Appointment (Public)
 */
exports.createAppointment = async (req, res) => {
    try {
        const { patientName, email, phone, service, date, time, message } = req.body;

        // Normalize date and time (trim any whitespace)
        const normalizedDate = date?.trim();
        const normalizedTime = time?.trim();

        if (!patientName || !email || !phone || !service || !normalizedDate || !normalizedTime) {
            return res.status(400).json({ success: false, message: "Missing required fields" });
        }

        // Helper to normalize time to HH:mm
        const normalizeTime = (t) => {
            if (!t) return "";
            let timeStr = t.trim().toLowerCase();
            if (timeStr.includes("am") || timeStr.includes("pm")) {
                const modifier = timeStr.includes("pm") ? "pm" : "am";
                let timePart = timeStr.split(/\s/)[0];
                let [hours, minutes] = timePart.split(":").map(Number);
                if (modifier === "pm" && hours < 12) hours += 12;
                if (modifier === "am" && hours === 12) hours = 0;
                return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
            }
            let parts = timeStr.split(":");
            let h = parts[0].padStart(2, "0");
            let m = (parts[1] || "00").padStart(2, "0");
            return `${h}:${m}`;
        };

        const targetTime = normalizeTime(normalizedTime);

        // Fetch all non-rejected appointments for that date (robust check)
        const appsOnDate = await Appointment.find({
            date: { $regex: new RegExp(`^${normalizedDate.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") },
            status: { $in: ["Pending", "Confirmed", "Completed"] }
        });

        const isTaken = appsOnDate.some(a => normalizeTime(a.time) === targetTime);

        if (isTaken) {
            return res.status(400).json({
                success: false,
                message: "This time slot is already booked. Please choose another time."
            });
        }

        const appointment = await Appointment.create({
            patientName,
            email,
            phone,
            service,
            date: normalizedDate,
            time: normalizedTime,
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
 * Get Booked Slots for a Date
 */
exports.getBookedSlots = async (req, res) => {
    try {
        const { date } = req.query;
        if (!date) {
            return res.status(400).json({ success: false, message: "Date is required" });
        }

        const normalizedDate = date.trim();

        // Helper to normalize time to HH:mm
        const normalizeTime = (t) => {
            if (!t) return "";
            let timeStr = t.trim().toLowerCase();
            if (timeStr.includes("am") || timeStr.includes("pm")) {
                const modifier = timeStr.includes("pm") ? "pm" : "am";
                let timePart = timeStr.split(/\s/)[0];
                let [hours, minutes] = timePart.split(":").map(Number);
                if (modifier === "pm" && hours < 12) hours += 12;
                if (modifier === "am" && hours === 12) hours = 0;
                return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
            }
            let parts = timeStr.split(":");
            let h = parts[0].padStart(2, "0");
            let m = (parts[1] || "00").padStart(2, "0");
            return `${h}:${m}`;
        };

        const appointments = await Appointment.find({
            date: { $regex: new RegExp(`^${normalizedDate.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") },
            status: { $in: ["Pending", "Confirmed", "Completed"] }
        }).select("time -_id");

        const bookedTimes = appointments.map(a => normalizeTime(a.time));

        res.status(200).json({
            success: true,
            bookedTimes,
        });
    } catch (error) {
        console.error("Get booked slots error:", error);
        res.status(500).json({ success: false, message: "Server error" });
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
