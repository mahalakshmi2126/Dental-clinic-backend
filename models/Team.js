const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({
    name: { type: String, required: true },
    role: { type: String, required: true },
    qualification: { type: String },
    specialization: { type: String },
    experience: { type: String },
    image: {
        url: { type: String },
        public_id: { type: String }
    },
    isActive: { type: Boolean, default: true },
},
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Team", teamSchema);
