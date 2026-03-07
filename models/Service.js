const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    icon: { type: String },
    image: {
        url: { type: String },
        public_id: { type: String }
    },
    benefits: [{ type: String }],
    isActive: { type: Boolean, default: true },
},
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Service", serviceSchema);