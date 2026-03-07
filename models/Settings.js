const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema(
    {
        hospitalName: { type: String, default: "Balaji Dental Hospital" },
        phone: { type: String, default: "+91 123 456 7890" },
        email: { type: String, default: "info@balajidental.com" },
        address: { type: String, default: "123, Main Road, Hyderabad" },
        instagram: { type: String, default: "" },
        showInstagram: { type: Boolean, default: true },
        whatsapp: { type: String, default: "" },
        showWhatsapp: { type: Boolean, default: true },
        facebook: { type: String, default: "" },
        showFacebook: { type: Boolean, default: true },
        metaTitle: { type: String, default: "Balaji Dental Hospital" },
        metaDescription: { type: String, default: "Dental care hospital" },
        workingHoursMonSat: { type: String, default: "9:00 AM - 8:00 PM" },
        workingHoursSun: { type: String, default: "10:00 AM - 2:00 PM" },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Settings", settingsSchema);
