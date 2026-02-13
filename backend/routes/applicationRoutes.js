

const express = require("express");

const {
    applyToProject,
    getApplicationsForProject,
    updateApplicationStatus,
} = require("../controllers/applicationController");

const { protect, adminOnly } = require("../middleware/middleWare");
console.log("applyToProject:", applyToProject);
console.log("getApplicationsForProject:", getApplicationsForProject);
console.log("updateApplicationStatus:", updateApplicationStatus);
console.log("protect:", protect);
console.log("adminOnly:", adminOnly);
const router = express.Router();

// user apply to project
router.post("/projects/:id/apply", protect, applyToProject);

// admin view applications
router.get("/projects/:id/applications", protect, adminOnly, getApplicationsForProject);

// admin accept/reject
router.patch("/applications/:id", protect, adminOnly, updateApplicationStatus);

module.exports = router;
