const Activity = require("../models/Activity");

exports.logActivity = async (projectId, userId, action, details) => {
    try {
        await Activity.create({
            project: projectId,
            user: userId,
            action,
            details,
        });
    } catch (error) {
        console.error("Activity logging failed:", error.message);
    }
};
