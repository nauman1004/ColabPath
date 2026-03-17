const File = require("../models/File");

exports.uploadFile = async (req, res) => {

    try {

        const projectId = req.params.projectId;

        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        const file = await File.create({

            project: projectId,
            uploadedBy: req.user._id,
            filename: req.file.originalname,
            filePath: req.file.path

        });

        res.status(201).json({
            message: "File uploaded successfully",
            file
        });

    } catch (error) {

        res.status(500).json({ message: error.message });

    }
};