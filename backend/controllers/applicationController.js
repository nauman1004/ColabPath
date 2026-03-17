const Application = require("../models/Application");
const Project = require("../models/Project");
const { createNotification } = require("./notificationController")
const { logActivity } = require("../utils/activityLogger");

exports.applyToProject = async (req, res) => {
    try {
        const { message } = req.body;
        const projectId = req.params.id;

        if (!message) {
            return res.status(400).json({ message: "Message is required" })
        }
        const project = await Project.findById(projectId)
        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }
        if (project.members.includes(req.user._id)) {
            return res.status(400).json({ message: "You are already a member" });
        }
        // prevent duplicate application
        const existing = await Application.findOne({
            project: projectId,
            applicant: req.user._id,
        });


        if (existing) {
            return res.status(400).json({ message: "You have already applied to this project" });
        }
        const application = await Application.create({
            project: projectId,
            applicant: req.user._id,
            message,
        });
        await logActivity(
            projectId,
            req.user._id,
            "PROJECT_APPLIED",
            "User applied to join the project"
        );


        res.status(201).json({
            message: "Application submitted successfully ✅",
            application,
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getApplicationsForProject = async (req, res) => {
    try {
        const projectId = req.params.id;

        const applications = await Application.find({ project: projectId })
            .populate("applicant", "name email role")
            .sort({ createdAt: -1 });

        res.status(200).json(applications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ADMIN accepts/rejects application
exports.updateApplicationStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const applicationId = req.params.id;

        if (!["accepted", "rejected"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        const application = await Application.findById(applicationId);

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        application.status = status;
        await application.save();

        // if accepted add user to members
        if (status === "accepted") {
            const project = await Project.findById(application.project);

            if (!project.members.includes(application.applicant)) {
                project.members.push(application.applicant);
                await project.save();
            }
            await createNotification(
                application.applicant,
                "Your application was accepted!",
                `/projects/${application.project}`
            );
        }

        res.status(200).json({
            message: `Application ${status} ✅`,
            application,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
console.log("Loaded applicationController:", Object.keys(module.exports));
