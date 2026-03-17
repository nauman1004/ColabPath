const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema(
    {
        project: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Project",
            required: true
        },

        uploadedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        filename: {
            type: String,
            required: true
        },

        filePath: {
            type: String,
            required: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("File", fileSchema);