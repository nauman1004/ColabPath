const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
    },
    domain: {
        type: String,
        required: true,
        enum: ["Web", "AI/ML", "App", "Research", "Cybersecurity", "Other"],
        default: "Other",
    },
    skillsRequired: {
        type: [String],
        default: [],
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    members: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    ],

    status: {
        type: String,
        enum: ["open", "in-progress", "completed"],
        default: "open",
    },
},
    { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);