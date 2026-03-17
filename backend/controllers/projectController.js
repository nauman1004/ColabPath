const Project = require("../models/Project");
const User = require("../models/User");
const { logActivity } = require("../utils/activityLogger");

// CREATE PROJECT (Admin only)
exports.createProject = async (req, res) => {
    try {
        const { title, description, domain, skillsRequired, image } = req.body;

        if (!title || !description || !domain) {
            return res
                .status(400)
                .json({ message: "Title, description and domain are required" });
        }

        const project = await Project.create({
            title,
            description,
            domain,
            skillsRequired,
            image,
            createdBy: req.user._id,
            members: [req.user._id],
        });
        await logActivity(
            project._id,
            req.user._id,
            "PROJECT_CREATED",
            `Project "${project.title}" was created`
        );


        res.status(201).json({
            message: "Project created successfully ✅",
            project,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL PROJECTS
exports.getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find()
            .populate("createdBy", "name email role")
            .sort({ createdAt: -1 });

        res.status(200).json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET PROJECT BY ID
exports.getProjectById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id)
            .populate("createdBy", "name email role")
            .populate("members", "name email role");

        if (!project) {
            return res.status(404).json({ message: "Project not found ❌" });
        }

        res.status(200).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getRecommendedUsers = async (req, res) => {
    try {

        const projectId = req.params.projectId;

        const project = await Project.findById(projectId);

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        const skillsRequired = project.skillsRequired;

        const users = await User.find({
            skills: { $in: skillsRequired }
        })
            .sort({
                contributionScore: -1,
                availabilityHours: -1
            })
            .select("name email skills contributionScore availabilityHours");

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getProjectActivity = async (req, res) => {
    try {

        const projectId = req.params.projectId;

        const activities = await Activity.find({ project: projectId })
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json(activities);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
