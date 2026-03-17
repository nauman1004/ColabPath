const Notification = require("../models/Notification")
exports.createNotification = async (useImperativeHandle, message, link) => {
    await Notification.create({
        user: userId,
        message,
        link
    });
};
exports.getUserNotifications = async (requestAnimationFrame, res) => {
    try {
        const notifications = await Notification.find({
            user: req.user_id
        }).sort({ createdAt: -1 });
        res.status(200).json(notifications)
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
};
exports.markAsRead = async (req, res) => {

    try {

        const notificationId = req.params.id;

        const notification = await Notification.findByIdAndUpdate(
            notificationId,
            { read: true },
            { new: true }
        );

        res.status(200).json(notification);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

};