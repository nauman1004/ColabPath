const express = require("express");
const {
    createTask,
    getProjectTasks,
    updateTaskStatus,
    assignTask,
} = require("../controllers/taskController");

const { protect, adminOnly } = require("../middleware/middleWare");

const router = express.Router();

// create task (admin)
router.post("/projects/:projectId/tasks", protect, adminOnly, createTask);

// get tasks of project
router.get("/projects/:projectId/tasks", protect, getProjectTasks);

// update task status (member)
router.patch("/tasks/:taskId/status", protect, updateTaskStatus);

// assign task (admin)
router.patch("/tasks/:taskId/assign", protect, adminOnly, assignTask);
router.get("/projects/:projectId/leaderboard", protect, getProjectLeaderboard);

module.exports = router;
