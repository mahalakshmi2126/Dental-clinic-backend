const Settings = require("../models/Settings");

// GET settings
exports.getSettings = async (req, res) => {
    try {
        let settings = await Settings.findOne();
        if (!settings) {
            // Create default settings if none exist
            settings = await Settings.create({});
        }
        res.status(200).json({ success: true, data: settings });
    } catch (error) {
        console.error("Get settings error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// UPDATE settings
exports.updateSettings = async (req, res) => {
    try {
        let settings = await Settings.findOne();
        if (!settings) {
            settings = new Settings(req.body);
        } else {
            Object.assign(settings, req.body);
        }
        await settings.save();
        res.status(200).json({ success: true, message: "Settings updated successfully", data: settings });
    } catch (error) {
        console.error("Update settings error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};
