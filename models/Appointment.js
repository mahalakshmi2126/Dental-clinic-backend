const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
    {
        patientName: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        service: { type: String, required: true },
        date: { type: String, required: true },
        time: { type: String, required: true },
        message: { type: String },
        status: {
            type: String,
            enum: ["Pending", "Confirmed", "Rejected", "Completed"],
            default: "Pending",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Appointment", appointmentSchema);
