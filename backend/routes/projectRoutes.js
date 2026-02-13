const express = require("express");
const {
    createProject,
    getAllProjects,
    getProjectById,
} = require("../controllers/projectController");

const { protect, adminOnly } = require("../middleware/middleWare");

const router = express.Router();
router.get("/", getAllProjects);
router.get("/:id", getProjectById);
router.post("/", protect, adminOnly, createProject);
module.exports = router;