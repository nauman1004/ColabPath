const Task = require("../models/Task");
const Project = require("../models/Project");

// ============================
// CREATE TASK
// ============================
exports.createTask = async (req, res) => {
    try {
        const { title, description, deadline } = req.body;
        const projectId = req.params.projectId;

        if (!title || !description) {
            return res.status(400).json({ message: "Title and description required" });
        }

        const project = await Project.findById(projectId);

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        const task = await Task.create({
            title,
            description,
            project: projectId,
            deadline,
        });

        return res.status(201).json({
            message: "Task created successfully ✅",
            task,
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// ============================
// GET TASKS FOR PROJECT
// ============================
exports.getProjectTasks = async (req, res) => {
    try {
        const projectId = req.params.projectId;

        const tasks = await Task.find({ project: projectId })
            .populate("assignedTo", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json(tasks);

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// ============================
// UPDATE TASK STATUS (MEMBER)
// ============================
const Task = require("../models/Task");
const User = require("../models/User");
const { logActivity } = require("../utils/activityLogger");

exports.updateTaskStatus = async (req, res) => {
    try {

        const { status } = req.body;
        const taskId = req.params.taskId;

        // validate status
        if (!["pending", "in-progress", "completed"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        // find task
        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        // update task status
        task.status = status;
        await task.save();

        // increase contribution score if task completed
        if (status === "completed" && task.assignedTo) {

            await User.findByIdAndUpdate(
                task.assignedTo,
                { $inc: { contributionScore: 1 } }
            );

            // log activity
            await logActivity(
                task.project,
                task.assignedTo,
                "TASK_COMPLETED",
                `Task "${task.title}" was completed`
            );
        }

        return res.status(200).json({
            message: "Task status updated successfully ✅",
            task,
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }
};

// ============================
// ASSIGN TASK TO MEMBER
// ============================
exports.assignTask = async (req, res) => {
    try {
        const { userId } = req.body;
        const taskId = req.params.taskId;

        const task = await Task.findById(taskId);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        const project = await Project.findById(task.project);

        if (!project.members.includes(userId)) {
            return res.status(400).json({ message: "User is not a project member" });
        }

        task.assignedTo = userId;
        await task.save();

        return res.status(200).json({
            message: "Task assigned successfully ✅",
            task,
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};
exports.getProjectLeaderboard = async (req, res) => {
    try {

        const projectId = req.params.projectId;

        const project = await Project.findById(projectId)
            .populate({
                path: "members",
                select: "name email contributionScore"
            });

        if (!project) {
            return res.status(404).json({ message: "Project not found" })
        }

        const leaderboard = project.members.sort(
            (a, b) => b.contributionScore - a.contributionScore
        )

        res.status(200).json(leaderboard)

    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
} 
