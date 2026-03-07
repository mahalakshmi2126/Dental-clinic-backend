const Team = require("../models/Team");
const cloudinary = require("../config/cloudinary");

/**
 * Create Team Member
 */
exports.createTeamMember = async (req, res) => {
    try {
        const { name, role, qualification, specialization, experience } = req.body;

        if (!name || !role) {
            return res.status(400).json({ message: "Name and Role are required" });
        }

        let imageData = {};
        if (req.file) {
            imageData = {
                url: req.file.path,
                public_id: req.file.filename,
            };
        }

        const member = await Team.create({
            name,
            role,
            qualification,
            specialization,
            experience,
            image: imageData,
        });

        res.status(201).json({
            success: true,
            message: "Team member added successfully",
            data: member,
        });
    } catch (error) {
        console.error("Create team error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

/**
 * Get All Team Members
 */
exports.getTeam = async (req, res) => {
    try {
        const team = await Team.find().sort({ createdAt: 1 });

        res.status(200).json({
            success: true,
            count: team.length,
            data: team,
        });
    } catch (error) {
        console.error("Get team error:", error);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * Update Team Member
 */
exports.updateTeamMember = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, role, qualification, specialization, experience } = req.body;

        const member = await Team.findById(id);
        if (!member) {
            return res.status(404).json({ message: "Team member not found" });
        }

        if (req.file) {
            if (member.image?.public_id) {
                await cloudinary.uploader.destroy(member.image.public_id);
            }
            member.image = {
                url: req.file.path,
                public_id: req.file.filename,
            };
        }

        member.name = name || member.name;
        member.role = role || member.role;
        member.qualification = qualification || member.qualification;
        member.specialization = specialization || member.specialization;
        member.experience = experience || member.experience;

        const updatedMember = await member.save();

        res.status(200).json({
            success: true,
            message: "Team member updated successfully",
            data: updatedMember,
        });
    } catch (error) {
        console.error("Update team error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

/**
 * Delete Team Member
 */
exports.deleteTeamMember = async (req, res) => {
    try {
        const { id } = req.params;

        const member = await Team.findById(id);
        if (!member) {
            return res.status(404).json({ message: "Team member not found" });
        }

        if (member.image?.public_id) {
            await cloudinary.uploader.destroy(member.image.public_id);
        }

        await Team.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "Team member deleted successfully",
        });
    } catch (error) {
        console.error("Delete team error:", error);
        res.status(500).json({ message: "Server error" });
    }
};
