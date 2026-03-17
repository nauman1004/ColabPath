const express = require("express");

const {
    getUserNotifications,
    markAsRead
} = require("../controllers/notificationController");

const { protect } = require("../middleware/middleWare");

const router = express.Router();

// get notifications
router.get("/notifications", protect, getUserNotifications);

// mark notification as read
router.patch("/notifications/:id/read", protect, markAsRead);

module.exports = router;